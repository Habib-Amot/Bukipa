import { useState, useEffect } from "react";
import getTransactions from "@/apis/transactions";

export default function useTransactions(){
    let [ transactions, setTransactions ] = useState([null])
    let [ isLoading, setIsLoading ] = useState(true)

    useEffect(() => {
        // Fetch transactions from the API
        const fetchTransactions = async () => {
            try {
                const response = await getTransactions();
                setIsLoading(false);
                setTransactions(response.data);
            } catch (error) {
                console.error("Error fetching transactions:", error);
            }
        };

        fetchTransactions();
    }, []);

    return { transactions, isLoading }
}