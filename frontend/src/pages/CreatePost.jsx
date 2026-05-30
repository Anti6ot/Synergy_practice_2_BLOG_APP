import { useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [visibility, setVisibility] = useState("public");
  const [tags, setTags] = useState("");

  const handleCreate = async () => {
    try {
      await api.post("/posts", {
        title,
        content,
        visibility,
        tags: tags.split(",").map((tag) => tag.trim()),
      });

      alert("Post created");
    } catch (err) {
      console.error(err);
      alert("Error creating post");
    }
  };

  return (
    <>
      <Navbar />

      <div
        className="
    max-w-2xl
    mx-auto
    mt-10
    bg-slate-300
    p-8
    rounded-2xl
">
        <h2
          className="
        text-3xl
        font-bold
        mb-6
    ">
          Создать пост
        </h2>

        <input
          className="
            w-full
            p-3
            rounded-lg
            bg-slate-200
            mb-4
        "
          placeholder="Заголовок"
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="react,nodejs,docker"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="
          w-full
          p-3
          rounded-lg
          bg-slate-200
          mb-4
      "
        />
        <textarea
          className="
            w-full
            p-3
            rounded-lg
            bg-slate-200
            mb-4
        "
          placeholder="Описание"
          onChange={(e) => setContent(e.target.value)}
        />

        <select
          className="
            w-full
            p-3
            rounded-lg
            bg-slate-200
            mb-4
        "
          onChange={(e) => setVisibility(e.target.value)}>
          <option value="public">Публичный</option>
          <option value="private">Приватный</option>
        </select>

        <button
          className="
            w-full
                        bg-cyan-500
                        py-3
                        rounded-lg
                        font-bold
                        hover:bg-cyan-200
        "
          onClick={handleCreate}>
          Запостить
        </button>
      </div>
    </>
  );
}
