import { useQuery } from '@tanstack/react-query';
import { getAlbums, albumCacheKeys } from '@/entities/albums';

export default function useAlbumsQuery(query?: string, offset?: string) {
  return useQuery({
    queryKey: albumCacheKeys.all(),
    queryFn: () => getAlbums({ query, offset }),
    staleTime: 60 * 1000
  });
}
