const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export const apiFetch = async (path: string) => {
    console.log("Fetching data from API... " + BASE_URL);
    const response = await fetch(`${BASE_URL}/${path}`);
    console.log("Response received:", response);

    if (!response.ok) {
        throw new Error("Network response was not ok");
    }

    return response.json();
    
};