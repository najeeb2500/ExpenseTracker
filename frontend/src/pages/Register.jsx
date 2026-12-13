import { useState } from 'react'
import API from '../api/axios'
import {useNavigate} from 'react-router-dom'

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmpass, setConfirmPass] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmpass) {
      alert("Passwords do not match!");
      return;
    }
    try {
    const response = await API.post('/auth/register', { name, email, password});
    alert(response.data.message);
    navigate('/login');
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Registration failed. Please try again.");
    }

  }
  return (
      <div>
        <div>
          <h1>Register</h1>
          <form action="" onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <input type="password" placeholder="Confirm Password" value={confirmpass} onChange={(e) => setConfirmPass(e.target.value)}  />
            <button type="submit">Register</button>
          </form>
        </div>
      </div> 
  )
}

export default Register