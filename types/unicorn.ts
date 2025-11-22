export interface UnicornFeatures {
  bodyColor: string
  maneColor: string
  tailColor: string
  hornColor: string
  accessory: string | null
  hairStyle: string
  size: number
  position?: {
    x: number
    y: number
    z: number
  }
  velocity?: {
    x: number
    y: number
    z: number
  }
}

export interface Unicorn {
  id: string
  user_id: string
  features: UnicornFeatures
  created_at: string
}

export interface User {
  id: string
  email: string
  unicorn_count: number
  created_at: string
}

