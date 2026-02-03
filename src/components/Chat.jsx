import React, { useState,useEffect, useRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch,faComment,faGreaterThan,faUserPlus, faUser, faL } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import { countercontext } from '../context/context'
import { useContext } from 'react';
import {io} from 'socket.io-client';
import { format } from 'timeago.js';

const Chat = () => {
   const [msg, setmsg] = useState("")
   const [friendlist, setfriendlist] = useState([])
   const [currentchat, setcurrentchat] = useState({})
   const [currentsender,setcurrentsender]=useState({})
   const [isopenchat, setisopenchat] = useState(false)
   const value=useContext(countercontext)
   const [ismodelopen, setismodelopen] = useState(false)
   const navigate=useNavigate()
   const [chats, setchats] = useState([])
   const socket=useRef();
   const [onlineuser, setonlineuser] = useState([])
   const [allmsglist, setallmsglist] = useState([])
   const [sendmassege, setsendmassege] = useState({data:{},resiverId:""})
   const [resivemsg, setresivemsg] = useState({});
   const scroll=useRef()

   useEffect(() => {
       setallmsglist([...allmsglist,resivemsg])
         // console.log(allmsglist);
   }, [resivemsg,sendmassege,currentchat])
   

   //get all online user
   

   useEffect(() => {
      socket.current = io("http://localhost:8800");//it connect client server to socket server
      socket.current.emit("add-new-user",value.user._id);//it adds the online user
      socket.current.on("get-users",(activeusers)=>{//it recived the current onlie user list
         setonlineuser(activeusers);
      })

   }, [value.user])

// send a msg to socket server
   useEffect(() => {
     if(sendmassege!==null){
      socket.current.emit("send-msg",sendmassege)
     }
   },[sendmassege])
//resive msg from the socket server
   useEffect(() => {
      socket.current.on("resive-msg",(data)=>{
         console.log(data);
         setresivemsg(data);
      })  
   }, []) 
      
   //always sroll down to new msg
   useEffect(() => {
     scroll.current?.scrollIntoView({behavior:"smooth"})
   }, [allmsglist])
   

   const getmassage=async()=>{
         
      let chatid=currentchat._id;   
      let ress=await fetch(`http://localhost:3000/getmasseges/${chatid}`,{method:"POST",headers:{"content-Type":"application/json"},body:JSON.stringify({chatid})})
      let dataa=await ress.json();
      setallmsglist(dataa)
      
   }

   useEffect(() => {
      getmassage();
   }, [resivemsg,currentchat,sendmassege])
   

   useEffect(() => {
      getfriend()
      friendlists()
   },[ismodelopen])

   const openmodel=()=>{
         setismodelopen(true)
   }
   const closemodel=()=>{
      setismodelopen(false)
   }

   const gotouser=()=>{
      navigate('/user')
   }
   const logout=()=>{
      localStorage.removeItem("authToken");
      value.setuser({})
      navigate('/')
   }
   async function getfriend(){
      let friends=await fetch(`http://localhost:3000/getfriend/${value.user._id}`)
      let data=await friends.json()
      setchats(data)
   }

   async function friendlists(){
      let res=await fetch("http://localhost:3000/friendlist",{method:"POST",headers:{"content-Type":"application/json"},body:JSON.stringify(value.user)})
      let data=await res.json();
      let list=data.filter(item=>item._id!==value.user._id)
      setfriendlist(list);
   }
   const openchat=async (item)=>{
      setcurrentsender(item)
      const senderId=item._id;
      const userId=value.user._id;
      const res=await fetch(`http://localhost:3000/currentchat/${userId}/${senderId}`,{method:"POST",headers:{"content-Type":"application/json"},body:JSON.stringify({userId,senderId})});
      const data=await res.json();
      setcurrentchat(data)
      console.log(currentchat);
      setisopenchat(true);
   }

   const addfriend=async (item)=>{
      const userId=value.user._id;
      const user=value.user;
      let res=await fetch(`http://localhost:3000/addfriend`,{method:"POST",headers:{"content-Type":"application/json"},body:JSON.stringify({user,item})})
      let ress=await fetch(`http://localhost:3000/chat/${userId}/${item._id}`,{method:"POST",headers:{"content-Type":"application/json"},body:JSON.stringify({userId,item})})
      let data=await ress.json();
      console.log(data);
      setismodelopen(false)
   }
   const handlechange=(e)=>{
      setmsg(e.target.value)
   }


   const handlesend=async (e)=>{
      e.preventDefault();
      let chatid=currentchat._id;
      let senderid=value.user._id;
      let text=msg;
      let res=await fetch(`http://localhost:3000/massege/${chatid}/${senderid}`,{method:"POST",headers:{"content-Type":"application/json"},body:JSON.stringify({text,chatid,senderid})})
      let dataa=await res.json();
      console.log(dataa);
      
      const resiverid=currentchat.member.find((id)=>id!==value.user._id)
      console.log(resiverid);
      
      setsendmassege({data:dataa,resiverId:resiverid})
      
      
      setmsg("")

   }
     
  return (
   <div className='relative'>
      {ismodelopen?<><div className='bg-orange-50 shadow-2xl mt-40 ml-[530px] h-[400px] rounded-2xl w-[25%] absolute z-10 '>
          <div className='mt-4 ml-3'>
              <input type="search" placeholder='Search ' className='w-[88%] pl-8 pt-[1px] pb-[5px] border-4 border-b border-r rounded-md border-amber-500'/>
          </div>
          <div className='mt-3'>
               {friendlist.map(item=>{
                   return <div className='w-[96%] h-[70px]  rounded-lg mx-auto flex hover:bg-slate-200 relative'>
                    <div><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG_8yUlsY5mKz7R29V1vV8wjUpgs_zDsH8RA&s.png" alt="" className='w-[50px] rounded-full mt-2 ml-2'/></div>
                    <div>
                       <h1 className='ml-3 mt-1 text-[1.2rem] font-semibold '>{item.name}</h1> 
                       <p className='ml-3'>latest msg</p>
                    </div>
                    <div className='absolute right-2'>
                       <button onClick={()=>{addfriend(item)}} className='bg-amber-400 py-2 mt-3 ml-32 right-0  rounded-full'><FontAwesomeIcon icon={faUserPlus} className='mr-3 ml-3'/></button>
                    </div>
                 </div>
               })}  
          </div>
      </div>
      <div className='absolute mt-36 ml-[888px] z-20'><button onClick={closemodel} className='bg-amber-400 px-3 pb-1  text-2xl rounded-full'>x</button></div></>:''}
    <div className={`h-screen  overflow-hidden ${ismodelopen?'blur-sm':''}`}>
        <div className='w-[100%] flex items-center'>
           <div className='ml-[1300px]'>
              <button onClick={logout} className='bg-amber-400 px-4  font-semibold text-xl py-1 rounded-xl mt-1'>LogOut</button>
           </div>
           <div className=''>
           <button onClick={gotouser}><img className='w-12 ml-1 mt-1 border-2 border-black rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG_8yUlsY5mKz7R29V1vV8wjUpgs_zDsH8RA&s.png"/></button>
           </div>
        </div>
        <div className='bg-orange-50 shadow-2xl h-[90%] w-[92%] mx-auto mt-3 rounded-2xl flex'>
           <div className='left border-r border-black w-[34%]'>
              
              <div className='text-2xl mt-2 ml-2 flex'>
                  <div>
                     <FontAwesomeIcon icon={faComment} className='mr-3 ml-3 text-amber-500'/>
                  </div>
                  <div><h2><b>Chats</b></h2></div>
                  <div className='ml-72'><button onClick={openmodel}><FontAwesomeIcon icon={faUserPlus} className='mr-3 ml-3 text-amber-500'/></button></div>
              </div>
              <hr className='w-[93%] mx-auto border-1 mt-3 border-black'/>
              <div className='text-xl mt-3 ml-12 relative'>
                <input type="search" placeholder='Search ' className='w-[88%] pl-8 pt-[1px] pb-[5px] border-4 border-b border-r rounded-md border-amber-500'/>
                <FontAwesomeIcon icon={faSearch} className='absolute left-2 top-3 text-lg'/>
              </div>
              <div className='mt-3'>
                  {chats.map(item=>{
                     return <div onClick={()=>{openchat(item)}} className='w-[96%] h-[70px]  rounded-lg mx-auto flex hover:bg-amber-200 '>
                     <div className='w-12 mt-2 ml-1 relative'>
                        <div>
                           <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG_8yUlsY5mKz7R29V1vV8wjUpgs_zDsH8RA&s.png" alt=''/>
                        </div>
                        {onlineuser.some((user)=>user.userId===item._id)?<><div>
                           <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScDvUvrbyRaAjsNW1L3RHdbjBuN_f8DnRtBA&s.png" alt="" className='absolute right-0 bottom-12 w-3'/>
                        </div></>:""}
                     </div>
                     <div>
                        <h1 className='ml-3 mt-1 text-[1.2rem] font-semibold '>{item.name}</h1> 
                        {onlineuser.some((user)=>user.userId===item._id)?<><p className='pl-3 font-semibold text-green-700'>
                           Online
                        </p></>:<><p className='pl-3 font-semibold text-red-600'>Offline</p></>}
                     </div>
                  </div>
                  })} 
              </div>
           </div>
         {isopenchat?<><div className='right w-[66%] '>
                <div className=' bg-amber-300 rounded-tr-2xl py-1 flex' >
                    <div className='w-9 ml-3 mr-1 rounded-full'><img className='rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG_8yUlsY5mKz7R29V1vV8wjUpgs_zDsH8RA&s.png"/></div>
                    <div>
                      <p className='text-lg pl-2 pt-1 font-semibold font-serif py-auto'>{currentsender.name}</p>
                    </div>
                </div>

                <div className=' h-[85%] mt-1 mb-2 overflow-x-scroll scrollbar-hide'>
                    {allmsglist.map(msg=>{
                     return <div ref={scroll}>
                           {msg.senderId === value.user._id?
                                     <>
                                     <div className='pt-3 text-xl flex justify-end pr-8'><div className='bg-gradient-to-r from-blue-500 to-violet-600 text-white px-4 rounded-lg py-1'><div>{msg.text}</div><div className='text-sm'>{format(msg.createdAt)}</div></div></div>
                                     
                                   </>:<>
                                      <div className='pt-3 text-xl flex justify-start pl-8'><div className='bg-gradient-to-r from-yellow-500 to-red-400 text-white px-4 rounded-lg py-1'><div>{msg.text}</div><div className='text-sm'>{format(msg.createdAt)}</div></div></div>
                                    </>
                                 
                               }
                       </div>
                    })}

                    
                    
                </div>
                <div className='relative'>
                    <input type="text" value={msg} onChange={handlechange} placeholder='Type a massage' className='border-2 border-black py-1 text-lg w-[92%] ml-10 rounded-3xl pl-3'/>
                    <button onClick={handlesend} className='bg-amber-400 absolute  right-11 bottom-1 rounded-full py-1 px-3'><FontAwesomeIcon icon={faGreaterThan} className=''/></button>
                </div>
           </div></>:<>
               <div className='w-[66%]'>
                  <div className='text-center mt-52'>
                     <div className=''><FontAwesomeIcon icon={faComment} className='mr-3 text-[120px] ml-3 text-amber-300'/></div>
                     <div><h1 className='font-serif font-semibold'>Tap to Chat with your friends</h1></div>

                  </div>
               </div>
            </>}
        </div>
    </div>
    </div>
  )
}

export default Chat
