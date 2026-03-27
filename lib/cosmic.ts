import { createBucketClient } from '@cosmicjs/sdk'
import { Level } from '@/types'
import { fallbackLevels } from '@/lib/level-data'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getLevels(): Promise<Level[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'levels' })
      .props(['id', 'slug', 'title', 'metadata', 'created_at', 'modified_at'])
      .depth(1)

    const levels = response.objects as Level[]
    if (!levels || levels.length === 0) {
      return fallbackLevels
    }

    return levels
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return fallbackLevels
    }
    return fallbackLevels
  }
}

export async function getLevelBySlug(slug: string): Promise<Level | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'levels', slug })
      .props(['id', 'slug', 'title', 'metadata', 'created_at', 'modified_at'])
      .depth(1)

    const level = response.object as Level
    if (!level || !level.slug) {
      return null
    }

    return level
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      const fallback = fallbackLevels.find((item) => item.slug === slug)
      return fallback || null
    }
    return null
  }
}