import React from 'react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className='p-1 gap-2 bg-gray-800 text-white'>
        <div className='flex max-w-5xl mx-auto items-center justify-between'>
            <Link href="/" className='p-2'>
                <span className='font-bold'>My Tech Blog</span>
            </Link>
            <nav>
                <ul className='flex list-none m-0 p-0 gap-4'>
                <li>
                    <Link href="/" className='p-2 hover:underline'>ホーム</Link>
                </li>
                <li>
                    <Link href="/blog" className='p-2 hover:underline'>ブログ一覧</Link>
                </li>
                </ul>
            </nav>
        </div>
    </header>
  );
}
