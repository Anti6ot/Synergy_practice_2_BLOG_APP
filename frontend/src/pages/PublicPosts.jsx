import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/api";
import PostCard from "../components/PostCard";

export default function PublicPosts() {
  const [posts, setPosts] = useState([]);
  const userId = localStorage.getItem("userId");
  const [searchTag, setSearchTag] = useState("");

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const res = await api.get("/posts");
    console.log(res.data);
    setPosts(res.data);
  };
  const filteredPosts = posts.filter((post) => {
    if (!searchTag.trim()) return true;

    return post.tags?.some((tag) =>
      tag.toLowerCase().includes(searchTag.toLowerCase())
    );
  });

  return (
    <>
      <Navbar />

      <div
        className="
    relative
      bg-slate-100
      p-4
      shadow-lg
      mb-6
  ">
        <h2
          className="
            text-4xl
            font-bold
            m-4
                ">
          Посты
        </h2>
        <div className="mb-6">
          <input
            type="text"
            placeholder="Поиск по тегу..."
            value={searchTag}
            onChange={(e) => setSearchTag(e.target.value)}
            className="
      w-full
      p-3
      rounded-lg
      border
      border-slate-300
      focus:outline-none
      focus:ring-2
      focus:ring-cyan-500
    "
          />
        </div>
        {filteredPosts.map((post) => (
          <PostCard userId={userId} key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}
