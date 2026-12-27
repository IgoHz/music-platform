'use server';

import apiFetch from '@/shared/api/api-wrapper';
import type { Album } from '../model/album';
import type { AlbumsData } from '../model/albums-data';
import { albumCacheTags } from '../model/cache-keys-factory';
import { revalidateTag } from 'next/cache';

interface GetAlbumsParams {
  query?: string;
  offset?: string;
}

export async function getAlbums(params?: GetAlbumsParams) {
  try {
    const query = new URLSearchParams();
    if (params?.query) {
      query.append('query', params.query);
    }
    if (params?.offset) {
      query.append('offset', params.offset);
    }
    const response = await apiFetch<AlbumsData>(`/albums?${query.toString()}`, {
      next: {
        tags: [albumCacheTags.all()]
      }
    });
    return response;
  } catch (e) {
    console.error(e);
    throw e;
  }
}

export async function getAlbumById(id: string) {
  try {
    const response = await apiFetch<Album>(`/albums/${id}`, {
      next: {
        tags: [albumCacheTags.detail(id)]
      }
    });
    return response;
  } catch (e) {
    console.error(e);
    throw e;
  }
}

export async function createAlbum(formData: FormData) {
  try {
    const response = await apiFetch<Album>('/albums', {
      method: 'POST',
      body: formData
    });
    revalidateTag(albumCacheTags.all(), 'max');
    return response;
  } catch (e) {
    console.error(e);
    throw e;
  }
}

export async function deleteAlbumById(id: string) {
  try {
    const response = await apiFetch<Album>(`/albums/${id}`, {
      method: 'DELETE'
    });
    revalidateTag(albumCacheTags.all(), 'max');
    revalidateTag(albumCacheTags.detail(id), 'max');
    return response;
  } catch (e) {
    console.error(e);
    throw e;
  }
}
