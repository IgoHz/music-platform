import { AlbumCreator } from '@/features/album-creator';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/shared/lib/metadata/seo-utils';

export const metadata: Metadata = buildPageMetadata({
  title: 'Create Album',
  description:
    'Use the album creator to upload, describe, and publish your own music content.',
  path: '/albums/create'
});

export default function CreateAlbumPage() {
  return <AlbumCreator />;
}
