'use client';

import { useQuery } from '@tanstack/react-query';
import { Field, FieldGroup, FieldSet } from '@/shared/components/ui/field';
import { getTracks, trackCacheKeys } from '@/entities/track';
import type { Track } from '@/entities/track';
import useAlbumCreatorStore from '../../model/album-creator-store';
import {
  setAlbumCreatorSelectedTracksSelector,
  albumCreatorSelectedTracksSelector
} from '../../model/album-creator-selectors';

export default function TrackSelectorForm() {
  const selectedTrackIds = useAlbumCreatorStore(
    albumCreatorSelectedTracksSelector
  );
  const setSelectedTracks = useAlbumCreatorStore(
    setAlbumCreatorSelectedTracksSelector
  );

  const { data: tracksData, isLoading } = useQuery({
    queryKey: trackCacheKeys.all(),
    queryFn: () => getTracks()
  });

  if (isLoading || !tracksData) {
    return <div>Loading tracks...</div>;
  }

  const { tracks } = tracksData;

  function handleToggleTrack(trackId: string) {
    const next = selectedTrackIds.includes(trackId)
      ? selectedTrackIds.filter((id) => id !== trackId)
      : [...selectedTrackIds, trackId];
    setSelectedTracks(next);
  }

  return (
    <form>
      <FieldGroup>
        <FieldSet>
          {tracks.map((track: Track) => (
            <Field key={track._id}>
              <input
                type="checkbox"
                value={track._id}
                checked={selectedTrackIds.includes(track._id)}
                onChange={() => handleToggleTrack(track._id)}
              />
              <label className="ml-2 text-base">
                {track.name} — {track.artist}
              </label>
            </Field>
          ))}
        </FieldSet>
      </FieldGroup>
    </form>
  );
}
