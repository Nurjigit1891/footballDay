import { Router } from "express";
import { createEvent, createEvents, getPlayersFromMatch } from "../controllers/event.controller.js";

const router = Router();

router.get('/getPlayers/:id', getPlayersFromMatch);
router.post('/createEvent', createEvent);
router.post('/createEvents', createEvents); // Новый эндпоинт для массового создания

export default router;