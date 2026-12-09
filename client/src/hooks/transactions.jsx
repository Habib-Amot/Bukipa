import { useState, useEffect } from "react";
import getTransactions from "@/apis/transactions";

export default function useTransactions(){
    let [ error, setError ] = useState(false)
    let [ isLoading, setIsLoading ] = useState(true)
    let [ transactions, setTransactions ] = useState([null])

    useEffect(() => {
        // Fetch transactions from the API
        const fetchTransactions = async () => {
            try {
                const response = await getTransactions();
                setIsLoading(false);
                setTransactions(response.data);
            } catch {
                setError(true)
            }
        };

        fetchTransactions();
    }, []);

    return { transactions, error, isLoading }
}