import { pool } from "../../db";
import { AppError } from "../../utils/appError";

const createBookingIntoDB = async (
  eventId: number,
  attendeeId: number,
  ticketsBooked: number,
) => {
  const client = await pool.connect();

  try {
    // Start transaction
    await client.query("BEGIN");

    const eventResult = await client.query(
      `
        SELECT id, organizer_id, date, price, available_seats
        FROM events
        WHERE id = $1
        FOR UPDATE
      `,
      [eventId],
    );

    if (eventResult.rows.length === 0) {
      throw new AppError(404, "Event not found");
    }

    const event = eventResult.rows[0];

    if (event.organizer_id === attendeeId) {
      throw new AppError(403, "You cannot book tickets for your own event");
    }

    // Check event date
    const eventDate = new Date(event.date);

    if (eventDate.getTime() <= Date.now()) {
      throw new AppError(400, "This event has already passed");
    }

    // Check available seats
    if (event.available_seats < ticketsBooked) {
      throw new AppError(400, "Not enough available seats");
    }

    // Update available seats
    await client.query(
      `
    UPDATE events
    SET
      available_seats = available_seats - $1,
      updated_at = NOW()
    WHERE id = $2
  `,
      [ticketsBooked, eventId],
    );

    // Calculate total price
    const totalPrice = Number(event.price) * ticketsBooked;

    // Insert booking
    const bookingResult = await client.query(
      `
    INSERT INTO bookings (
      event_id,
      attendee_id,
      tickets_booked,
      total_price,
      status
    )
    VALUES ($1, $2, $3, $4, 'confirmed')
    RETURNING *
  `,
      [eventId, attendeeId, ticketsBooked, totalPrice],
    );

    // Commit transaction
    await client.query("COMMIT");

    return bookingResult.rows[0];
  } catch (error) {
    // If anything fails, undo all database changes
    await client.query("ROLLBACK");
    throw error;
  } finally {
    // Always release database connection
    client.release();
  }
};

export const bookingRepository = {
  createBookingIntoDB,
};
