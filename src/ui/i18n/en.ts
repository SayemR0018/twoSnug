export type Catalog<T> = {
  [K in keyof T]: T[K] extends string ? string : Catalog<T[K]>;
};

export const en = {
  tabs: {
    home: 'Home',
    chat: 'Chat',
    memories: 'Memories',
    us: 'Us',
  },
  empty: {
    title: 'Nothing here yet',
    body: 'This space is empty for now.',
  },
  states: {
    loading: 'Loading',
    error: 'Something went wrong',
    offline: 'You are offline',
  },
  notFound: {
    title: 'This screen is not here',
    body: 'Go back and try again.',
    action: 'Go back',
  },
} as const;
