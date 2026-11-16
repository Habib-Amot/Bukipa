import { 
    LucideHome, LucideTrendingUp, LucideSettings, LucideCircleHelp, LucideLogOut, LucideWallet, LucidePlus
} from "lucide-react"

import logo from "@/assets/logo/bukipa.svg"
import NavItem from "@components/ui/NavItems"


const SideBar = () => {
    let navItems = [
        { icon: <LucideHome />, label: "Home" },
        { icon: <LucideWallet />, label: "Accounts" },
        { icon: <LucideTrendingUp />, label: "Transactions" },
        { icon: <LucidePlus/>, label: "New Transactions"},
        { icon: <LucideSettings />, label: "Settings" },
    ];
  return (
    <div className="w-full h-screen flex flex-col p-4 bg-gray-900 pb-20">
      <div className="banner flex items-center gap-2 mb-8">
          <img src={logo} alt="Logo" className="w-16 h-16"/>
          <h1 className="text-2xl font-black text-backgroundColor">Bukipa</h1>
      </div>
      <div className="nav-items flex flex-col justify-between grow">
        <div className="lnks w-full h-auto flex flex-col gap-4">
          {navItems.map((item, index) => (
            <NavItem key={index} icon={item.icon} label={item.label} />
          ))}
        </div>

        <div className="ctr w-full h-auto">
            <NavItem icon={<LucideCircleHelp />} label="Help" />
            <NavItem icon={<LucideLogOut />} label="Logout" />
        </div>
      </div>

    </div>
  )
}

export default SideBar
