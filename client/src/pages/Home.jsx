import { 
    LucideWallet, LucideWalletCards, LucideWallet2, LucideDatabase, LucideChevronRight  
} from "lucide-react"

import MetricCard from "@components/ui/Cards/MetricCard"
import ContentNavBar from "@components/ui/Bar/NavBar/ContentNavBar"

const HomePage = () => {
    let metricValues = [
        { metricIcon: <LucideWallet />, metricTitle: "Total Balance", metricValue: "$10,000", active: true},
        { metricIcon: <LucideWalletCards />, metricTitle: "Total Transactions", metricValue: "150", active: false},
        { metricIcon: <LucideWallet2 />, metricTitle: "Active Accounts", metricValue: "25", active: false},
        { metricIcon: <LucideDatabase />, metricTitle: "Data Storage", metricValue: "500 MB", active: false}
    ]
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
      </div>
    </div>
  )
}

export default HomePage
