import { Server } from "socket.io";
import cors from 'cors';
const io = new Server({
  cors:{
    origin:"https://post-notification-app-using-socket.vercel.app"
  }
})

let onlineUsers = []

const addnewUser =(username,socketId)=>{
  !onlineUsers.some(user=>user.username === username) && 
  onlineUsers.push({username,socketId})
}
console.log(onlineUsers)
const removeUser =(socketId)=>{
  onlineUsers = onlineUsers.filter((user)=>user.socketId !== socketId)
}

const getUser =(username)=>{
  return onlineUsers.find((user)=>user.username === username)
}

io.on('connection',(socket)=>{
  // console.log(socket.id)
  socket.on("addNewUser", (username)=>{
    addnewUser(username,socket.id)
  })

  socket.on("sendNotification",({senderName,receiverName,type})=>{
    // console.log(getUser(receiverName))
    const receiver = getUser(receiverName)
    console.log(receiver)
    io.to(receiver.socketId).emit("getNotification",{
      senderName,type
    })
  })

  socket.on('disconnect',()=>{
    removeUser(socket.id)
  });

});

io.listen(3000)