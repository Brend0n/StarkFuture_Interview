
import { describe, it, expect, vi } from 'vitest';
import { fetchWithConcurrency } from './fetchWithConcurrency';

describe('fetchWithConcurrency', () => {

    it('should fetch all URLs whit a max concurrency limit', async () => {
        const urls = ['url1', 'url2', 'url3', 'url4', 'url5'];
        const maxConcurrency = 2;

        // Track concurrent requests and the max concurrent requests seen
        let activeRequests = 0;
        let maxConcurrentSeen = 0;

        const mockFetch = vi.fn(async (url: string) => {
            activeRequests++;
            maxConcurrentSeen = Math.max(maxConcurrentSeen, activeRequests);

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 50));

            activeRequests--;
            return new Response(JSON.stringify({ url }), { status: 200 });
        });

        global.fetch = mockFetch;

        const results = await fetchWithConcurrency(urls, maxConcurrency);

        // Verify all URLs were fetched
        expect(results).toHaveLength(urls.length);
        expect(mockFetch).toHaveBeenCalledTimes(urls.length);

        // Verify concurrency limit was respected
        expect(maxConcurrentSeen).toBe(maxConcurrency);

        // Verify all results are Response objects
        results.forEach((result, index) => {
            expect(result).toBeInstanceOf(Response);
            expect(mockFetch).toHaveBeenNthCalledWith(index + 1, urls[index]);
        });
    });
});