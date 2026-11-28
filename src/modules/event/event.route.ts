import { Router } from "express";
import { eventController } from "./event.controller";
import { authenticate } from "../../middleware/auth.middleware";

const router = Router();

// Protected route
router.post("/", authenticate, eventController.createEvent);

// Public route
router.get("/", eventController.getAllEvents);

export const eventRoute = router;