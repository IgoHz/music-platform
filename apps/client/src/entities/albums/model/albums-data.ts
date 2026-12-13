import { Album } from './album';

export interface AlbumsData {
  albums: Album[];
  pages: number;
  currentPage: number;
}
