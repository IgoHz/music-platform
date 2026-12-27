import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface State {
  name: string;
  artist: string;
  releaseDate: string;
  picture: File | null;

  selectedTrackIds: string[];

  setBaseData: (baseData: {
    name: string;
    artist: string;
    releaseDate: string;
  }) => void;
  setPicture: (picture: File) => void;
  setSelectedTracks: (trackIds: string[]) => void;
  resetStore: () => void;
}

const useAlbumCreatorStore = create<State>()(
  devtools(
    persist(
      (set, get, store) => ({
        name: '',
        artist: '',
        releaseDate: '',
        picture: null,
        selectedTrackIds: [],

        setBaseData: (baseData) => {
          set(
            {
              ...baseData
            },
            undefined,
            'album-creator/set-base-data'
          );
        },
        setPicture: (picture: File) => {
          set(
            {
              picture
            },
            undefined,
            'album-creator/set-picture'
          );
        },
        setSelectedTracks: (trackIds: string[]) => {
          set(
            {
              selectedTrackIds: trackIds
            },
            undefined,
            'album-creator/set-selected-tracks'
          );
        },
        resetStore: () => {
          set(store.getInitialState());
        }
      }),
      {
        name: 'album-creator',
        partialize: (state) => ({
          name: state.name,
          artist: state.artist,
          releaseDate: state.releaseDate,
          selectedTrackIds: state.selectedTrackIds
        })
      }
    )
  )
);

export default useAlbumCreatorStore;
