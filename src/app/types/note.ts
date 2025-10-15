/**
 * Export note type
 */
export type Note = {
  id?: number
  title?: string
  body?: string
  createdAt?: Date
  author?: {
    id: number
    firstName?: string
    lastName?: string
    userName: string
    enabled: boolean
    email: string
    roles: string[]
  }
  shared?: boolean
}

/**
 * Export pagination type
 */
export type Pagination = {
  limit: number
  start: number
}

/**
 * Export paginationType type
 */
export type PaginationType = {
  pagination: Pagination
  type: string
}
