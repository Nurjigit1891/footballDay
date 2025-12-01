import { Router } from "express";
import { addTeamsScoreInGame, createGame, getGamesInMatch, getTeamsFromMatch } from "../controllers/game.controller.js";

const router = Router();

router.get('/getTeams/:id', getTeamsFromMatch);
router.post('/createGame', createGame);
router.put('/addTeamsScoreInGame/:id', addTeamsScoreInGame);
router.get('/getGamesInMatch/:id', getGamesInMatch);

export default router;