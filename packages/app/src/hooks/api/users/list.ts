import { useInfiniteQuery } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { getNextPageParam, client, select } from 'hooks/api/shared'
import { User } from './shared';
export interface ListParams {
  signal?: AbortSignal
  offset?: number
  limit?: number
  q?: string
}
export async function list(request: ListParams = {}) {
  const { signal, ...params } = request
  const { data } = await client.get<User[]>('/users', { params, signal })
  return data
}
export const useList = (request: ListParams = {}) => useInfiniteQuery<User[], AxiosError, User[]>({
  initialPageParam: request,
  queryKey: ['users', request],
  queryFn: context => list({ ...<any>context.pageParam, signal: context.signal }),
  getNextPageParam,
  select
})
