import { Button } from '@/shared/components/ui/button';
import Link from 'next/link';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient
} from '@tanstack/react-query';
import ModalWrapper from '@/shared/components/modal-wrapper';
import { getAlbumById, albumCacheKeys } from '@/entities/albums';
import MainDetails from './album-details/main-details';

interface Props {
  id: string;
  type: 'page' | 'modal';
}

export default async function AlbumDetails({ id, type }: Props) {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: albumCacheKeys.detail(id),
    queryFn: () => getAlbumById(id),
    staleTime: 60 * 1000
  });

  if (type === 'modal') {
    return (
      <ModalWrapper
        backUrl="/albums"
        dialogTitle="Album Details"
        dialogDescription="View detailed information about this album."
      >
        <HydrationBoundary state={dehydrate(queryClient)}>
          <MainDetails id={id} />
        </HydrationBoundary>
      </ModalWrapper>
    );
  }

  return (
    <div className="flex flex-col justify-start gap-6">
      <Button className="w-fit" size="lg" variant="secondary">
        <Link className="text-sm" href="/albums">
          Back to Albums
        </Link>
      </Button>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <MainDetails id={id} />
      </HydrationBoundary>
    </div>
  );
}
