import { z } from 'zod';

export const TimestampSchema = z.object({
  id: z.string().uuid(),
  startTime: z.number().min(0),
  endTime: z.number().min(0).optional(),
  title: z.string().min(1),
  notes: z.string().optional(),
});

export type Timestamp = z.infer<typeof TimestampSchema>;

export const TagSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Invalid color format"),
});

export type Tag = z.infer<typeof TagSchema>;

export const VideoSchema = z.object({
  id: z.string(), // YouTube video ID
  url: z.string().url(),
  title: z.string().min(1),
  thumbnailUrl: z.string().url(),
  channelTitle: z.string().optional(),
  tags: z.array(z.string()), // Array of Tag IDs
  timestamps: z.array(TimestampSchema),
  dateAdded: z.string().datetime(),
});

export type Video = z.infer<typeof VideoSchema>;

export const SettingsSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']).default('system'),
  defaultPlaybackRate: z.number().min(0.25).max(2).default(1),
  autoPlay: z.boolean().default(false),
});

export type Settings = z.infer<typeof SettingsSchema>;
