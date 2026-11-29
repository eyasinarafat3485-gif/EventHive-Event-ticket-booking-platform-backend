import type { Request, Response } from "express";
import { bookingService } from "./booking.service";

const createBooking = async (req: Request, res: Response) => {
  try {
    const attendeeId = req.user!.id;

    const result = await bookingService.createBookingIntoDB(
      req.body,
      attendeeId,
    );

    res.status(201).json({
      success: true,
      message: "Tickets booked successfully",
      data: result,
    });
  } catch (error: any) {
     console.log("Booking Error:", error);
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : "Internal Server Error",
    });
  }
};

export const bookingController = {
  createBooking,
};
