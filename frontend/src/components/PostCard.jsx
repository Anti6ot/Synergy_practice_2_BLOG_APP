import { Link } from "react-router-dom";
import { Pencil, X } from "lucide-react";
import api from "../api/api";

export default function PostCard({ userId, post }) {
  const deletePost = async () => {
    try {
      await api.delete(`/posts/${post.id}`);

      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      className="
      relative
        bg-slate-200
        rounded-2xl
        p-6
        shadow-lg
        border
        border-slate-700
        mb-6
    ">
      <div className="flex flex-wrap gap-2 mt-4">
        {post.tags?.map((tag) => (
          <span
            key={tag}
            className="
        bg-cyan-100
        text-cyan-700
        px-3
        py-1
        rounded-full
        text-sm
      ">
            #{tag}
          </span>
        ))}
      </div>
      <Link to={`/posts/${post.id}`}>
        <h2
          className="
                    text-2xl
                    font-bold
                    hover:text-cyan-400
                ">
          {post.title}
        </h2>
      </Link>

      <p
        className="
                mt-4
                text-slate-700
            ">
        {post.content}
      </p>

      <div
        className="
                flex
                justify-between
                mt-6
                text-sm
                text-slate-400
            ">
        <span>@{post.username}</span>
        <span>{post.visibility}</span>
      </div>

      {userId == post.author_id && (
        <div
          className="
            absolute
            top-8
            right-4
            flex
            gap-2">
          {" "}
          <Link
            className="
                     bg-slate-300
                      hover:bg-cyan-500
                      p-2
                      rounded-lg
                      transition
                              "
            to={`/edit-post/${post.id}`}>
            <Pencil size={18} />
          </Link>
          <button
            className="
                      bg-slate-300
                      hover:bg-red-500
                      p-2
                      rounded-lg
                      transition
                              "
            onClick={deletePost}>
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
