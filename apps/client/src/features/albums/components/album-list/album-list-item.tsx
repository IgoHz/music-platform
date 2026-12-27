'use client';

import { Button } from '@/shared/components/ui/button';
import Icon from '@/shared/components/ui/icon';
import Link from 'next/link';
import Header from '@/shared/components/ui/header';
import useDeleteAlbumByIdMutation from '../../hooks/useDeleteAlbumByIdMutation';
import ServerImage from '@/shared/components/server-image';
import { Album } from '@/entities/album';

interface Props {
  album: Album;
}

export default function AlbumListItem({ album }: Props) {
  const deleteAlbumMutation = useDeleteAlbumByIdMutation();

  function handleDeleteAlbumClick() {
    deleteAlbumMutation.mutate(album._id);
  }

  return (
    <li className="flex justify-between not-first:mt-4">
      <div className="flex justify-start items-center gap-4">
        <ServerImage
          width={96}
          height={96}
          src={album.coverImage}
          alt={`${album.name} album cover`}
        />
        <div className="flex flex-col">
          <Header type="h2">{album.name}</Header>
          <span className="text-base">{album.artist}</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Button size="icon" variant="ghost">
          <Link href={`/albums/details/${album._id}`}>
            <Icon iconName="info" className="size-6" />
          </Link>
        </Button>
        <Button size="icon" variant="ghost" onClick={handleDeleteAlbumClick}>
          <Icon iconName="trash" className="size-6" />
        </Button>
      </div>
    </li>
  );
}
