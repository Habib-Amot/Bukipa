import axios from "axios"

export default async function getTransactions() {
    let data = await axios.get("http://localhost:3000/transactions")

    return data;
}