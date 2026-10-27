
const InputBox = ({type, label, value, setValue}) => {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-base">{label}</p>
      <input type={type} value={value} onChange={(e) => setValue(e.target.value)} placeholder={`Enter your ${label}`} className="border border-gray-200 outline-0  h-10 p-2 rounded-sm placeholder:text-sm"/>
    </div>
  )
}

export default InputBox
