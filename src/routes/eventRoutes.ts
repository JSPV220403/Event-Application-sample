import express from "express";
import * as controller from '../controllers/eventController';

const router= express.Router();

router.post("/", controller.createEvent);
router.get("/", controller.getEvents);
router.get("/:id", controller.getEventById);

export default router;
