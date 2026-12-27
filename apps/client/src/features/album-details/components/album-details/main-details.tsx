'use client';

import Header from '@/shared/components/ui/header';
import ServerImage from '@/shared/components/server-image';
import useAlbumByIdQuery from '../../hooks/useAlbumByIdQuery';

interface Props {
  id: string;
}

export default function MainDetails({ id }: Props) {
  const { data: album, isLoading } = useAlbumByIdQuery(id);

  if (!album) {
    return null;
  }

  if (isLoading) {
    // TODO: Provide proper skeleton
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="flex flex-nowrap gap-4">
        <ServerImage
          width={256}
          height={256}
          src={album.coverImage}
          alt={`${album.name} album cover`}
        />
        <div className="flex flex-col gap-2">
          <Header type="h1">Album name: {album.name}</Header>
          <Header type="h2">Artist: {album.artist}</Header>
          <Header type="h3">Release date: {album.releaseDate}</Header>
        </div>
      </div>
      <div className="mt-4">
        <Header type="h2">Tracks ({album.tracks.length})</Header>
        <ul className="m-4">
          {album.tracks.map((trackId) => (
            <li key={trackId} className="text-base">
              {trackId}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
