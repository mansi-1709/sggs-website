import { useQuery } from '@tanstack/react-query'
import { fetchSiteChrome, siteChrome } from '../data/siteContent'

export const useSiteChromeQuery = () =>
  useQuery({
    queryKey: ['site-chrome'],
    queryFn: fetchSiteChrome,
    initialData: siteChrome,
    staleTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
  })