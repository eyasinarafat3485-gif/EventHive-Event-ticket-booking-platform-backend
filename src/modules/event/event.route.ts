import { Router } from "express";
import { eventController } from "./event.controller";
import { authenticate } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/authorize.middleware";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("organizer"),
  eventController.createEvent,
);
router.get("/", eventController.getAllEvents);
router.get("/:id", eventController.getSingleEvents);
router.patch(
  "/:id",
  authenticate,
  authorize("organizer"),
  eventController.updateEvent,
);
router.delete(
  "/:id",
  authenticate,
  authorize("organizer"),
  eventController.deleteEvent,
);

export const eventRoute = router;
