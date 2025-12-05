import { useState, useEffect } from 'react'
import facade from '../apiFacade'
import js from '@eslint/js';

function LoggedIn( { loggedIn }) {
  const [dataFromServer, setDataFromServer] = useState("Loading...")

  useEffect(() => { 
   const protectedEndpointPromise = facade.fetchData("candidates","GET");
   protectedEndpointPromise.then((json) => {
    setDataFromServer(JSON.stringify(json,null,2));
   })
  }, [])

  return (
    <div>
      <h2>Data Received from server</h2>
      <h3>{dataFromServer}</h3>
    </div>
  )
}
export default LoggedIn