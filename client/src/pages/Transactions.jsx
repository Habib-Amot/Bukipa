import useTransactions from '@/hooks/transactions'
import TransactionItem from '@components/ui/Transaction/TransactionItem';
import ContentNavBar from '@components/ui/Bar/NavBar/ContentNavBar';

const TransactionsPage = () => {
    let { transactions, error, isLoading } = useTransactions();

  return (
    <div>
        <ContentNavBar barName="Transactions"/>
        { error ? <p className="text-red-500 font-semibold text-sm">Error Loading Transactions..... please check your internet connection</p> : isLoading ? (
                <p className="text-gray-500">Loading transactions...</p>
            ) : (
                  transactions.map((tx, index) => (
                      <TransactionItem key={index} {...tx} />
                ))
        )}
    </div>
  )
}

export default TransactionsPage
