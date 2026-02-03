const io=require("socket.io")(8800,{
    cors:{
        origin:"http://localhost:5173"
    }
})

let activeusers=[]

io.on("connection",(socket)=>{
   //add new user
   socket.on("add-new-user",(newuserid)=>{
       if(!activeusers.some((user)=>user.userId === newuserid)){
          activeusers.push({
            userId:newuserid,
            socketId:socket.id
          })
       }
       console.log(activeusers);
       
       io.emit("get-users",activeusers)
   })
    
   socket.on("send-msg",(sendmsg)=>{
     const msgdata=sendmsg.data
     const resiverid=sendmsg.resiverId
     const user=activeusers.find((u)=>u.userId===resiverid)
     console.log('sending from socket to resiver : ',resiverid);
     console.log('user,data : ',activeusers,user,msgdata);
     
     
    if(user){
      io.to(user.socketId).emit("resive-msg",msgdata);
    }
    
   })

    socket.on("disconnect",()=>{
       activeusers=activeusers.filter((user)=>user.socketId !== socket.id)  
       console.log("user disconneted",activeusers);
       io.emit("get-users",activeusers)
    })
})
