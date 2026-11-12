import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router-dom"

import HomePage from "@/pages/Home"
import LoginPage from "@/pages/Login"
import AccountPage from "@/pages/Account"
import ProtectedRoute from "@components/ProtectedRoute"
import DashboardLayout from "@components/Layout/DashboardLayout"

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="auth">
          <Route path="login" element={<LoginPage/>}/>
        </Route>

        <Route path="/" element={
          <ProtectedRoute>
            <DashboardLayout/>
          </ProtectedRoute>}
        >
          <Route index element={<HomePage/>}/>
          <Route path="account" element={<AccountPage/>}/>
        </Route>
        
      </Route>
    )
  )
  return (
  <div className="w-full h-full bg-backgroundColor">
    <RouterProvider router={router}/>
  </div>
  )
}

export default App
