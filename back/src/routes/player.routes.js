import { Router } from "express";
import { createPlayer, updatePlayer, getPlayers, deletePlayer } from "../controllers/player.controller.js";

const router = Router();

router.post('/', createPlayer);
router.get('/', getPlayers);
router.put('/:id', updatePlayer);
router.delete('/:id', deletePlayer);

export default router;

