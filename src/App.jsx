import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PostsDetail from "./PostsDetail.jsx";
import Posts from "./Posts.jsx";
import Header from "./header.jsx";

export default function App({ src }) {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Posts src={src} />} />
        <Route path="/posts/:id" element={<PostsDetail src={src} />} />
      </Routes>
    </BrowserRouter>
  );
}
