import { use, useState } from 'react'
import './App.css'
import LogIn from './components/Login.jsx'
import LoggedIn from './components/LoggedIn.jsx'
import facade from './apiFacade.js'

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [roles, setUserRoles] = useState("");
  const [username, setUserName] = useState("");

  const login = (user,pass) => {
    facade.login(user,pass)
    .then(() => setLoggedIn(true));
    const [username, roles] = facade.getUserNameAndRoles();
    setUserRoles(roles);
    setUserName(username);
  }
  
  const logout = () => {
    facade.logout();
    setLoggedIn(false);
  }

  return (
    <>
        <div>
      {!loggedIn ? (<LogIn login={login} />) :
        (<div>
          <LoggedIn loggedIn={loggedIn} />
          <button onClick={logout}>Logout</button>
          <h2>Username: {username}</h2>
          <p>Role: {roles}</p>
        </div>)}
    </div>

    </>
  )
}

export default App
