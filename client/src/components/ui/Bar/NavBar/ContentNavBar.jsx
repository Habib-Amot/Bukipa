import {LucideBell, LucideChevronDown, LucideSearch } from "lucide-react"

const ContentNavBar = ({barName, showSearch=true}) => {
  return (
    <div className="flex items-center justify-between w-full h-16 px-4 py-2 bg-white">
      <h1 className="text-[1.6rem] text-gray-800">{barName}</h1>
      
      {showSearch && 
      <div className="search w-[48%] h-10 flex items-center justify-center border border-gray-300 rounded-2xl px-2 overflow-hidden">
        <input type="text" placeholder="Search..." className="grow h-full px-4 py-2 border-none outline-none focus:ring-0 focus:border-none"/>

        <LucideSearch className="w-5 h-5 text-gray-400"/>
      </div>
      }

      <div className=" flex items-center gap-medium">
        <LucideBell className="w-6 h-6"/>
        <div className="user-modal flex items-center gap-medium cursor-pointer">
            <div className="flex gap-1 items-center">
                <div className="user-avatar w-10 h-10 rounded-full bg-gray-800">
                </div>
                <span className="text-gray-700 font-medium">John Doe</span>
            </div>
            <LucideChevronDown className="w-4 h-4"/>
        </div>
      </div>
    </div>
  )
}

export default ContentNavBar
