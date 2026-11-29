import { Router } from "express";
import { bookingController } from "./booking.controller";
import { authenticate } from "../../middleware/auth.middleware";

const router = Router();

// Create booking
router.post("/", authenticate, bookingController.createBooking);

export const bookingRoute = router;
