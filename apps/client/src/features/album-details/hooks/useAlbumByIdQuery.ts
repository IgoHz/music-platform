import { useQuery } from '@tanstack/react-query';
import { albumCacheKeys } from '@/entities/albums/model/cache-keys-factory';
import { getAlbumById } from '@/entities/albums';

export default function useAlbumByIdQuery(id: string) {
  return useQuery({
    queryKey: albumCacheKeys.detail(id),
    queryFn: () => getAlbumById(id),
    staleTime: 60 * 1000
  });
}
