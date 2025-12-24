import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

const Login = () => {
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = () => {
    login("test@gmail.com")
    navigate("/dashboard")
  }

  return (
    <button onClick={handleLogin}>Login</button>
  )
}

export default Login
