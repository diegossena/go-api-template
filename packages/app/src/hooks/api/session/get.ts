import { useQuery } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import queryClient  from 'lib/queryClient'
import { client } from 'hooks/api/shared'
import { User } from 'hooks/api/users';
export interface GetRequestQuery {
  enabled?: boolean
}
export async function get() {
  const { data } = await client.get<User>('/session')
  queryClient.setQueryData<User>(['users', data.uid], data)
  return data
}
export const useGet = (request: GetRequestQuery = {}) => useQuery<User, AxiosError>({
  queryKey: ['session'],
  queryFn: get,
  refetchOnWindowFocus: true,
  enabled: request.enabled
})
