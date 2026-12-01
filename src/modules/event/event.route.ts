import { Router } from "express";
import { eventController } from "./event.controller";
import { authenticate } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/authorize.middleware";

const router = Router();

// create events 
router.post("/",authenticate, authorize("organizer"),eventController.createEvent);

// get all events
router.get("/", eventController.getAllEvents);

// single event get
router.get("/:id", eventController.getSingleEvents);

// single event update patch 
router.patch("/:id",authenticate,authorize("organizer"),eventController.updateEvent,);

// delete event
router.delete("/:id", authenticate,authorize("organizer"), eventController.deleteEvent)

export const eventRoute = router;