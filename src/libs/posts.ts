import fs from 'fs'; // Node.jsに組み込まれている「ファイルシステム」モジュール
import path from 'path'; // ファイルやディレクトリのパスを扱うためのモジュール
import matter from 'gray-matter'; // Frontmatter解析の専門家
import { remark } from 'remark'; // Markdownエンジンの本体
import html from 'remark-html'; // HTML変換プラグイン
import { PostProps } from '@/types/common';

// 投稿記事が格納されているディレクトリへのパスを取得
const postsDirectory = path.join(process.cwd(), '_posts');

// すべての記事データを日付順にソートして取得する関数
export function getSortedPostsData() {
  // 1. _postsディレクトリ内の全ファイル名を取得
  const fileNames = fs.readdirSync(postsDirectory);

  // 2. 各ファイルの中身を読み込み、データを抽出
  const allPostsData = fileNames.map(fileName => {
    // ファイル名から拡張子".md"を取り除き、URLのslugとして使用
    const slug = fileName.replace(/\.md$/, '');

    // ファイルへのフルパスを生成
    const fullPath = path.join(postsDirectory, fileName);
    // ファイルの中身を文字列として同期的に読み込む
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    // gray-matterを使って、Frontmatterと本文を分離
    const matterResult = matter(fileContents);

    // 必要なデータ（slugとFrontmatter）をオブジェクトとして返す
    const { slug: _ignored, ...postData } = matterResult.data as PostProps;
    return {
      slug,
      ...postData,
    };
  });

  // 3. 記事データを日付の降順（新しいものが上）にソート
  return allPostsData.sort((a: PostProps, b: PostProps) => {
    return a.date < b.date ? 1 : -1;
  });
}

// 動的ルートのパス（slug）の一覧を取得する関数
export function getAllPostSlugs() {
  const fileNames = fs.readdirSync(postsDirectory);
  // 返すべき形式は { params: { slug: '...' } } ではない点に注意！
  // Next.js 13以降、generateStaticParamsは { slug: '...' } の配列を返す
  return fileNames.map(fileName => {
    return {
      slug: fileName.replace(/\.md$/, ''),
    };
  });
}

// 特定のslugに基づいて、記事の本文を含む完全なデータを取得する関数
export async function getPostData(slug: string) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Post file not found: ${fullPath}`);
  }
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  // Frontmatterを解析
  const matterResult = matter(fileContents);

  // remarkを使ってMarkdownをHTMLに変換（非同期処理）
  const processedContent = await remark()
    .use(html) // HTMLプラグインを使用
    .process(matterResult.content); // 本文を処理
  const contentHtml = processedContent.toString();

  // slug、本文HTML、Frontmatterを結合して返す
  return {
    slug,
    contentHtml,
    ...(matterResult.data as { title: string; date: string }),
  };
}
