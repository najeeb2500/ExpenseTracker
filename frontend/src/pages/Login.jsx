import  { useState } from 'react'
import API from '../api/axios'
import {useNavigate} from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { useContext } from 'react'

function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const response = await API.post('/auth/login', { email, password});
      localStorage.setItem('token', response.data.token);
      alert(response.data.message);
      setUser(response.data.user);
      navigate('/dashboard');
    }catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Login failed. Please try again.");
    }
  }
  return (
    <div>
        <div>
          <h1>Login</h1>
          <form action="" onSubmit={handleSubmit}>
            <input type="email" placeholder="Email" value={email} onChange={(e)=> setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e)=> setPassword(e.target.value)} />
            <button type="submit">Login</button>
          </form>
        </div>
    </div>
  )
}

export default Login