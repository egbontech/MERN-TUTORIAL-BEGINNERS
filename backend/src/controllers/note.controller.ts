import { Request, Response } from "express";
import Note from "../models/Note";

export const getNotes = async (_req: Request, res: Response) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Notes retrieved successfully!",
      notes,
    });
  } catch (error) {
    console.error("Get notes error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve notes.",
    });
  }
};

export const createNote = async (req: Request, res: Response) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      res.status(400).json({
        success: false,
        message: "Title and content are required.",
      });
      return;
    }

    const note = await Note.create({
      title,
      content,
    });

    res.status(201).json({
      success: true,
      message: "Note created successfully!",
      note,
    });
  } catch (error) {
    console.error("Create note error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create note.",
    });
  }
};

export const updateNote = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { content, title } = req.body;

    if (!title || !content) {
      res.status(400).json({
        success: false,
        message: "Title and content are required.",
      });
      return;
    }

    const note = await Note.findByIdAndUpdate(
      id,
      {
        content,
        title,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!note) {
      res.status(404).json({
        success: false,
        message: "Note not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Note updated successfully!",
      note,
    });
  } catch (error) {
    console.error("Update note error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update note.",
    });
  }
};

export const deleteNote = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const note = await Note.findByIdAndDelete(id);

    if (!note) {
      res.status(404).json({
        success: false,
        message: "Note not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Note deleted successfully!",
    });
  } catch (error) {
    console.error("Delete note error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete note.",
    });
  }
};
