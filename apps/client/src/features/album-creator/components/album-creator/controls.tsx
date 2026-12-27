'use client';

import { Button } from '@/shared/components/ui/button';
import { useRouter } from 'next/navigation';
import useCreateAlbumMutation from '../../hooks/useCreateAlbumMutation';
import {
  accordionSectionStatusesSelector,
  resetAccordionSectionsStoreSelector
} from '@/shared/lib/accordion-sections/sections-selectors';
import { AccordionSectionStatus } from '@/shared/lib/accordion-sections/section-status';
import { useAlbumCreatorAccordionSectionsStore } from '../../model/accordion-sections-store';
import useAlbumCreatorStore from '../../model/album-creator-store';
import {
  resetAlbumCreatorStoreSelector,
  albumCreatorNameSelector,
  albumCreatorArtistSelector,
  albumCreatorReleaseDateSelector,
  albumCreatorPictureSelector,
  albumCreatorSelectedTracksSelector
} from '../../model/album-creator-selectors';

interface Props {
  className?: string;
}

export default function Controls({ className }: Props) {
  const router = useRouter();

  const sectionStatuses = useAlbumCreatorAccordionSectionsStore(
    accordionSectionStatusesSelector
  );

  const resetAccordionSectionsStore = useAlbumCreatorAccordionSectionsStore(
    resetAccordionSectionsStoreSelector
  );

  const albumCreatorName = useAlbumCreatorStore(albumCreatorNameSelector);
  const albumCreatorArtist = useAlbumCreatorStore(albumCreatorArtistSelector);
  const albumCreatorReleaseDate = useAlbumCreatorStore(
    albumCreatorReleaseDateSelector
  );
  const albumCreatorPicture = useAlbumCreatorStore(albumCreatorPictureSelector);
  const selectedTrackIds = useAlbumCreatorStore(
    albumCreatorSelectedTracksSelector
  );

  const resetAlbumCreatorStore = useAlbumCreatorStore(
    resetAlbumCreatorStoreSelector
  );

  const createAlbumMutation = useCreateAlbumMutation();

  const areSectionsValid = Object.keys(sectionStatuses).every(
    (sectionKey) => sectionStatuses[sectionKey] === AccordionSectionStatus.VALID
  );

  async function handleCreateAlbumClick() {
    const formData = new FormData();
    formData.append('name', albumCreatorName);
    formData.append('artist', albumCreatorArtist);
    formData.append('releaseDate', albumCreatorReleaseDate);
    if (albumCreatorPicture) {
      formData.append('picture', albumCreatorPicture);
    }
    selectedTrackIds.forEach((trackId) => {
      formData.append('trackIds', trackId);
    });

    await createAlbumMutation.mutateAsync(formData);

    router.push('/albums');

    resetAccordionSectionsStore();
    resetAlbumCreatorStore();
  }

  return (
    <div className={`flex justify-center ${className}`}>
      <Button
        className="text-sm"
        size="lg"
        disabled={!areSectionsValid}
        onClick={handleCreateAlbumClick}
      >
        Create
      </Button>
    </div>
  );
}
