import { QueryClient, useQuery } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

async function get<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Erro ao buscar ${url}: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
export function useGet<T>(url: string) {
  return useQuery({
    queryKey: ["GET", url],
    queryFn: () => get<T>(url),
    enabled: Boolean(url),
  });
}
