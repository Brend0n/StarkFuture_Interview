// Given an array of URLs and a MAX_CONCURRENCY integer, implement a 
// function that will asynchronously fetch each URL, not requesting 
// more than MAX_CONCURRENCY URLs at the same time. The URLs should be 
// fetched as soon as possible. The function should return an array of
// responses for each URL. 

// How would you write a test for such a function?

const MAX_CONCURRENCY = 10;

export const fetchWithConcurrency = async (urls: string[], maxConcurrency = MAX_CONCURRENCY) => {
    const urlsToFetch = [...urls];
    const results: Array<Response | Error> = new Array(urls.length);
    let inProgressCount: number = 0;

    const fetchUrl = async (url: string): Promise<void> => {
        inProgressCount++;
        try {
            const response = await fetch(url);
            results[url] = response; // store the response in a results object with the url as the key 
            inProgressCount--;
        } catch (error) {
            results[url] = error;    // store the error in results to maintain order
            inProgressCount--;
        }
    };

    const getNextUrl = () => {
        if (urlsToFetch.length === 0) return;
        return urlsToFetch.shift();
    };

    while (inProgressCount < maxConcurrency && urlsToFetch.length > 0) {
        const url = getNextUrl();
        if (url) {
            await fetchUrl(url);
        } else {
            break;
        }
    }
    return results;
}