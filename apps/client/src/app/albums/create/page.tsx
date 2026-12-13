import { AlbumCreator } from '@/features/album-creator';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/shared/lib/metadata/seo-utils';

export const metadata: Metadata = buildPageMetadata({
  title: 'Create Album',
  description:
    'Use the album creator to describe, upload cover art, and publish your own music collection.',
  path: '/albums/create'
});

export default function CreateAlbumPage() {
  return <AlbumCreator />;
}
