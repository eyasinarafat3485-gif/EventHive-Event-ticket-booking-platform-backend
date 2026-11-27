// import { AppError } from "../../utils/appError";
// import type { ICreateEventPayload } from "./event.interface";
// import { eventRepository } from "./event.repository";
// // import { ICreateEventPayload } from "./event.interface";
// // import { AppError } from "../../errors/AppError";

// const createEventIntoDB = async (
//   payload: ICreateEventPayload,
// ) => {
//   const {
//     organizer_id,
//     total_seats,
//     price,
//     date,
//     title,
//     description,
//     category,
//     location,
//   } = payload;

//   // 1. Required fields validation
//   if (
//     !title?.trim() ||
//     !description?.trim() ||
//     !category?.trim() ||
//     !location?.trim() ||
//     !date
//   ) {
//     throw new AppError(400, "All required fields must be provided");
//   }

//   // 2. Check organizer exists
//   const organizer =
//     await eventRepository.findOrganizerById(organizer_id);

//   if (!organizer) {
//     throw new AppError(404, "Organizer not found");
//   }

//   // 3. Validate total seats
//   if (
//     !Number.isInteger(total_seats) ||
//     total_seats <= 0
//   ) {
//     throw new AppError(
//       400,
//       "Total seats must be a positive integer",
//     );
//   }

//   // 4. Validate price
//   if (!Number.isFinite(price) || price < 0) {
//     throw new AppError(
//       400,
//       "Price must be a valid non-negative number",
//     );
//   }

//   // 5. Validate date
//   if (Number.isNaN(Date.parse(date))) {
//     throw new AppError(400, "Invalid event date");
//   }

//   // 6. Prepare event data
//   const eventData = {
//     ...payload,
//     available_seats: total_seats,
//   };

//   // 7. Save event into database
//   const result =
//     await eventRepository.createEventIntoDB(eventData);

//   return result;
// };

// const getAllEventFromDB = async (search?: string) => {
//   const result = await eventRepository.getAllEventFromDB(search);

//   return result;
// };

// export const eventService = {
//   createEventIntoDB, getAllEventFromDB,
// };

import { AppError } from "../../utils/appError";
import type { ICreateEventPayload } from "./event.interface";
import { eventRepository } from "./event.repository";

const createEventIntoDB = async (payload: ICreateEventPayload) => {
  const {
    organizer_id,
    total_seats,
    price,
    date,
    title,
    description,
    category,
    location,
  } = payload;

  // 1. Required fields validation
  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim() ||
    typeof category !== "string" ||
    !category.trim() ||
    typeof location !== "string" ||
    !location.trim() ||
    typeof date !== "string" ||
    !date.trim()
  ) {
    throw new AppError(400, "All required fields must be provided");
  }

  // 2. Validate organizer ID
  if (!Number.isInteger(organizer_id) || organizer_id <= 0) {
    throw new AppError(400, "Invalid organizer ID");
  }

  // 3. Validate total seats
  if (!Number.isInteger(total_seats) || total_seats <= 0) {
    throw new AppError(400, "Total seats must be a positive integer");
  }

  // 4. Validate price
  if (!Number.isFinite(price) || price < 0) {
    throw new AppError(400, "Price must be a valid non-negative number");
  }

  // 5. Validate date
  const eventDate = new Date(date);

  if (Number.isNaN(eventDate.getTime())) {
    throw new AppError(400, "Invalid event date");
  }

  // 6. Check organizer exists
  const organizer = await eventRepository.findOrganizerById(organizer_id);

  if (!organizer) {
    throw new AppError(404, "Organizer not found");
  }

  // 7. Prepare event data
  const eventData = {
    ...payload,
    available_seats: total_seats,
  };

  // 8. Insert event into database
  const result = await eventRepository.createEventIntoDB(eventData);

  return result;
};

// Get all events with optional search
const getAllEventFromDB = async (search?: string) => {
  const result = await eventRepository.getAllEventFromDB(search);

  return result;
};

export const eventService = {
  createEventIntoDB,
  getAllEventFromDB,
};
