import { AlbumDetails } from '@/features/album-details';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/shared/lib/metadata/seo-utils';
import { getAlbumById } from '@/entities/albums';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  try {
    const album = await getAlbumById(id);
    const albumDescription = `Explore ${album.name} by ${album.artist}, released on ${new Date(
      album.releaseDate
    ).toLocaleDateString()}.`;

    return buildPageMetadata({
      title: album.name,
      description: albumDescription,
      path: `/albums/details/${id}`,
      openGraph: {
        type: 'music.album'
      }
    });
  } catch {
    return buildPageMetadata({
      title: 'Album Details',
      description: 'Explore detailed information about a music album.',
      path: `/albums/details/${id}`
    });
  }
}

export default async function AlbumDetailsPage({ params }: Props) {
  const { id } = await params;

  return <AlbumDetails id={id} type="page" />;
}
