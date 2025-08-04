import { getAllPostSlugs, getPostData } from '@/libs/posts';
import type { Metadata } from 'next';

// このページのProps（引数）の型を定義
type Props = {
  params: {
    // この`slug`は、フォルダ名`[slug]`に対応している
    slug: string; 
  };
};

export function generateStaticParams() {
  const paths = getAllPostSlugs();
  // pathsは [{ slug: 'hello-nextjs' }, { slug: '...' }] のような配列
  return paths;
}

// Next.jsがURLから`params`を自動的にこのコンポーネントに渡してくれる
export default async function PostPage({ params }: Props) {
  // `params`から`slug`を取り出し、対応する記事データを取得
  const postData = await getPostData(params.slug);

  return (
    <article className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-2">{postData.title}</h1>
      <div className="text-gray-500 mb-8">{postData.date}</div>
      
      {/* remarkで変換したHTML文字列をページに表示するための記述。
        `dangerouslySetInnerHTML`という名前は、開発者に「XSS脆弱性に注意せよ」と
        警告するためのもの。今回は自分たちが管理するMarkdownを変換しているため安全。
      */}
      <div 
        className="prose dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: postData.contentHtml }} 
      />
    </article>
  );
}
