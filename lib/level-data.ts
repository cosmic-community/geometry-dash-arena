import { Level } from '@/types'

export const fallbackLevels: Level[] = [
  {
    id: 'fallback-1',
    slug: 'neon-run',
    title: 'Neon Run',
    type: 'levels',
    created_at: new Date().toISOString(),
    modified_at: new Date().toISOString(),
    metadata: {
      description: 'A fast-paced starter level with neon vibes.',
      difficulty: 'Easy',
      speed: 5,
      gravity: 0.55,
      jump_strength: 10,
      obstacle_spacing: 300
    }
  },
  {
    id: 'fallback-2',
    slug: 'pulse-crash',
    title: 'Pulse Crash',
    type: 'levels',
    created_at: new Date().toISOString(),
    modified_at: new Date().toISOString(),
    metadata: {
      description: 'Tighter gaps and higher tempo.',
      difficulty: 'Normal',
      speed: 6,
      gravity: 0.6,
      jump_strength: 11,
      obstacle_spacing: 260
    }
  },
  {
    id: 'fallback-3',
    slug: 'void-surge',
    title: 'Void Surge',
    type: 'levels',
    created_at: new Date().toISOString(),
    modified_at: new Date().toISOString(),
    metadata: {
      description: 'Only the sharpest jumps survive.',
      difficulty: 'Hard',
      speed: 7,
      gravity: 0.65,
      jump_strength: 12,
      obstacle_spacing: 240
    }
  }
]