import { useParams, Link } from "react-router-dom";
import "./App.css";
import "./index.css";
import { formatDate } from "./utils/formatDate";
import { useState } from "react";
import { useEffect } from "react";

export default function PostsDetail() {
  const { id } = useParams();
  const [error, setError] = useState(null);
  const [post, setPostDetail] = useState({});

  useEffect(() => {
    const fetcher = async () => {
      try {
        const res = await fetch(
          `https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts/${id}`,
        );
        const data = await res.json();
        setPostDetail(data.post);
      } catch (e) {
        console.log(e);
        setError("エラーが発生しました");
      }
    };

    fetcher();
  }, [id]);

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="max-w-3xl mx-auto bg-white">
      <img
        src={post.thumbnailUrl}
        className="w-full h-auto object-cover mb-4"
      />
      <div className="text-black">
        <p className="text-sm text-gray-600">
          {formatDate(post.createdAt)}, {post.categories}
        </p>
        <h1 className="font-bold text-2xl my-4">{post.title}</h1>
        <div
          className="text-gray-700"
          dangerouslySetInnerHTML={{ __html: post.content }}
        ></div>
        <Link to="/">
          <p className="text-blue-600 mb-8">一覧へ戻る</p>
        </Link>
      </div>
    </div>
  );
}
