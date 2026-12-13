import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/shared/lib/metadata/seo-utils';

interface Props {
  children: ReactNode;
  modal: ReactNode;
}

export const metadata: Metadata = buildPageMetadata({
  title: 'Album Details',
  description:
    'View album details, explore attached tracks, and manage your collection.',
  path: '/albums/details'
});

export default function AlbumDetailsLayout({ children, modal }: Props) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
