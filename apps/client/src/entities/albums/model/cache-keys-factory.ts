export const albumCacheKeys = {
  all: () => ['albums'] as const,

  detail: (id: string) => [...albumCacheKeys.all(), id] as const
};

export const albumCacheTags = {
  all: () => 'albums' as const,

  detail: (id: string) => `${albumCacheTags.all()}:${id}` as const
};
