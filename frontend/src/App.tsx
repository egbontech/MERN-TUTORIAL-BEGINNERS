import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Navbar from "./components/Navbar";
import { createNote, deleteNote, getNotes, updateNote } from "./services/noteService";
import NotesList from "./components/NotesList";
import { useState } from "react";
import type { Note } from "./types/note";
import NoteModal from "./components/NoteModal";

function App() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<null | Note>(null);
  //fetch the notes
  const {
    isLoading,
    error,
    data: notes = [],
  } = useQuery({
    queryKey: ["notes"],
    queryFn: getNotes,
  });

  const CreateNoteMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      handleCloseModal();
    },
  });

  const updateNoteMutation = useMutation({
    mutationFn: updateNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      handleCloseModal();
    },
  });

  const deleteNoteMutation = useMutation({
    mutationFn:deleteNote,
     onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });      
    },
  })

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleUpdateNote = async (title: string, content: string) => {
    if (!editingNote) return;

    await updateNoteMutation.mutateAsync({
      id: editingNote._id,
      title,
      content,
    });
  };
  const handleDeleteNote = (id:string) => {
     deleteNoteMutation.mutate(id)
  };
  const handleSaveNote = async (title: string, content: string) => {
    await CreateNoteMutation.mutateAsync({ title, content });
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingNote(null);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F]">
      <Navbar onCreateNote={() => setIsModalOpen(true)} />

      {isLoading ? (
        <div className="flex justify-center py-20 text-gray-400">
          Loading notes...
        </div>
      ) : error ? (
        <div className="flex justify-center py-20 text-red-400">
          Failed to load notes.
        </div>
      ) : (
        <NotesList
          notes={notes}
          onEditNote={handleEditNote}
          onDeleteNote={handleDeleteNote}
        />
      )}

      {isModalOpen && (
        <NoteModal
          onSave={editingNote ? handleUpdateNote : handleSaveNote}
          onClose={handleCloseModal}
          isLoading={
            CreateNoteMutation.isPending || updateNoteMutation.isPending
          }
          initialContent={editingNote?.content}
          initialTitle={editingNote?.title}
          isEditing={!!editingNote}
        />
      )}
    </div>
  );
}

export default App;
