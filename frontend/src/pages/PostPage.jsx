import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import CommentForm from "../components/CommentForm";
import CommentList from "../components/CommentList";

export default function PostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");
  const [comments, setComments] = useState([]);

  const loadComments = async () => {
    try {
      const res = await api.get(
        `/comments/${id}`
      );
  
      setComments(res.data);
  
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadPost();
    loadComments();
  }, []);





  const loadPost = async () => {
    try {
      const res = await api.get(`/posts/${id}`);
      setPost(res.data);
    } catch (error) {
      setError(error.response?.data?.message);
    }
  };

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!post) {
    return <h2>Loading...</h2>;
  }

  return (
    <div
      className="
        max-w-4xl
        mx-auto
        mt-10
        px-4
      "
    >
      <div
        className="
          bg-white
          rounded-2xl
          shadow-lg
          p-8
        "
      >
        <h1
          className="
            text-4xl
            font-bold
            mb-4
          "
        >
          {post.title}
        </h1>
  
        <div
          className="
            flex
            justify-between
            mb-6
            text-gray-500
          "
        >
          <span>
            @{post.username}
          </span>
  
          <span>
            {post.visibility}
          </span>
        </div>
  
        <div
          className="
            whitespace-pre-wrap
            text-lg
            leading-relaxed
          "
        >
          {post.content}
        </div>
  
        <div
          className="
            flex
            gap-2
            mt-8
            flex-wrap
          "
        >
          {post.tags?.map((tag) => (
            <span
              key={tag}
              className="
                bg-blue-100
                text-blue-700
                px-3
                py-1
                rounded-full
              "
            >
              #{tag}
            </span>
          ))}
        </div>
  
      </div>
  
      <div
        className="
          bg-white
          mt-8
          rounded-2xl
          p-6
          shadow-lg
        "
      >
        <CommentForm
          postId={post.id}
          onCreated={loadComments}
        />
  
        <CommentList
          comments={comments}
        />
      </div>
  
    </div>
  );
}
