// Filter vocabularies used by the Characters page controls. These are UI
// option labels only (dropdown choices) - every value they filter against is
// still fetched live from the Rick and Morty API; nothing about the results
// is hardcoded.
export const STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: 'alive', label: 'Alive' },
  { value: 'dead', label: 'Dead' },
  { value: 'unknown', label: 'Unknown' },
];

export const GENDER_OPTIONS = [
  { value: 'all', label: 'All Genders' },
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
  { value: 'genderless', label: 'Genderless' },
  { value: 'unknown', label: 'Unknown' },
];

// The API does not expose a "list species" endpoint, so the canonical set of
// species used throughout the show/API is offered as filter options.
export const SPECIES_OPTIONS = [
  { value: 'all', label: 'All Species' },
  { value: 'Human', label: 'Human' },
  { value: 'Alien', label: 'Alien' },
  { value: 'Humanoid', label: 'Humanoid' },
  { value: 'Robot', label: 'Robot' },
  { value: 'Animal', label: 'Animal' },
  { value: 'Cronenberg', label: 'Cronenberg' },
  { value: 'Disease', label: 'Disease' },
  { value: 'Mythological Creature', label: 'Mythological Creature' },
  { value: 'Poopybutthole', label: 'Poopybutthole' },
  { value: 'unknown', label: 'Unknown' },
];

export const DEBOUNCE_DELAY_MS = 400;

export const WATCHLIST_STORAGE_KEY = 'nexus-explorer.watchlist.v1';
export const THEME_STORAGE_KEY = 'nexus-explorer.theme.v1';

export const NAV_LINKS = [
  { to: '/', label: 'Dashboard', end: true, icon: 'grid' },
  { to: '/characters', label: 'Characters', icon: 'users' },
  { to: '/episodes', label: 'Episodes', icon: 'film' },
  { to: '/locations', label: 'Locations', icon: 'map' },
  { to: '/watchlist', label: 'Watchlist', icon: 'star' },
  { to: '/compare', label: 'Compare', icon: 'shuffle' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
];
