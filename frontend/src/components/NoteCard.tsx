import { Pencil, Trash2 } from "lucide-react";

interface NoteCardProps {
  title: string;
  content: string;
  date: string;
  onEdit: () => void;
  onDelete: () => void;
}

export default function NoteCard({
  content,
  date,
  onEdit,
  onDelete,
  title,
}: NoteCardProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#18181F] p-5 transition hover:border-purple-500/40">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>

        <div className="flex items-center gap-2">
          <button
            onClick={onEdit}
            className="text-gray-400 transition hover:text-purple-500"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={onDelete}
            className="text-gray-400 transition hover:text-red-500"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      <p className="mt-3 text-sm leading-6 text-gray-400">{content}</p>

      <p className="mt-5 text-xs text-gray-500">{date}</p>
    </div>
  );
}
