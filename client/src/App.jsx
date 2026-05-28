import { useState,useEffect } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import Cards from './Components/Cards'
import posts from './data'
import {io} from 'socket.io-client'

function App() {
  const[username,setusername] = useState("")
  const[user,setUser] = useState("")
  const[socket,setSocket] = useState(null)
// console.log(user)
useEffect(()=>{
  //  setSocket(io("http://localhost:3000"))
   setSocket(io("https://post-notification-app-using-socket-io.onrender.com"))
},[])

useEffect(()=>{
  socket?.emit("addNewUser",user)
},[socket,user])

  return (
    <>
    <div className='w-125 h-220 rounded-lg  overflow-hidden border border-blue-300 mt-80'>
      {user?
      <div className=''>
        <Navbar socket={socket}/>
        {posts.map((post,id)=>(
        <Cards key={id} post={post} socket={socket} user={user}/>
        ))}
        <span className='text-blue-300 text-[15px] absolute top-0 right-10'>{user}</span>
      </div>:
        <div className='mt-50 flex flex-col items-center justify-center'>
          <input type="text" placeholder='username'  className='p-5 mb-5 border border-blue-300 rounded-lg' onChange={(e)=>setusername(e.target.value)}/>
          <button className='w-55 p-5 bg-blue-300 rounded-lg cursor-pointer text-white' onClick={()=>setUser(username)}>Login</button>
        </div>

      }
      </div> 

    

     
    </>
  )
}

export default App
