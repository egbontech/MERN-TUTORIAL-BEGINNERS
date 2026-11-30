import { Plus, StickyNote } from "lucide-react";

interface NavbarProps {
  onCreateNote: () => void;
}

export default function Navbar({onCreateNote}:NavbarProps) {
  return (
    <nav className="border-b border-white/10 bg-[#111116]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* logo */}
        <div className="flex items-center gap-2">
          <StickyNote size={24} className="text-purple-500" />

          <h1 className="text-xl font-bold text-white">NoteFlow</h1>
        </div>

        <button onClick={onCreateNote} className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-700">
          <Plus size={18} />
          Create Note
        </button>
      </div>
    </nav>
  );
}
