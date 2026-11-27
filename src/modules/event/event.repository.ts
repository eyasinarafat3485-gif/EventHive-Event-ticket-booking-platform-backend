import { pool } from "../../db";
import type { ICreateEventDBPayload } from "./event.interface";

// Check organizer exists
const findOrganizerById = async (organizer_id: number) => {
  const result = await pool.query(
    `
      SELECT id
      FROM users
      WHERE id = $1
    `,
    [organizer_id],
  );

  return result.rows[0];
};

// Create Event
const createEventIntoDB = async (payload: ICreateEventDBPayload) => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    available_seats,
    price,
    organizer_id,
  } = payload;

  const result = await pool.query(
    `
      INSERT INTO events (
        title,
        description,
        category,
        date,
        location,
        total_seats,
        available_seats,
        price,
        organizer_id
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id,
    ],
  );

  return result.rows[0];
};

// Get all events
const getAllEventFromDB = async (search?: string) => {
  let query = `
    SELECT * FROM events
  `;

  const values: string[] = [];

//   if (search) {
//     query += `
//       WHERE title ILIKE $1
//       OR description ILIKE $1
//     `;

//     values.push(`%${search}%`);
//   }

if (search?.trim()) {
  query += `
    WHERE title ILIKE $1
    OR description ILIKE $1
  `;

  values.push(`%${search.trim()}%`);
}

  query += ` ORDER BY created_at DESC`;

  const result = await pool.query(query, values);

  return result;
};

export const eventRepository = {
  findOrganizerById,
  createEventIntoDB,
  getAllEventFromDB,
};
