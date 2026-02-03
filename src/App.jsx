import { useState,useEffect } from 'react'
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Login from './components/Login';
import Chat from './components/Chat';
import User from './components/User';
import { countercontext } from './context/context'
import { useContext } from 'react';
function App(){
  
  const [user, setuser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null; // Parse JSON or set to null
  });
  useEffect(() => {
    if (user){
      localStorage.setItem('user', JSON.stringify(user)); // Store user as string
    }else{
      localStorage.removeItem('user'); // Clear from localStorage if user is null
    }
  }, [user]);
  return (
    <>
    <countercontext.Provider value={{user,setuser}}>
      <Router>
         <Routes>
           
           <Route path="/" element={<Login />} />
           <Route path="/chat" element={<Chat />} />
           <Route path="/user" element={<User/>} />
         </Routes>
    </Router>
    </countercontext.Provider>
    </>
  )
}

export default App
