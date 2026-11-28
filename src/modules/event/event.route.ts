import { Router } from "express";
import { eventController } from "./event.controller";
import { authenticate } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/authorize.middleware";

const router = Router();

// create events 
router.post("/",authenticate, authorize("organizer"),eventController.createEvent);

// get all events route
router.get("/", eventController.getAllEvents);

// Single events get
router.get("/:id", eventController.getSingleEvents);

// single events update patch 
router.patch("/:id",authenticate,authorize("organizer"),eventController.updateEvent,);

export const eventRoute = router;