import { Router } from "express";
import { eventController } from "./event.controller";
import { authenticate } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/authorize.middleware";

const router = Router();

// Only authenticated organizers can create events
router.post(
  "/",
  authenticate,
  authorize("organizer"),
  eventController.createEvent
);

// Public route
router.get("/", eventController.getAllEvents);
// Single events get
router.get("/:id", eventController.getSingleEvents);

export const eventRoute = router;