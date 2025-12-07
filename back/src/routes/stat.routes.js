import { Router } from "express";
import { getTopAssists, getTopScorers } from "../controllers/stat.controller.js";

const router = Router();

router.get('/topScorers', getTopScorers);
router.get('/topAssists', getTopAssists);

export default router