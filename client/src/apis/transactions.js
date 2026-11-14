import axios from "axios"

export default async function getTransactions() {
    let data = await axios.get("http://localhost:4455/transactions")

    return data;
}