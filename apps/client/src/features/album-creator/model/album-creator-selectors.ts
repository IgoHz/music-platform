import { State } from './album-creator-store';

export const albumCreatorNameSelector = (state: State) => state.name;
export const albumCreatorArtistSelector = (state: State) => state.artist;
export const albumCreatorReleaseDateSelector = (state: State) =>
  state.releaseDate;
export const albumCreatorPictureSelector = (state: State) => state.picture;
export const albumCreatorSelectedTrackIdsSelector = (state: State) =>
  state.selectedTrackIds;

export const setAlbumCreatorBaseDataSelector = (state: State) =>
  state.setBaseData;
export const setAlbumCreatorPictureSelector = (state: State) =>
  state.setPicture;
export const setAlbumCreatorSelectedTrackIdsSelector = (state: State) =>
  state.setSelectedTrackIds;
export const resetAlbumCreatorStoreSelector = (state: State) =>
  state.resetStore;
