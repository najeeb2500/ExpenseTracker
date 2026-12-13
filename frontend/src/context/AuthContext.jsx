import { createContext, useState , useEffect} from "react";
import API from "../api/axios";

const AuthContext = createContext();



function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const logout = () => {
      setUser(null);
      localStorage.removeItem('token');
    }

    useEffect(()=>{
      const token = localStorage.getItem('token');
      if (token) {
        API.get('/auth/me')
          .then((response) => {
            setUser(response.data.user);
          })
          .catch((error) => {
            localStorage.removeItem('token');
            console.error(error);
          });
      }
    }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, logout}}>
      {children}
    </AuthContext.Provider>
  )
}

export {AuthContext, AuthProvider};