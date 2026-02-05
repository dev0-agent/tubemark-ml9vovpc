import { create } from 'zustand';
import { Video, Tag, Settings, VideoSchema, TagSchema, SettingsSchema } from '../types';

const STORAGE_KEYS = {
  VIDEOS: 'tubemark-videos',
  TAGS: 'tubemark-tags',
  SETTINGS: 'tubemark-settings',
};

// Dummy Data
const DUMMY_TAGS: Tag[] = [
  { id: '1', name: 'React', color: '#61dafb' },
  { id: '2', name: 'Music', color: '#ff0000' },
  { id: '3', name: 'Tutorial', color: '#00ff00' },
];

const DUMMY_VIDEOS: Video[] = [
  {
    id: 'dQw4w9WgXcQ',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    title: 'Rick Astley - Never Gonna Give You Up (Official Music Video)',
    thumbnailUrl: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    channelTitle: 'Rick Astley',
    tags: ['2'],
    timestamps: [
      {
        id: 'uuid-1',
        startTime: 0,
        endTime: 10,
        title: 'Intro',
        notes: 'Classic intro',
      },
      {
        id: 'uuid-2',
        startTime: 43,
        title: 'Chorus',
        notes: 'The best part',
      },
    ],
    dateAdded: new Date().toISOString(),
  },
];

const DEFAULT_SETTINGS: Settings = {
  theme: 'system',
  defaultPlaybackRate: 1,
  autoPlay: false,
};

// Storage Service
export const StorageService = {
  getVideos: (): Video[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.VIDEOS);
      if (!data) return [];
      const parsed = JSON.parse(data);
      // Validate schema if needed, skipping for performance but good for safety
      return parsed; 
    } catch (e) {
      console.error('Failed to parse videos from storage', e);
      return [];
    }
  },

  saveVideos: (videos: Video[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(videos));
    } catch (e) {
      if (e instanceof DOMException && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED')) {
        console.error('LocalStorage quota exceeded');
        alert('Storage limit reached. Please remove some videos to add more.');
      } else {
        console.error('Failed to save videos', e);
      }
    }
  },

  getTags: (): Tag[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TAGS);
      if (!data) return [];
      return JSON.parse(data);
    } catch (e) {
      console.error('Failed to parse tags from storage', e);
      return [];
    }
  },

  saveTags: (tags: Tag[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.TAGS, JSON.stringify(tags));
    } catch (e) {
      // Tags are small, unlikely to hit quota alone, but same logic applies
      console.error('Failed to save tags', e);
    }
  },

  getSettings: (): Settings => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!data) return DEFAULT_SETTINGS;
      return JSON.parse(data);
    } catch (e) {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings: (settings: Settings) => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings', e);
    }
  },
  
  // Seed function to initialize data if empty
  seed: () => {
    if (!localStorage.getItem(STORAGE_KEYS.VIDEOS)) {
      localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(DUMMY_VIDEOS));
      localStorage.setItem(STORAGE_KEYS.TAGS, JSON.stringify(DUMMY_TAGS));
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
      return true; // Seeded
    }
    return false; // Already exists
  }
};

interface TubeStoreState {
  videos: Video[];
  tags: Tag[];
  settings: Settings;
  
  // Actions
  addVideo: (video: Video) => void;
  updateVideo: (id: string, updates: Partial<Video>) => void;
  deleteVideo: (id: string) => void;
  
  addTag: (tag: Tag) => void;
  updateTag: (id: string, updates: Partial<Tag>) => void;
  deleteTag: (id: string) => void;
  
  updateSettings: (settings: Partial<Settings>) => void;
  
  // Initialization
  hydrate: () => void;
}

export const useTubeStore = create<TubeStoreState>((set, get) => ({
  videos: [],
  tags: [],
  settings: DEFAULT_SETTINGS,

  addVideo: (video) => {
    const { videos } = get();
    const newVideos = [video, ...videos];
    set({ videos: newVideos });
    StorageService.saveVideos(newVideos);
  },

  updateVideo: (id, updates) => {
    const { videos } = get();
    const newVideos = videos.map((v) => (v.id === id ? { ...v, ...updates } : v));
    set({ videos: newVideos });
    StorageService.saveVideos(newVideos);
  },

  deleteVideo: (id) => {
    const { videos } = get();
    const newVideos = videos.filter((v) => v.id !== id);
    set({ videos: newVideos });
    StorageService.saveVideos(newVideos);
  },

  addTag: (tag) => {
    const { tags } = get();
    const newTags = [...tags, tag];
    set({ tags: newTags });
    StorageService.saveTags(newTags);
  },

  updateTag: (id, updates) => {
    const { tags } = get();
    const newTags = tags.map((t) => (t.id === id ? { ...t, ...updates } : t));
    set({ tags: newTags });
    StorageService.saveTags(newTags);
  },

  deleteTag: (id) => {
    const { tags } = get();
    // Also remove tag from videos
    const newTags = tags.filter((t) => t.id !== id);
    
    set((state) => {
      const newVideos = state.videos.map(v => ({
        ...v,
        tags: v.tags.filter(tId => tId !== id)
      }));
      StorageService.saveVideos(newVideos);
      return { tags: newTags, videos: newVideos };
    });
    StorageService.saveTags(newTags);
  },

  updateSettings: (newSettings) => {
    const { settings } = get();
    const updated = { ...settings, ...newSettings };
    set({ settings: updated });
    StorageService.saveSettings(updated);
  },

  hydrate: () => {
    // Check if seeding is needed
    StorageService.seed();
    
    set({
      videos: StorageService.getVideos(),
      tags: StorageService.getTags(),
      settings: StorageService.getSettings(),
    });
  },
}));
