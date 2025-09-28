import axios from "axios";
import { useState,createContext, useEffect } from "react"
import { useNavigate } from "react-router-dom";
const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const navigate = useNavigate()
    const [loggedInUser, setIsloggedinUser] = useState(null);
    const [isLoggedIn,setIsloggedIn] = useState(false)
    const handleLogin = (userdata) => {
            setIsloggedinUser(userdata)
            setIsloggedIn(true)
    }
        useEffect( () => {
       const checkAuth = async () => {
         try {
            const res =  await axios.get("http://localhost:3000/users/checkAuth",{withCredentials:true})
            console.log("context response : ",res.data)
            if(res.data.user){
                setIsloggedinUser(res.data.user)
                setIsloggedIn(true)
                navigate("/users/dashboard")
            }
        } catch (error) {
            console.log("context error : ",error.message)
            setIsloggedinUser(null)
            setIsloggedIn(false)
            navigate("/")
        }
       }
       checkAuth();
    },[])
        const handleLogout = async() => {
        try {
            const res =  await axios.post("http://localhost:3000/users/logout",{},{withCredentials:true})
            console.log("logout response : ",res.data);
            setIsloggedIn(false);
            setIsloggedinUser(null)
            navigate("/")
        } catch (error) {
            console.log("logout error : ",error.message)
        }
    }
    return(
        <AuthContext.Provider
        value = {{handleLogin, handleLogout,isLoggedIn, loggedInUser,setIsloggedinUser}}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext