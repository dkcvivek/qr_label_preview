const API_URL = "https://your-api.com/items";

export async function getItems() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch items");
    }

    return response.json();
}