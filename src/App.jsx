import "./App.css";
import { Routes, Route } from "react-router-dom";
import PostsDetail from "./PostsDetail.jsx";
import Posts from "./Posts.jsx";

export default function App({ src }) {
  return (
    <Routes>
      <Route path="/" element={<Posts src={src} />} />
      <Route path="/post/:id" element={<PostsDetail src={src} />} />
    </Routes>
  );
}
