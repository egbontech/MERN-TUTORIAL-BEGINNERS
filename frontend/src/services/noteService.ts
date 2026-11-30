import api from "../lib/axios";
import type { Note } from "../types/note";

// get all
export const getNotes = async (): Promise<Note[]> => {
  const response = await api.get<{
    success: boolean;
    message: string;
    notes: Note[];
  }>("/notes");

  return response.data.notes;
};

export const createNote = async (note: {
  title: string;
  content: string;
}): Promise<Note> => {
  const response = await api.post<{
    success: boolean;
    message: string;
    note: Note;
  }>("/notes", note);

  return response.data.note;
};

export const updateNote = async ({
  id,
  title,
  content,
}: {
  id: string;
  title: string;
  content: string;
}): Promise<Note> => {
  const response = await api.put<{
    success: boolean;
    message: string;
    note: Note;
  }>(`/notes/${id}`, { title, content });

  return response.data.note;
};


export const deleteNote = async (id:string) => {
  await api.delete(`/notes/${id}`);
}