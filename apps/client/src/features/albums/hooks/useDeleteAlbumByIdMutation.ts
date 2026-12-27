import { useMutation, useQueryClient } from '@tanstack/react-query';
import { albumCacheKeys } from '@/entities/album';
import { deleteAlbumById } from '@/entities/album';

export default function useDeleteAlbumByIdMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: albumCacheKeys.all(),
    mutationFn: deleteAlbumById,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: albumCacheKeys.all() });
    },
    onError: (error) => {
      console.error('Error deleting album!', error);
    }
  });
}
