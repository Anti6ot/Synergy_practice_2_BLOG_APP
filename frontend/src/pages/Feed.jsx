import { useEffect, useState } from "react";
import api from "../api/api";
import PostCard from "../components/PostCard";
import Navbar from "../components/Navbar";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadFeed();
  }, []);

  const loadFeed = async () => {
    try {
      const res = await api.get("/posts/feed/me");

      setPosts(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />

      <div
        className="
    max-w-3xl
    mx-auto
    mt-10
">
        <h1
          className="
            text-4xl
            font-bold
            m-4
        ">
          Новости
        </h1>

        {posts.map((post) => (
          <PostCard
            userId={Number(localStorage.getItem("userId"))}
            post={post}
            key={post.id}
          />
        ))}
      </div>
    </>
  );
}
