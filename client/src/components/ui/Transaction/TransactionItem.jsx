
const TransactionItem = ({date, amount, description, type, sendTo, receiveFrom, tnxId}) => {
  return (
    <div className="w-full h-auto grid grid-cols-[repeat(7,1fr)] gap-4 py-2 px-4 border-b border-gray-200 text-gray-700">
      <p>{date}</p>
      <p>{amount}</p>
      <p>{description}</p>
      <p className={`${type.toLowerCase() === 'credit' ? 'text-green-500' : 'text-red-500'} font-semibold`}>
        {type}
      </p>
      <p>{sendTo}</p>
      <p>{receiveFrom}</p>
      <p>{tnxId}</p>
    </div>
  )
}

export default TransactionItem
