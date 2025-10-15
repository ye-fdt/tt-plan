export type QueryFilter = {
  combinator?: 'and' | 'or'
  limit?: number
  page?: number
  link: string
  expand?: string
  filters?: {
    field: string
    operator: 'eq' | 'neq' | 'gte' | 'lte' | 'like' | 'gt' | 'lt' | 'in'
    value: string | string[] | number | null | undefined
  }[]
  sortbyFilter?: {
    field: string
    type: 'desc' | 'asc'
  }[]
  searchQuery?: {
    field: string
    value: string | number | undefined
  }[]
}

export const queryBuilderFunction = (filterQuery: QueryFilter): string => {
  let query = filterQuery.link

  if (filterQuery) {
    if (filterQuery.page) {
      query += `${query.includes('?') ? '&' : '?'}page=${filterQuery.page}`
    }

    if (filterQuery.limit || filterQuery.limit === 0) {
      query += `${query.includes('?') ? '&' : '?'}limit=${filterQuery.limit}`
    }

    filterQuery?.filters?.map((filter) => {
      if (filter.field && filter.value && filter.operator) {
        query += `${query.includes('?') ? '&' : '?'}filter[${filter.field}][${
          filter.operator
        }]=${filter.value}`
      }
      return null
    })

    filterQuery?.searchQuery?.map((querySearch) => {
      if (querySearch.field && querySearch.value) {
        query += `${query.includes('?') ? '&' : '?'}${querySearch.field}=${
          querySearch.value
        }`
      }
      return null
    })

    filterQuery?.sortbyFilter?.map((filter) => {
      if (filter.field && filter.type) {
        query += `${query.includes('?') ? '&' : '?'}sortby[${filter.field}]=${
          filter.type
        }`
      }
      return null
    })

    if (filterQuery.expand) {
      query += `${query.includes('?') ? '&' : '?'}expand=${filterQuery.expand}`
    }

    if (filterQuery.combinator === 'or') {
      query += query.includes('filter')
        ? `${query.includes('?') ? '&' : '?'}op=or`
        : ''
    }
  }
  return query
}
