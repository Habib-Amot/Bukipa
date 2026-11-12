import { Outlet } from "react-router-dom"
import SideBar from "@components/ui/Bar/SideBar"

const DashboardLayout = () => {
  return (
    <div className="grid grid-cols-[240px_1fr] w-full h-full min-h-full">
        <SideBar/>
        <div className="main px-medium py-6">
            <Outlet/>
        </div>
    </div>
  )
}

export default DashboardLayout

