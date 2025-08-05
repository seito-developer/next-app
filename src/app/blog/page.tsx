import React from "react";
import Link from "next/link";
import { PostProps } from "@/types/common";
import { Metadata } from "next";
import { getSortedPostsData } from "@/libs/posts";

export const metadata: Metadata = {
  title: "ブログ記事一覧 | My Tech Blog",
  description: "最新のWeb技術に関するブログ記事の一覧です。",
};

export default function BlogPage() {
    // サーバーコンポーネント内で、先ほど作った関数を呼び出す
  // この処理はサーバーサイド（ビルド時またはリクエスト時）で実行される
  const allPostsData = getSortedPostsData();
  
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">ブログ記事一覧</h1>
      <ul className="list-none m-0 p-0">
        {(allPostsData as PostProps[]).map((post: PostProps) => (
          <li className="mb-4" key={post.slug}>
            <Link href={`/blog/${post.slug}`}>
              <span className="text-lg text-gray-500 mr-2">{post.date}</span>
              <span className="text-lg underline">{post.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
