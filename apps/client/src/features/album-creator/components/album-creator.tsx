import Header from '@/shared/components/ui/header';
import BaseDataForm from './album-creator/base-data-form';
import PictureUploadForm from './album-creator/picture-upload-form';
import TrackSelectionForm from './album-creator/track-selection-form';
import Controls from './album-creator/controls';
import { AccordionWrapper } from './album-creator/accordion-wrapper';

export default function AlbumCreator() {
  return (
    <>
      <Header type="h1">Create Album:</Header>
      <AccordionWrapper
        className="mt-2"
        sections={[
          {
            id: 'baseData',
            title: 'Base data',
            component: (
              <BaseDataForm sectionId="baseData" nextSectionId="picture" />
            )
          },
          {
            id: 'picture',
            title: 'Picture Upload',
            component: (
              <PictureUploadForm sectionId="picture" nextSectionId="tracks" />
            )
          },
          {
            id: 'tracks',
            title: 'Select Tracks',
            component: <TrackSelectionForm sectionId="tracks" />
          }
        ]}
      />
      <Controls className="mt-4" />
    </>
  );
}
