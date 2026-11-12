
const MetricCard = ({metricIcon, metricTitle, metricValue, active}) => {
  return (
    <div className={`p-4 rounded-lg shadow ${active ? 'bg-primaryColor text-gray-100' : 'bg-white'} flex items-center gap-4 h-auto min-w-60 py-6` }>

        <div className={`${active ? 'text-gray-800 bg-gray-100' : 'text-gray-900 bg-gray-200'} rounded-full w-10 h-10 flex items-center justify-center`}>
          {metricIcon}
        </div>

        <div className="flex items-center justify-between flex-col gap-1">
          <p className="text-2xl font-bold">{metricValue}</p>
          <p className={`${active ? 'text-gray-800 font-semibold' : 'text-gray-500'} text-sm`}>{metricTitle}</p>
        </div>
    </div>
  )
}

export default MetricCard
