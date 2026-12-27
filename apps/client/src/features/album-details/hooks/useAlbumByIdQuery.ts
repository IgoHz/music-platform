import { useQuery } from '@tanstack/react-query';
import { getAlbumById, albumCacheKeys } from '@/entities/album';

export default function useAlbumByIdQuery(id: string) {
  return useQuery({
    queryKey: albumCacheKeys.detail(id),
    queryFn: () => getAlbumById(id),
    staleTime: 60 * 1000
  });
}
