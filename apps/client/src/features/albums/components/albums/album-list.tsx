'use client';

import AlbumListItem from './album-list/album-list-item';
import useAlbumsQuery from '../../hooks/useAlbumsQuery';
import { useSearchParams } from 'next/navigation';
import AlbumsPagination from './album-list/albums-pagination';

export default function AlbumList() {
  const searchParams = useSearchParams();
  const query = searchParams.get('query') ?? '';
  const offset = searchParams.get('offset') ?? '';

  const { data: albumsData, isLoading } = useAlbumsQuery(query, offset);

  if (!albumsData) {
    return null;
  }

  const { albums, pages, currentPage } = albumsData;

  if (isLoading) {
    // TODO: Provide proper skeleton
    return <div>Loading...</div>;
  }

  return (
    <>
      <ul className="m-4">
        {albums.map((album) => (
          <AlbumListItem key={album._id} album={album} />
        ))}
      </ul>
      <AlbumsPagination
        className="m-4"
        pages={pages}
        currentPage={currentPage}
      />
    </>
  );
}
