import { useMutation, useQueryClient } from '@tanstack/react-query';
import { albumCacheKeys } from '@/entities/albums';
import { createAlbum } from '@/entities/albums';

export default function useCreateAlbumMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: albumCacheKeys.all(),
    mutationFn: createAlbum,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: albumCacheKeys.all() });
    },
    onError: (error) => {
      console.error('Error creating album!', error);
    }
  });
}
