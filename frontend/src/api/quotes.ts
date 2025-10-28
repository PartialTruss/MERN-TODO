import axios from "axios";

const API_URL = "https://dummyjson.com/quotes";

export interface QuotesResponse {
    quotes: Array<{ id: number; quote: string; author: string }>;
}

export interface FetchQuotesResult {
    quotes: QuotesResponse["quotes"];
    totalPages: number;
}

const fetchData = async (page: number = 1, limit: number = 30): Promise<FetchQuotesResult> => {
    try {
        const response = await axios.get<QuotesResponse>(`${API_URL}?page=${page}&limit=${limit}`, {
            headers: {
                "Content-Type": "application/json",
            },
        });
        const totalPages = Math.ceil(limit);

        return {
            quotes: response.data.quotes,
            totalPages: totalPages,
        };
    } catch (error) {
        console.error("Error fetching data", error);
        throw error;
    }
};

export default fetchData;
