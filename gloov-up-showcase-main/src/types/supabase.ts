export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            hero_slides: {
                Row: {
                    id: string
                    title: string | null
                    description: string | null
                    image_url: string
                    is_active: boolean
                    order_index: number
                    created_at: string
                }
                Insert: {
                    id?: string
                    title?: string | null
                    description?: string | null
                    image_url: string
                    is_active?: boolean
                    order_index?: number
                    created_at?: string
                }
                Update: {
                    id?: string
                    title?: string | null
                    description?: string | null
                    image_url?: string
                    is_active?: boolean
                    order_index?: number
                    created_at?: string
                }
            }
            portfolio: {
                Row: {
                    id: string
                    category: string
                    title: string
                    description: string | null
                    project_url: string | null
                    status: 'active' | 'inactive'
                    image_url: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    category: string
                    title: string
                    description?: string | null
                    project_url?: string | null
                    status?: 'active' | 'inactive'
                    image_url?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    category?: string
                    title?: string
                    description?: string | null
                    project_url?: string | null
                    status?: 'active' | 'inactive'
                    image_url?: string | null
                    created_at?: string
                }
            }
            shorts: {
                Row: {
                    id: string
                    title: string
                    video_url: string
                    thumbnail_url: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    video_url: string
                    thumbnail_url?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    video_url?: string
                    thumbnail_url?: string | null
                    created_at?: string
                }
            }
            blogs: {
                Row: {
                    id: string
                    title: string
                    description: string | null
                    content: string | null
                    slug: string
                    image_url: string | null
                    thumbnail_url: string | null
                    publish_date: string
                    created_at: string
                    category: string | null
                    read_time: string | null
                    author: string | null
                }
                Insert: {
                    id?: string
                    title: string
                    description?: string | null
                    content?: string | null
                    slug: string
                    image_url?: string | null
                    thumbnail_url?: string | null
                    publish_date?: string
                    created_at?: string
                    category?: string | null
                    read_time?: string | null
                    author?: string | null
                }
                Update: {
                    id?: string
                    title?: string
                    description?: string | null
                    content?: string | null
                    slug?: string
                    image_url?: string | null
                    thumbnail_url?: string | null
                    publish_date?: string
                    created_at?: string
                    category?: string | null
                    read_time?: string | null
                    author?: string | null
                }
            }
            about: {
                Row: {
                    id: string
                    content: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    content: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    content?: string
                    created_at?: string
                }
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
    }
}
