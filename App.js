import React from "react";
import { useEffect, useState } from "react";

function App(){

  const[user,setUser] = useState(null)
  const[loading,setLoading]=useState(true)

  useEffect(()=>{
    fetch("https://randomuser.me/api/")
    .then((res)=> res.json())
    .then((data)=>{
      setUser(data.results[0])
      setLoading(false)
    })
  },[])

if(loading)
  return<h2>loading...</h2>

  return(
    <div style={{textAlign:"center"}}>
      <h2>user Information</h2>
      <p>name:{user.name.first}{user.name.last}</p>
      <p>country:{user.location.country}</p>
      <img src={user.picture.large} alt="user"/>

    </div>
  )
}
export default App;