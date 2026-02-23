import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PostsDetail from "./PostsDetail.jsx";
import Posts from "./Posts.jsx";
import Header from "./header.jsx";
import ContactForm from "./ContactForm.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/posts/:id" element={<PostsDetail />} />
        <Route path="/contact" element={<ContactForm />} />
      </Routes>
    </BrowserRouter>
  );
}
