
const NavItem = ({ icon, label }) => {
  return (
    <div className="w-full h-auto flex items-center gap-2 py-3 px-4 hover:bg-primaryColor hover:text-white cursor-pointer rounded-md text-gray-300">
      {icon}
      <span className="font-normal">{label}</span>
    </div>
  )
}

export default NavItem
