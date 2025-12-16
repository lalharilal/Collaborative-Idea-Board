import { Router } from "express";
import {
  addComment,
  analyticsSummary,
  createIdea,
  deleteIdea,
  getIdea,
  listIdeas,
  updateStatus,
  voteIdea,
} from "../controllers/ideaController.js";

const router = Router();

router.get("/ideas", listIdeas);
router.get("/ideas/:id", getIdea);
router.post("/ideas", createIdea);
router.post("/ideas/:id/vote", voteIdea);
router.post("/ideas/:id/comments", addComment);
router.patch("/ideas/:id/status", updateStatus);
router.delete("/ideas/:id", deleteIdea);

router.get("/analytics/summary", analyticsSummary);

export default router;

