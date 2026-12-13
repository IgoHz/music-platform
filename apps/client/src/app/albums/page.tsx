import { Albums } from '@/features/albums';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/shared/lib/metadata/seo-utils';

interface Props {
  searchParams: Promise<{ query?: string; offset?: string }>;
}

export const metadata: Metadata = buildPageMetadata({
  title: 'Albums',
  description:
    'Browse the latest and most exciting music albums from all genres and discover new favorites.',
  path: '/albums'
});

export default async function AlbumsPage({ searchParams }: Props) {
  const { query, offset } = await searchParams;
  return <Albums query={query} offset={offset} />;
}
