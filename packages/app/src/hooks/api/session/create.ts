import { AxiosError } from 'axios'
import { useMutation } from '@tanstack/react-query'
import { client } from 'hooks/api/shared'
import queryClient  from 'lib/queryClient'
import { User } from '../users'
export interface CreateParams {
  username: string
  password: string
}
export async function create(params: CreateParams) {
  const { data } = await client.post<User>('/session', params)
  queryClient.setQueryData<User>(['session'], data)
  return data
}

export const useCreate = () => useMutation<User, AxiosError, CreateParams>({ mutationFn: create })
