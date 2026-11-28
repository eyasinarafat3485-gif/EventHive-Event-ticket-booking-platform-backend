import { AppError } from "../../utils/appError";
import type { ICreateEventPayload } from "./event.interface";
import { eventRepository } from "./event.repository";

const createEventIntoDB = async (
  payload: ICreateEventPayload,
  organizerId: number
) => {
  const {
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

  // 2. Validate total seats
  if (!Number.isInteger(total_seats) || total_seats <= 0) {
    throw new AppError(400, "Total seats must be a positive integer");
  }

  // 3. Validate price
  if (!Number.isFinite(price) || price < 0) {
    throw new AppError(400, "Price must be a valid non-negative number");
  }

  // 4. Validate date
  const eventDate = new Date(date);

  if (Number.isNaN(eventDate.getTime())) {
    throw new AppError(400, "Invalid event date");
  }

  // 5. Check organizer exists
  const organizer = await eventRepository.findOrganizerById(organizerId);

  if (!organizer) {
    throw new AppError(403, "Only organizers can create events");
  }

  // 6. Prepare event data
  const eventData = {
    ...payload,
    organizer_id: organizerId,
    available_seats: total_seats,
  };

  // 7. Insert event into database
  const result = await eventRepository.createEventIntoDB(eventData);

  return result;
};

// Get all events with optional search
const getAllEventFromDB = async (search?: string) => {
  const result = await eventRepository.getAllEventFromDB(search);

  return result;
};

const getSingleEventFromDB = async (id: number) => {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, "Invalid event ID");
  }

  const result = await eventRepository.getSingleEventFromDB(id);

  if (!result) {
    throw new AppError(404, "Event not found");
  }

  return result;
};

export const eventService = {
  createEventIntoDB,
  getAllEventFromDB,
  getSingleEventFromDB,
};
