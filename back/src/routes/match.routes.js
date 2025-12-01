// match.routes.js
import { Router } from "express";
import { createMatch, searchTeams, getTeamsFromMatch } from "../controllers/match.controller.js";

const router = Router();

router.post('/', createMatch);
router.get('/search', searchTeams);
router.get('/getTeams/:id', getTeamsFromMatch); // ✅ Новый эндпоинт

export default router;