import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router-dom"

import HomePage from "@/pages/Home"
import LoginPage from "@/pages/Login"
import AccountPage from "@/pages/Account"
import SettingsPage from "@/pages/Settings"
import TransactionsPage from "@/pages/Transactions"
import ProtectedRoute from "@components/ProtectedRoute"
import NewTransactionsPage from "@/pages/NewTransactions"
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
          <Route path="accounts" element={<AccountPage/>}/>
          <Route path="transactions" element={<TransactionsPage/>}/>
          <Route path="new-transactions" element={<NewTransactionsPage/>}/>
          <Route path="settings" element={<SettingsPage/>}/>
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
