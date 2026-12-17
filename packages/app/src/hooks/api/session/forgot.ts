import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { client } from 'hooks/api/shared'
export interface ForgotParams {
  username: string
}
export async function forgot(request: ForgotParams) {
  const { data } = await client.post<void>('/session/forgot', request)
  return data
}
export const useForgot = () => useMutation<void, AxiosError, ForgotParams>({ mutationFn: forgot })
