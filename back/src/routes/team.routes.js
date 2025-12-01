import { Router } from "express";
import { searchTeams } from "../controllers/match.controller.js";

const router = Router();

router.get('/search', searchTeams);

export default router;

