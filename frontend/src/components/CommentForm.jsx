import { useState } from "react";

import api from "../api/api";

export default function CommentForm({ postId, onCreated }) {
  const [content, setContent] = useState("");

  const createComment = async () => {
    try {
      await api.post(`/comments/${postId}`, {
        content,
      });

      setContent("");

      onCreated();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="mt-6">

      <textarea
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        className="
          w-full
          border
          rounded-lg
          p-3
        "
        placeholder="Comment..."
      />

      <button
        onClick={createComment}
        className="
          mt-2
          bg-blue-500
          text-white
          px-4
          py-2
          rounded-lg
        "
      >
        Send
      </button>

    </div>
  );
}
