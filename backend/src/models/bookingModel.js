import { getDatabase } from '../config/database.js';

const SELECT_BOOKING_COLUMNS = `
  id,
  reference_code AS referenceCode,
  booking_type AS bookingType,
  client_name AS clientName,
  partner_name AS partnerName,
  phone,
  email,
  purpose,
  selected_package AS selectedPackage,
  event_location AS eventLocation,
  start_date AS startDate,
  end_date AS endDate,
  notes,
  status,
  sheet_synced AS sheetSynced,
  sheet_synced_at AS sheetSyncedAt,
  created_at AS createdAt
`;

export const bookingModel = {
  create(booking) {
    const db = getDatabase();
    const stmt = db.prepare(`
      INSERT INTO bookings (
        reference_code,
        booking_type,
        client_name,
        partner_name,
        phone,
        email,
        purpose,
        selected_package,
        event_location,
        start_date,
        end_date,
        notes,
        status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      booking.referenceCode,
      booking.bookingType,
      booking.clientName,
      booking.partnerName,
      booking.phone,
      booking.email,
      booking.purpose,
      booking.selectedPackage,
      booking.eventLocation,
      booking.startDate,
      booking.endDate,
      booking.notes,
      booking.status || 'pending'
    );

    return this.findById(Number(result.lastInsertRowid));
  },

  findAll({ limit = 50, offset = 0 } = {}) {
    const db = getDatabase();
    const stmt = db.prepare(`
      SELECT ${SELECT_BOOKING_COLUMNS}
      FROM bookings
      ORDER BY id DESC
      LIMIT ? OFFSET ?
    `);
    return stmt.all(limit, offset);
  },

  findById(id) {
    const db = getDatabase();
    const stmt = db.prepare(`
      SELECT ${SELECT_BOOKING_COLUMNS}
      FROM bookings
      WHERE id = ?
    `);
    return stmt.get(id) || null;
  },

  findByReference(referenceCode) {
    const db = getDatabase();
    const stmt = db.prepare(`
      SELECT ${SELECT_BOOKING_COLUMNS}
      FROM bookings
      WHERE reference_code = ?
    `);
    return stmt.get(referenceCode) || null;
  },

  updateStatus(id, status) {
    const db = getDatabase();
    const stmt = db.prepare('UPDATE bookings SET status = ? WHERE id = ?');
    const res = stmt.run(status, id);
    if (res.changes === 0) return null;
    return this.findById(id);
  },

  markSheetSynced(id) {
    const db = getDatabase();
    const syncedAt = new Date().toISOString();
    const stmt = db.prepare(
      'UPDATE bookings SET sheet_synced = 1, sheet_synced_at = ? WHERE id = ?'
    );
    stmt.run(syncedAt, id);
    return this.findById(id);
  },
};
