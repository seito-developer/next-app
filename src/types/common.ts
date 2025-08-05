export interface PostProps {
  slug: string;
  title: string;
  contents: string; // オプションで記事の内容も追加可能
  date: string; // オプションで記事の日付も追加可能
  tags: string[]; // オプションで記事のタグも追加可能
}