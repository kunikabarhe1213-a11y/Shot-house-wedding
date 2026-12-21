import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.resolve(__dirname, '../..');

dotenv.config({ path: path.join(backendRoot, '.env') });

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  dbPath: path.resolve(backendRoot, process.env.DB_PATH || './data/shothouse.db'),
  googleSheets: {
    appsScriptWebhookUrl: (process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL || '').trim(),
    sheetId: (process.env.GOOGLE_SHEET_ID || '').trim(),
    sheetTab: (process.env.GOOGLE_SHEET_TAB || 'Bookings').trim(),
    serviceAccountEmail: (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || '').trim(),
    privateKey: (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n').trim(),
  },
};
