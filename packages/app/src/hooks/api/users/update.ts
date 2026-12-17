import { AxiosError } from 'axios'
import { InfiniteData, useMutation } from '@tanstack/react-query'
import queryClient  from 'lib/queryClient'
import { CreateParams, ListResponse } from '.'
import { client } from 'hooks/api/shared'
import { GetResponse } from '../session'
export type UpdateRequest = Pick<GetResponse, 'uid'> & Partial<CreateParams>
export async function update(request: UpdateRequest) {
  const { uid, ...body } = request
  await client.patch<void>(`/users/${uid}`, body)
  queryClient.setQueryData<GetResponse>(['users'], data => ({ ...data, body }))
  queryClient.invalidateQueries({
    predicate(query) {
      const { queryKey } = query
      const data = query.state.data as any
      return (
        (queryKey[0] === 'session' && data.uid === uid)
        || (queryKey[0] === 'users' && queryKey[1] === uid)
        || (queryKey[0] === 'users' && typeof queryKey[1] === 'object')
      )
    }
  })
}

export const useUpdate = () => useMutation<void, AxiosError, UpdateRequest>({ mutationFn: update })
