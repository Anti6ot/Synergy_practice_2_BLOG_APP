import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";
import PublicPosts from "./pages/PublicPosts";
import Feed from "./pages/Feed";
import Users from "./pages/Users";
import PostPage from "./pages/PostPage";
import EditPost from "./pages/EditPost";
import TagPosts from "./pages/TagPosts";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/create-post" element={<CreatePost />} />
      <Route path="/" element={<PublicPosts />} />
      <Route path="/feed" element={<Feed />} />
      <Route path="/users" element={<Users />} />
      <Route path="/posts/:id" element={<PostPage />} />
      <Route path="/edit-post/:id" element={<EditPost />} />
      <Route path="/tag/:tag" element={<TagPosts />} />
    </Routes>
  );
}

export default App;
