'use client';

import { Button } from '@/shared/components/ui/button';
import { useRouter } from 'next/navigation';
import useCreateAlbumMutation from '../../hooks/useCreateAlbumMutation';
import { useAlbumCreatorAccordionSectionsStore } from '../../model/accordion-sections-store';
import {
  accordionSectionStatusesSelector,
  resetAccordionSectionsStoreSelector
} from '@/shared/lib/accordion-sections/sections-selectors';
import { AccordionSectionStatus } from '@/shared/lib/accordion-sections/section-status';
import useAlbumCreatorStore from '../../model/album-creator-store';
import {
  resetAlbumCreatorStoreSelector,
  albumCreatorNameSelector,
  albumCreatorArtistSelector,
  albumCreatorReleaseDateSelector,
  albumCreatorPictureSelector,
  albumCreatorSelectedTrackIdsSelector
} from '../../model/album-creator-selectors';

interface Props {
  className?: string;
}

export default function Controls({ className }: Props) {
  const router = useRouter();

  const accordionSections = useAlbumCreatorAccordionSectionsStore(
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
  const albumCreatorSelectedTrackIds = useAlbumCreatorStore(
    albumCreatorSelectedTrackIdsSelector
  );

  const resetAlbumCreatorStore = useAlbumCreatorStore(
    resetAlbumCreatorStoreSelector
  );

  const createAlbumMutation = useCreateAlbumMutation();

  const areSectionsValid = Object.keys(accordionSections).every(
    (sectionKey) =>
      accordionSections[sectionKey] === AccordionSectionStatus.VALID
  );

  async function handleCreateAlbumClick() {
    const formData = new FormData();
    formData.append('name', albumCreatorName);
    formData.append('artist', albumCreatorArtist);
    formData.append('releaseDate', albumCreatorReleaseDate);
    if (albumCreatorPicture) {
      formData.append('picture', albumCreatorPicture);
    }
    albumCreatorSelectedTrackIds.forEach((trackId) => {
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
