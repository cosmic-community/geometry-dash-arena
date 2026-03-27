export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, unknown>
  type: string
  created_at: string
  modified_at: string
}

export type LevelDifficulty = 'Easy' | 'Normal' | 'Hard' | 'Extreme' | string

export interface Level extends CosmicObject {
  type: 'levels'
  metadata: {
    description?: string
    difficulty?: LevelDifficulty | { key?: string; value?: string }
    speed?: number
    gravity?: number
    jump_strength?: number
    obstacle_spacing?: number
    theme_color?: string
    thumbnail?: {
      url: string
      imgix_url: string
    }
    background_image?: {
      url: string
      imgix_url: string
    }
  }
}