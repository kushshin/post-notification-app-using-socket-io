import React, { useState } from "react";
import { MailOpen, Mail, Settings, Bell } from "lucide-react";
import { useEffect } from "react";

function Navbar({ socket }) {
  const [openMail, setOpenMail] = useState(false);
  const [notifications, setNotifications] = useState([]);

 useEffect(() => {
  const handleNotification = (data) => {
    setNotifications((prev) => [...prev, data]);
  };

  socket.on("getNotification", handleNotification);

  return () => {
    socket.off("getNotification", handleNotification);
  };
}, [socket]);

  console.log(notifications)
  const handleMail=()=>{
    setOpenMail(!openMail)
  }

  const displaynotification = ({ senderName, type }) => {
    let action;
    if (type === 1) {
      action = "Liked";
    } else if (type === 2) {
      action = "commented";
    } else {
      action = "shared";
    }
    return <span>{`${senderName} ${action} your post`}</span>;
  };

  const removeNotification=(type)=>{
    if(type === 1){
      setNotifications([])
    }else if(type === 2){
      setNotifications([])
    }else{
      setNotifications([])
    }
  }

  return (
    <div className=" h-23 bg-blue-300 flex w-125 overflow-hidden items-center justify-around">
      <span className="font-bold  text-white">Kush App</span>
      <div>
        <div className="flex gap-4 items-center">
         
          <div className="relative">
            <Bell className="text-white" onClick={handleMail}/>
            {notifications.length > 0 &&<div className="absolute -top-3 left-3 flex items-center justify-center font-semibold w-5 h-5 bg-red-600 p-2 text-[12px] text-white rounded-3xl">
               {notifications.length}
            </div>}
          </div>
          <div className="relative">
            <Mail onClick={handleMail} className="text-white" />

            {/* <div className="absolute -top-3 left-3 flex items-center justify-center font-semibold w-5 h-5 bg-red-600 p-2 text-[12px] text-white rounded-3xl">
              2
            </div> */}
          </div>
           <div className="relative">
            <Settings className="text-white" onClick={handleMail} />
            {/* <div className=" absolute -top-3 left-3 flex items-center justify-center font-semibold w-5 h-5 bg-red-600 p-2 text-[12px] text-white rounded-3xl">
            
            </div> */}
          </div>
          {openMail &&
          <div>
            {notifications.map((n, index) => (
              <div
              key={index}
              className="  p-1 rounded-lg absolute top-22 right-110 bg-white text-blue-300 border border-blue-500  font-semibold text-[12px]"
              >
                {displaynotification(n)}
                <button className='bg-blue-300 ml-2 rounded-b-lg text-white p-1' onClick={()=>removeNotification(n)}>mark as read</button>
              </div>
            ))}
          </div>
          }
        </div>
      </div>
    </div>
  );
}

export default Navbar;
