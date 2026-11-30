import { Router } from "express";
import { createNote, deleteNote, getNotes, updateNote } from "../controllers/note.controller";

const router = Router();

// get all notes
router.get("/",getNotes);

router.post("/",createNote);

router.put("/:id",updateNote);

router.delete("/:id",deleteNote);

export default router