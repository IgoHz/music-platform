import { useMutation, useQueryClient } from '@tanstack/react-query';
import { albumCacheKeys } from '@/entities/album';
import { createAlbum } from '@/entities/album';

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
