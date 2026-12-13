'use client';

import { Button } from '@/shared/components/ui/button';
import Icon from '@/shared/components/ui/icon';
import Link from 'next/link';
import { FieldGroup, FieldLabel, FieldSet } from '@/shared/components/ui/field';
import type { Track } from '@/entities/track';
import { getTracks } from '@/entities/track';
import React, { useEffect, useState } from 'react';
import { useAlbumCreatorAccordionSectionsStore } from '../../model/accordion-sections-store';
import {
  setAccordionOpenedSectionIdSelector,
  setAccordionSectionStatusSelector
} from '@/shared/lib/accordion-sections/sections-selectors';
import { AccordionSectionStatus } from '@/shared/lib/accordion-sections/section-status';
import useAlbumCreatorStore from '../../model/album-creator-store';
import {
  setAlbumCreatorSelectedTrackIdsSelector,
  albumCreatorSelectedTrackIdsSelector
} from '../../model/album-creator-selectors';

interface Props {
  sectionId: string;
}

export default function TrackSelectionForm({ sectionId }: Props) {
  const selectedTrackIds = useAlbumCreatorStore(
    albumCreatorSelectedTrackIdsSelector
  );

  const setAlbumCreatorSelectedTrackIds = useAlbumCreatorStore(
    setAlbumCreatorSelectedTrackIdsSelector
  );

  const setOpenedSectionId = useAlbumCreatorAccordionSectionsStore(
    setAccordionOpenedSectionIdSelector
  );
  const setSectionStatus = useAlbumCreatorAccordionSectionsStore(
    setAccordionSectionStatusSelector
  );

  function handleSubmit() {
    setOpenedSectionId(sectionId);
    setSectionStatus(sectionId, AccordionSectionStatus.VALID);
  }

  const [availableTracks, setAvailableTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getTracks()
      .then((data) => {
        setAvailableTracks(data.tracks ?? []);
        setIsLoading(false);
      })
      .catch((e) => {
        console.error(e);
        setIsLoading(false);
      });
  }, []);

  function toggleTrack(trackId: string) {
    if (selectedTrackIds.includes(trackId)) {
      setAlbumCreatorSelectedTrackIds(
        selectedTrackIds.filter((id) => id !== trackId)
      );
    } else {
      setAlbumCreatorSelectedTrackIds([...selectedTrackIds, trackId]);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <FieldSet>
          <FieldGroup>
            <FieldLabel>Select tracks to attach to this album</FieldLabel>
            {selectedTrackIds.length > 0 ? (
              <>
                <p className="text-sm mb-2">Selected tracks:</p>
                <ul className="space-y-1">
                  {selectedTrackIds.map((trackId) => (
                    <li
                      key={trackId}
                      className="flex justify-between items-center p-2 border rounded bg-zinc-50 dark:bg-zinc-900"
                    >
                      <Link href={`/tracks/details/${trackId}`}>
                        Track {trackId}
                      </Link>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => toggleTrack(trackId)}
                      >
                        <Icon iconName="trash" className="size-4" />
                      </Button>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="text-sm text-zinc-500">
                No tracks selected. Pick existing tracks from the list below.
              </p>
            )}
            {isLoading ? (
              <div className="mt-2">Loading tracks...</div>
            ) : (
              <>
                <p className="text-xs text-zinc-500 mb-1">
                  Available tracks (click to select):
                </p>
                <ul className="space-y-1">
                  {availableTracks.map((track) => (
                    <li
                      key={track._id}
                      className={`flex justify-between items-center p-2 border rounded cursor-pointer ${
                        selectedTrackIds.includes(track._id)
                          ? 'bg-zinc-50 dark:bg-zinc-900'
                          : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'
                      }`}
                      onClick={() => toggleTrack(track._id)}
                    >
                      <span>{track.name}</span>
                      {selectedTrackIds.includes(track._id) && (
                        <span className="text-xs font-bold text-zinc-500">
                          selected
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </FieldGroup>
        </FieldSet>
      </FieldGroup>
    </form>
  );
}
