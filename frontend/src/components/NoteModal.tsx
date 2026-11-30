import { Loader2, X } from "lucide-react";
import { useState } from "react";

interface NoteModalProps {
  onClose: () => void;
  onSave: (title: string, content: string) => Promise<void>;
  initialTitle?: string;
  initialContent?: string;
  isEditing?: boolean;
  isLoading?: boolean;
}

export default function NoteModal({
  onClose,
  onSave,
  initialContent = "",
  initialTitle = "",
  isEditing = false,
  isLoading = false,
}: NoteModalProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    await onSave(title, content);

    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <div className="w-full max-w-lg rounded-xl border border-white/10 bg-[#18181F] p-6">
        {/* modal header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">
            {isEditing ? "Edit Note" : "Create Note"}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 transition hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Title
            </label>

            <input
              type="text"
              className="w-full rounded-lg border border-white/10 bg-[#0B0B0F] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-purple-500"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter Note Title"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Content
            </label>

            <input
              type="text"
              className="w-full rounded-lg border border-white/10 bg-[#0B0B0F] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-purple-500"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter Note Content"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-gray-300 transition hover:bg-white/5"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-purple-700"
            >
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Saving...
                </>
              ) : isEditing ? (
                "Update Note"
              ) : (
                "Save Note"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
