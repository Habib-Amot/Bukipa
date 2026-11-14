import { useEffect, useState } from "react"
import { 
    LucideWallet, LucideWalletCards, LucideWallet2, LucideDatabase, LucideChevronRight  
} from "lucide-react"

import getTransactions from "@/apis/transactions"
import MetricCard from "@components/ui/Cards/MetricCard"
import ContentNavBar from "@components/ui/Bar/NavBar/ContentNavBar"
import TransactionItem from "@components/ui/Transaction/TransactionItem"

const HomePage = () => {
    let [ transactions, setTransactions ] = useState([null])
    let [ isLoading, setIsLoading ] = useState(true)

    let metricValues = [
        { metricIcon: <LucideWallet />, metricTitle: "Total Balance", metricValue: "$10,000", active: true},
        { metricIcon: <LucideWalletCards />, metricTitle: "Total Transactions", metricValue: "150", active: false},
        { metricIcon: <LucideWallet2 />, metricTitle: "Active Accounts", metricValue: "25", active: false},
        { metricIcon: <LucideDatabase />, metricTitle: "Data Storage", metricValue: "500 MB", active: false}
    ]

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

  return (
    <div className="flex flex-col gap-10 w-full h-full min-h-full">
      <ContentNavBar barName="Dashboard" />

      <div className="overview flex items-center gap-10">
        {metricValues.map((item, index) => (
            <MetricCard key={index} metricIcon={item.metricIcon} metricTitle={item.metricTitle} metricValue={item.metricValue} active={item.active}/>
        ))}
      </div>

      {/* showing all the recent transactions */}
      <div className="recent-transactions w-full h-auto flex flex-col gap-4">
        <div className="flex w-full items-center justify-between">
            <h2 className="text-xl font-bold mb-4 text-gray-600">
                Recent Transactions
            </h2>
            <p className="flex items-center text-lg text-gray-500 cursor-pointer hover:text-primaryColor gap-2">
                view all
                <LucideChevronRight className="w-4 h-4 inline-block"/>
            </p>
        </div>
        {/* Transaction items would go here */}
        <div className="w-full h-auto grid grid-cols-[repeat(7,1fr)] gap-4 py-2 px-4 border-b border-gray-200 text-gray-700">
            <p className="font-bold">Date</p>
            <p className="font-bold">Amount</p>
            <p className="font-bold">Description</p>
            <p className="font-bold">Type</p>
            <p className="font-bold">Send To</p>
            <p className="font-bold">Receive From</p>
            <p className="font-bold">Transaction ID</p>
        </div>
        { isLoading ? (
            <p className="text-gray-500">Loading transactions...</p>
        ) : (
            transactions.map((tx, index) => (
                <TransactionItem key={index} {...tx} />
            ))
        )}

      </div>
    </div>
  )
}

export default HomePage
