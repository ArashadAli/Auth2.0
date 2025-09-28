import {Route,Routes} from 'react-router-dom'
import HomePage from '../pages/HomePage.jsx'
import SignupPage from '../pages/Signup.jsx'
import LoginPage from '../pages/Login.jsx'
import Dashboard from '../pages/Dashboard.jsx'
function App() {

  return (
    
    
    <Routes>
    <Route path='/' element={<HomePage/>}/>
    <Route path='login' element={<LoginPage/>}/>
    <Route path='signup' element={<SignupPage/>}/>
    <Route path='/users/dashboard' element={<Dashboard/>}/>
    <Route path='/users/logout' element={<h1>User loggedout</h1>}/>
    </Routes>
    
  )
}

export default App
