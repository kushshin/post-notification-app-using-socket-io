import React,{useState} from 'react'
import { MessageCircle,Heart,Share2,Info } from "lucide-react";

function Cards({post,socket,user}) {
   const [liked, setLiked] = useState(false);

   const handleNotification=(type)=>{
     setLiked(!liked)
     socket.emit("sendNotification",{
      senderName:user,
      receiverName:post.username,
      type:type
     })
   }
  return (
    <div className='h-100'>
      <div className='flex gap-2 items-center p-2 z-0 font-bold text-12 bg-blue-50'>
        <img src={post.userImg} alt="" className='w-10 h-10 rounded-3xl object-cover' />
        <span className='text-blue-300'>{post.fullname}</span>
      </div>
      <img src={post.postImg} alt="" className='w-full h-70 ' />
      <div className='flex gap-2 m-2 relative text-gray-400'>
      <Heart
              onClick={()=>handleNotification(1)}
              fill={liked ? "red" : "white" }
            />
        <MessageCircle onClick={()=>handleNotification(2)}/>
         <Share2 onClick={()=>handleNotification(3)}/>
         <Info className='absolute right-0' />
              </div>

    </div>
  )
}

export default Cards