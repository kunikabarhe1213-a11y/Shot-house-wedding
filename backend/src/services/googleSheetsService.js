import crypto from 'node:crypto';
import { env } from '../config/env.js';

const SHEET_HEADERS = [
  'Reference Code',
  'Created At',
  'Booking Type',
  'Client Name',
  'Partner Name',
  'Phone',
  'Email',
  'Purpose',
  'Selected Package',
  'Event Location',
  'Start Date',
  'End Date',
  'Notes',
  'Status',
];

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function bookingToRow(booking) {
  return [
    booking.referenceCode || '',
    booking.createdAt || new Date().toISOString(),
    booking.bookingType || 'date_reservation',
    booking.clientName || '',
    booking.partnerName || '',
    booking.phone || '',
    booking.email || '',
    booking.purpose || '',
    booking.selectedPackage || '',
    booking.eventLocation || '',
    booking.startDate || '',
    booking.endDate || '',
    booking.notes || '',
    booking.status || 'pending',
  ];
}

async function getServiceAccountAccessToken() {
  const { serviceAccountEmail, privateKey } = env.googleSheets;
  const now = Math.floor(Date.now() / 1000);

  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: serviceAccountEmail,
      scope: 'https://www.googleapis.com/auth/spreadsheets',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  );

  const unsignedJwt = `${header}.${claimSet}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsignedJwt);
  signer.end();
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${unsignedJwt}.${signature}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
    signal: AbortSignal.timeout(10000),
  });

  const tokenJson = await tokenRes.json();
  if (!tokenRes.ok || !tokenJson.access_token) {
    throw new Error(
      tokenJson.error_description || tokenJson.error || 'Failed to obtain Google OAuth access token.'
    );
  }
  return tokenJson.access_token;
}

async function ensureSheetHeaders(accessToken) {
  const { sheetId, sheetTab } = env.googleSheets;
  const range = encodeURIComponent(`${sheetTab}!A1:N1`);
  const readUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${range}`;

  const readRes = await fetch(readUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal: AbortSignal.timeout(10000),
  });

  if (!readRes.ok) {
    const errText = await readRes.text();
    throw new Error(`Unable to read Google Sheet headers: ${errText}`);
  }

  const readJson = await readRes.json();
  const hasHeader = Array.isArray(readJson.values) && readJson.values.length > 0 && readJson.values[0].length > 0;
  if (hasHeader) return;

  const writeUrl = `${readUrl}?valueInputOption=USER_ENTERED`;
  const writeRes = await fetch(writeUrl, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ values: [SHEET_HEADERS] }),
    signal: AbortSignal.timeout(10000),
  });

  if (!writeRes.ok) {
    const errText = await writeRes.text();
    throw new Error(`Unable to initialize Google Sheet header row: ${errText}`);
  }
}

async function appendViaServiceAccount(booking) {
  const { sheetId, sheetTab } = env.googleSheets;
  const accessToken = await getServiceAccountAccessToken();
  await ensureSheetHeaders(accessToken);

  const range = encodeURIComponent(`${sheetTab}!A:N`);
  const appendUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    sheetId
  )}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

  const res = await fetch(appendUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      values: [bookingToRow(booking)],
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Sheets API append failed (${res.status}): ${errText}`);
  }

  return res.json();
}

async function appendViaAppsScript(booking) {
  const { appsScriptWebhookUrl } = env.googleSheets;
  const res = await fetch(appsScriptWebhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      headers: SHEET_HEADERS,
      booking,
      row: bookingToRow(booking),
    }),
    redirect: 'follow',
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Apps Script webhook failed (${res.status}): ${errText}`);
  }

  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const data = await res.json();
    if (data && data.success === false) {
      throw new Error(data.message || 'Apps Script returned failure status.');
    }
    return data;
  }
  return { ok: true };
}

export const googleSheetsService = {
  getConfigStatus() {
    const hasWebhook = Boolean(env.googleSheets.appsScriptWebhookUrl);
    const hasServiceAccount = Boolean(
      env.googleSheets.sheetId &&
        env.googleSheets.serviceAccountEmail &&
        env.googleSheets.privateKey
    );

    return {
      configured: hasWebhook || hasServiceAccount,
      provider: hasServiceAccount
        ? 'google_sheets_api_v4'
        : hasWebhook
          ? 'apps_script_webhook'
          : 'none',
      sheetTab: env.googleSheets.sheetTab,
    };
  },

  async appendBooking(booking) {
    const status = this.getConfigStatus();
    if (!status.configured) {
      return {
        configured: false,
        synced: false,
        provider: 'none',
        message: 'Google Sheets is not configured yet in backend/.env.',
      };
    }

    try {
      if (status.provider === 'google_sheets_api_v4') {
        await appendViaServiceAccount(booking);
      } else {
        await appendViaAppsScript(booking);
      }

      return {
        configured: true,
        synced: true,
        provider: status.provider,
      };
    } catch (error) {
      console.error('[GoogleSheetsSync] Error syncing booking:', error.message);
      return {
        configured: true,
        synced: false,
        provider: status.provider,
        error: error.message,
      };
    }
  },
};
