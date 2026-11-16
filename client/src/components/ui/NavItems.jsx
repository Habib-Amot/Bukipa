import { useNavigate } from "react-router-dom";

const NavItem = ({ icon, label }) => {
  let navigator = useNavigate();

  let navPath = label.toLowerCase().split(" ").join("-"); // convert label to lowercase and replace spaces with hyphens
  if (navPath === "home") {
    navPath = "/";
  }

  let isActivePath = window.location.pathname === `/${navPath}` || (navPath === "/" && window.location.pathname === "/");

  return (
    <div className={`w-full h-auto flex items-center gap-2 py-3 px-4 hover:bg-primaryColor hover:text-white cursor-pointer rounded-md text-gray-300 ${isActivePath ? 'bg-primaryColor text-white' : ''}`} onClick={()=> {navigator(navPath)}}>
      {icon}
      <span className="font-normal">{label}</span>
    </div>
  )
}

export default NavItem
