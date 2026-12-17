import queryClient  from 'lib/queryClient'
import { client } from 'hooks/api/shared'
export async function del() {
  await client.delete('/session')
  queryClient.setQueryData(['session'], null)
}
