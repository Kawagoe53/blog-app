import { Link } from "react-router-dom";
import "./App.css";

export default function Posts({ src }) {
  const formatDate = (createdAt) => {
    const date = new Date(createdAt);
    return date.toLocaleDateString("ja-JP");
  };

  return (
    <div className="bg-white min-h-screen min-w-screen">
      <h1 className="text-black flex justify-center">記事一覧</h1>

      {src.map((post) => (
        <Link
          to={`/posts/${post.id}`}
          key={post.id}
          className="grid grid-cols-[200px_1fr] gap-4 border-b border-[#e5e7eb] max-w-3xl mx-auto"
        >
          <img
            src={post.thumbnailUrl}
            className="w-fit h-30 shrink-0 object-cover m-3"
          />
          <ul className="text-black">
            <li>
              {formatDate(post.createdAt)},{post.categories}
            </li>
            <li className="font-bold">{post.title}</li>
            <li
              className="text-sm1 text-gray-700 overflow-hidden line-clamp-2"
              dangerouslySetInnerHTML={{ __html: post.content }}
            ></li>
          </ul>
        </Link>
      ))}
    </div>
  );
}
