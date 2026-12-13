import { Button } from '@/shared/components/ui/button';
import { Separator } from '@/shared/components/ui/separator';
import Link from 'next/link';
import AlbumList from './albums/album-list';
import Header from '@/shared/components/ui/header';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient
} from '@tanstack/react-query';
import AlbumSearch from './albums/album-search';
import { getAlbums, albumCacheKeys } from '@/entities/albums';

interface Props {
  query?: string;
  offset?: string;
}

export default async function Albums({ query, offset }: Props) {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: albumCacheKeys.all(),
    queryFn: () => getAlbums({ query, offset })
  });

  return (
    <>
      <div className="flex justify-between m-4">
        <Header className="content-center" type="h1">
          Albums
        </Header>
        <AlbumSearch />
        <Button size="lg">
          <Link className="text-sm" href="/albums/create">
            Create
          </Link>
        </Button>
      </div>
      <Separator />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <AlbumList />
      </HydrationBoundary>
    </>
  );
}
