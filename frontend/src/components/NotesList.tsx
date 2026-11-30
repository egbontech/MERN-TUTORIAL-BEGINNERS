import { FileText } from "lucide-react";
import type { Note } from "../types/note";
import NoteCard from "./NoteCard";

interface NotesListProps {
  notes: Note[];
  onEditNote: (note: Note) => void;
  onDeleteNote: (id: string) => void;
}

export default function NotesList({
  notes,
  onEditNote,
  onDeleteNote,
}: NotesListProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div>
        <h2 className="text-2xl font-bold text-white">My Notes</h2>

        <p className="mt-1 text-sm text-gray-400">
          All your notes in one place.
        </p>
      </div>

      {/* notes grid */}
      {notes.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <NoteCard
              key={note._id}
              title={note.title}
              content={note.content}
              date={note.createdAt}
              onEdit={() => onEditNote(note)}
              onDelete={() => onDeleteNote(note._id)}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/10">
            <FileText size={30} className="text-purple-500" />
          </div>

          <h3 className="mt-5 text-lg font-semibold text-white">
            No notes yet
          </h3>

          <p className="mt-2 max-w-sm text-sm text-gray-400">
            You haven't created any notes yet. Start writing down your thoughts
            and ideas.
          </p>
        </div>
      )}
    </section>
  );
}
