import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import queryClient from 'lib/queryClient'
import { client } from 'hooks/api/shared'
import { User } from './shared';
export interface CreateParams {
  name: string
}
export async function create(params: CreateParams) {
  const { data } = await client.post<User>('/users', params)
  queryClient.invalidateQueries({ queryKey: ['users'] })
  return data
}
export const useCreate = () => useMutation<User, AxiosError, CreateParams>({ mutationFn: create })
