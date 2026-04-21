import { dehydrate } from '@tanstack/react-query';
import { fetchUsers } from './query-client';
import { getQueryClient } from './get-query-client';
import { ReactQueryProvider } from './react-query-provider';
import { DashboardContent } from './dashboard-content';

// Server Component - Prefetch data on server
async function getInitialData() {
  const queryClient = getQueryClient();
  try {
    // Prefetch users query on the server
    await queryClient.prefetchQuery({
      queryKey: ['users'],
      queryFn: fetchUsers,
    });
  } catch (error) {
    console.error('Failed to prefetch users:', error);
  }

  return dehydrate(queryClient);
}

export default async function Page() {
  const dehydratedState = await getInitialData();

  return (
    <ReactQueryProvider dehydratedState={dehydratedState}>
      <DashboardContent />
    </ReactQueryProvider>
  );
}
