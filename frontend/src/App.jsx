import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import {AuthProvider} from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import AddExpense from './pages/AddExpense'
import EditExpense from './pages/EditExpense'
import AllExpenses from './pages/AllExpenses'

function App() {
  return (
    <AuthProvider>
      <Navbar/>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/register' element={<Register />} />
      <Route path='/login' element={<Login />} />
      <Route path='/dashboard' element={
        <ProtectedRoute>
          <Dashboard/>
        </ProtectedRoute>
      }
      />
      <Route path='/add-expense' element={
        <ProtectedRoute>
          <AddExpense/>
        </ProtectedRoute>
      }
      />
      <Route path='/edit-expense/:id' element={
        <ProtectedRoute>
          <EditExpense/>
        </ProtectedRoute>
      }
      />
      <Route path='/expenses' element={
        <ProtectedRoute>
          <AllExpenses/>
        </ProtectedRoute>
      }
      
      />
      
    </Routes>
    </AuthProvider>
  )
}

export default App