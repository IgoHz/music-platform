import { AlbumDetails } from '@/features/album-details';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/shared/lib/metadata/seo-utils';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  return buildPageMetadata({
    title: 'Album Details',
    description:
      'Preview detailed information about this album in the modal view.',
    path: `/albums/details/${id}`,
    robots: {
      index: false,
      follow: false
    }
  });
}

export default async function AlbumDetailsModalPage({ params }: Props) {
  const { id } = await params;

  return <AlbumDetails id={id} type="modal" />;
}
