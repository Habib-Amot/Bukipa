import logo from "@/assets/logo/bukipa.svg"
import { useState } from "react"
import authenticateUser from "@/apis/auth"
import { useNavigate } from 'react-router-dom'
import InputBox from "@components/ui/InputBox"
import googleLogo from "@/assets/logo/google-icon-logo.svg"
import PlainNavBar from "@components/ui/Bar/NavBar/PlainNavBar"

const LoginPage = () => {
  let navigate = useNavigate();
  let [ username, setUsername ] = useState("")
  let [ password, setPassword ] = useState("")

  const handleLogin = async () => {
    if(username && password){
      let response = await authenticateUser(username, password)
      if ( response.message == "LOGIN SUCCESSFUL"){
        navigate("/")
      }
    }
  }

  let canSubmit = username.trim() !== "" && password.trim() !== "";

  return (
    <div className="w-full h-full flex flex-col">
      <PlainNavBar/>
      <div className="w-full grow flex items-center justify-center">
        <div className="w-100 h-auto py-6 flex flex-col items-center">
          <div className="flex flex-col items-center gap-3 mb-10">
            <img src={logo} alt="company banner" className="w-20"/>
            <div className="flex gap-1 flex-col items-center justify-center">
              <h1 className="text-2xl font-bold text-gray-600 font-manrope">Welcome back!</h1>
              <h4 className="text-sm">kindly Sign-in into your account to continue</h4>
            </div>
          </div>
          <div className="w-full flex flex-col gap-4">
            <InputBox type="text" label="username" value={username} setValue={setUsername}/>

            <InputBox type="password" label="password" value={password} setValue={setPassword}/>
            <p className="text-xs">Forget password ? click <a href="" className="active:text-blue-400 text-blue-400">here</a> to reset</p>
            <div>
              <button className={`${canSubmit ? "bg-primaryColor cursor-pointer" : "bg-green-200 pointer-events-none pointer-none:"} text-white py-2 px-4 rounded-sm flex items-center justify-center text-base w-full mt-2`} onClick={handleLogin}>Sign in</button>
            </div>
          </div>
          <p className="text-xs my-2">Don't have an account ? <small className="text-blue-400 hover:underline text-base underline" >sign up</small></p>
          <div className="w-full h-auto flex flex-col gap-1 mt-4">
            <small className=" w-full text-center text-gray-400 capitalize text-base relative before:absolute before:w-[46%] before:h-px before:bg-gray-200 before:top-1/2  before:left-0 before:-translate-y-1/2 after:absolute after:w-[46%] after:h-px after:bg-gray-200 after:top-1/2  after:right-0 after:-translate-y-1/2">or</small>
            <button className="border border-gray-400 py-3 px-4 rounded-sm flex items-center justify-center text-base w-full mt-2">
              <img src={googleLogo} alt="Google Logo" className="w-5 h-5 mr-2"/>
              <p className="text-sm">Continue with Google</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
