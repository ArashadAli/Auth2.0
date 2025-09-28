import { useContext } from "react";
import AuthContext from "../store/Usercontext.jsx";

const useAuth = () => useContext(AuthContext)

export default useAuth