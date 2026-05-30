import { useParams } from "react-router-dom";

import { useEffect, useState } from "react";
import api from "../api/api";
import PostCard from "../components/PostCard";

export default function TagPosts() {
  const { tag } = useParams();

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadPosts();
  }, [tag]);

  const loadPosts = async () => {
    const res = await api.get(`/posts/tag/${tag}`);

    setPosts(res.data);
  };

  return (
    <div>
      <h1>#{tag}</h1>

      {posts.map((post) => (
        <PostCard tag={tag} key={post.id} post={post} />
      ))}
    </div>
  );
}
