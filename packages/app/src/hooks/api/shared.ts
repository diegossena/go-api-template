import axios from 'axios'
import { InfiniteData } from '@tanstack/react-query'

export const LIMIT = 100
export const client = axios.create({ baseURL: '/api' })
export function getNextPageParam<T>(lastPage: T[], pages: T[][], lastPageParam: any): any {
  const param = { ...lastPageParam }
  if (pages.length) {
    if (lastPage.length === LIMIT) {
      param.offset = pages.length * lastPage.length
    } else {
      return undefined
    }
  }
  return param
}
export function select<T extends {}>(data: InfiniteData<T[]>, ..._params: any): T[] {
  return data.pages.flat()
}
