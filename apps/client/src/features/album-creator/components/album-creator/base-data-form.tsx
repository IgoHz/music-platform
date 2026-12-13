'use client';

import { Button } from '@/shared/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet
} from '@/shared/components/ui/field';
import { Input } from '@/shared/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import useAlbumCreatorStore from '../../model/album-creator-store';
import {
  setAlbumCreatorBaseDataSelector,
  albumCreatorNameSelector,
  albumCreatorArtistSelector,
  albumCreatorReleaseDateSelector
} from '../../model/album-creator-selectors';
import { useAlbumCreatorAccordionSectionsStore } from '../../model/accordion-sections-store';
import {
  setAccordionOpenedSectionIdSelector,
  setAccordionSectionStatusSelector
} from '@/shared/lib/accordion-sections/sections-selectors';
import { AccordionSectionStatus } from '@/shared/lib/accordion-sections/section-status';

const formSchema = z.object({
  name: z.string().min(2, 'Album Name must be at least 2 characters!'),
  artist: z.string().min(2, 'Artist name must be at least 2 characters long!'),
  releaseDate: z
    .string()
    .min(1, 'Release date is required')
    .refine((value) => !isNaN(new Date(value).getTime()), {
      message: 'Please enter a valid date'
    })
});

type FormData = z.output<typeof formSchema>;

interface Props {
  sectionId: string;
  nextSectionId: string;
}

export default function BaseDataForm({ sectionId, nextSectionId }: Props) {
  const albumCreatorName = useAlbumCreatorStore(albumCreatorNameSelector);
  const albumCreatorArtist = useAlbumCreatorStore(albumCreatorArtistSelector);
  const albumCreatorReleaseDate = useAlbumCreatorStore(
    albumCreatorReleaseDateSelector
  );

  const setAlbumCreatorBaseData = useAlbumCreatorStore(
    setAlbumCreatorBaseDataSelector
  );

  const { register, formState, handleSubmit } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    values: {
      name: albumCreatorName,
      artist: albumCreatorArtist,
      releaseDate: albumCreatorReleaseDate
    }
  });
  const { errors } = formState;

  const setOpenedSectionId = useAlbumCreatorAccordionSectionsStore(
    setAccordionOpenedSectionIdSelector
  );
  const setSectionStatus = useAlbumCreatorAccordionSectionsStore(
    setAccordionSectionStatusSelector
  );

  function handleSubmitCallback(formData: FormData) {
    setAlbumCreatorBaseData(formData);

    setOpenedSectionId(nextSectionId);
    setSectionStatus(sectionId, AccordionSectionStatus.VALID);
  }

  return (
    <form onSubmit={handleSubmit(handleSubmitCallback)}>
      <FieldGroup>
        <FieldSet>
          <Field>
            <FieldLabel htmlFor="name">Album Name</FieldLabel>
            <Input {...register('name')} />
            <FieldError>{errors.name?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="artist">Artist</FieldLabel>
            <Input {...register('artist')} />
            <FieldError>{errors.artist?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="releaseDate">Release Date</FieldLabel>
            <Input type="date" {...register('releaseDate')} />
            <FieldError>{errors.releaseDate?.message}</FieldError>
          </Field>
        </FieldSet>
        <Field orientation="horizontal">
          <Button className="text-sm" size="lg" type="submit">
            Continue
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
