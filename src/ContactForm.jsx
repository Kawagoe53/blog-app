import "./App.css";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  //「今送信中かどうか」を示す旗（フラグ）
  //最初は送信してないので`false`がスタートとして自然
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true); //送信中フラグ立てる

    fetch(
      "https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/contacts",
      {
        method: "POST", //送信するモード
        headers: { "Content-Type": "application/json" }, //送り状,受け取り側への中身の説明
        body: JSON.stringify(data), // 通信で送れるのは文字列だけ！
        // なのでJSON.stringifyで文字列に変換する
      },
    )
      .then(() => {
        alert("送信しました");
        reset();
      })
      .catch((error) => {
        console.error(error);
        alert("送信に失敗しました");
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-medium text-gray-900 mb-8">問い合わせ</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* form onSubmit→送信ボタンが押された時に実行する処理を登録する場所」 */}
          {/* handleSubmit → react-hook-formが用意した関数 
          onSubmit →自分で定義した関数 */}

          {/* 名前 */}
          <div>
            <label htmlFor="name" className="block text-sm text-gray-600 mb-1">
              名前
            </label>
            <input
              id="name"
              type="text"
              disabled={isSubmitting}
              {...register("name", {
                required: "入力必須",
                maxLength: { value: 30, message: "最大30文字です" },
              })}
              className="w-full border border-gray-200 rounded px-3 py-2 text-gray-900 focus:outline-none focus:border-gray-400 transition-colors"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
            )}
          </div>
          {/* メールアドレス */}
          <div>
            <label htmlFor="email" className="block text-sm text-gray-600 mb-1">
              メールアドレス
            </label>
            <input
              id="email"
              type="email"
              disabled={isSubmitting}
              {...register("email", { required: "入力必須" })}
              className="w-full border border-gray-200 rounded px-3 py-2 text-gray-900 focus:outline-none focus:border-gray-400 transition-colors"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>
          {/* 本文 */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm text-gray-600 mb-1"
            >
              本文
            </label>
            <input
              id="message"
              type="text"
              disabled={isSubmitting}
              {...register("message", {
                required: "入力必須",
                maxLength: { value: 500, message: "最大500文字です" },
              })}
              className="w-full border border-gray-200 rounded px-3 py-2 text-gray-900 focus:outline-none focus:border-gray-400 transition-colors"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-400">
                {errors.message.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gray-900 text-white text-sm py-2.5 rounded hover:bg-gray-700 transition-colors"
          >
            送信
          </button>
        </form>
      </div>
    </div>
  );
}
