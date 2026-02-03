import React, { useRef, useState,useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye,faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import './Login.css'
import { useNavigate } from 'react-router-dom';
import { countercontext } from '../context/context'
import { useContext } from 'react';
const Login = () => { 
    const [loginform, setloginform] = useState({email:"",password:""})
    const [signupform, setsignupform] = useState({name:"",date:"",email:"",password:"" })
    const [isshowpasswordsign, setisshowpasswordsign] = useState(false)
    const [isshowpasswordlog, setisshowpasswordlog] = useState(false)
    const [islogin, setislogin] = useState(true)
    const refsign = useRef()
    const reflog=useRef()
    const value=useContext(countercontext)
    const navigate=useNavigate();

  const showsignup=()=>{
    if(islogin){
        setislogin(false)
        refsign.current.className='bg-orange-200 px-20 py-1 rounded-3xl'
        reflog.current.className='px-20 py-1 rounded-3xl'
    }
  }
  const showlog=()=>{
    if(!islogin){
        setislogin(true)
        reflog.current.className='bg-orange-200 px-20 py-1 rounded-3xl'
        refsign.current.className='px-20 py-1 rounded-3xl'
    }
  }
  useEffect(() => {
    
    console.log(value.user);
  }, [value.user])
  useEffect(() => {
    if(localStorage.getItem("authToken")){
      navigate("/chat")
    }
  }, [])
  
  

  const handlechangelogin=(e)=>{
     setloginform({...loginform,[e.target.name]:e.target.value})
    //  console.log(loginform);
  }
  const handlechangesignup=(e)=>{
     setsignupform({...signupform,[e.target.name]:e.target.value})
    //  console.log(signupform);
     
  } 
  const handlesubmit=(e)=>{
    e.preventDefault();
  }
  const submitlogin=async()=>{
    let res=await fetch("http://localhost:3000/login",{method:"POST",headers:{"content-Type":"application/json"},body:JSON.stringify(loginform)})
    let data =await res.json();
    if(data.x){
       localStorage.setItem("authToken",JSON.stringify(true));
       value.setuser(data.usser);
       
       
       navigate('/chat');
    }else{
      alert("user is no defind,Please signup");
    }
    
    
  }

  const submitsignup=async ()=>{
    let res=await fetch("http://localhost:3000/signup",{method:"POST",headers:{"content-Type":"application/json"},body:JSON.stringify(signupform)})
    let data=await res.json()
    console.log(data);
    setislogin(true)
    
  }
  const togglepasslog=()=>{
    setisshowpasswordlog(!isshowpasswordlog)
  }
  const showpasslog=()=>{
     togglepasslog()
  }
  const togglepasssign=()=>{
     setisshowpasswordsign(!isshowpasswordsign)
  }
  const showpasssign=()=>{
     togglepasssign()
  }
  return (
    <div className='container bg-gradient-to-r from-[#ffbf77] to-[#a6eae8] pt-20'>
       <div className='w-[40%] h-[500px] bg-orange-50 mx-auto rounded-2xl pt-6'>
          <div className='  flex justify-around text-xl'>
             <button onClick={showlog} ref={reflog} className='bg-orange-200 px-20 py-1 rounded-3xl'>LogIn</button>
             <button onClick={showsignup} ref={refsign} className=' px-20 py-1 rounded-3xl'>SignUp</button>
          </div>
          <hr className='border-black border-1 mt-6 w-[93%] mx-auto'/>

          <div className='w-[100%]'>
            {islogin?
            <form onSubmit={handlesubmit}>
            <div className='mt-10 ml-20'>
                <h1 className='ml-6 text-xl'>Email :</h1>
                <input value={loginform.email} name='email' onChange={handlechangelogin} type="email" placeholder='Enter your email' className='text-lg pl-4 rounded-2xl pt-1 w-[75%] pb-1 ml-4 mt-1 border-2 border-black'/>
            </div>
            <div className='mt-5 ml-20 relative'>
                <h1 className='ml-6 text-xl'>Pasword :</h1>
                <input value={loginform.password} name='password' onChange={handlechangelogin} type={isshowpasswordlog?'text':'password'} placeholder='Enter your password' className='text-lg pl-4 rounded-2xl pt-1 w-[75%] pb-1 ml-4 mt-1 border-2 border-black'/>
                <FontAwesomeIcon icon={isshowpasswordlog?faEye:faEyeSlash} onClick={showpasslog} className='absolute bottom-3 right-32'/>
            </div>
            <div className='mt-8 mr-10 flex justify-center'>
                <button onClick={submitlogin} className='ml-4 bg-amber-500 text-white px-20 text-2xl py-1 mt-1 rounded-3xl'>LogIn</button>
            </div>
            <div className='mt-4 text-center mr-4'>
                <p>If you don't have any account click on <b>SignUp</b></p>
            </div>
            </form>
            :
            <form onSubmit={handlesubmit}>
                <div className='mt-1 ml-20'>
                    <h1 className='ml-6 text-[1rem]'>Name :</h1>
                    <input value={signupform.name} name='name' onChange={handlechangesignup} type="text" placeholder='Enter your username' className='text-[1.1rem] pl-4 rounded-2xl pt-1 w-[75%] pb-1 ml-4 mt-1 border-2 border-black'/>
                </div>
                <div className='mt-1 ml-20'>
                    <h1 className='ml-6 text-[1rem]'>DoB :</h1>
                    <input value={signupform.date} name='date' onChange={handlechangesignup} type="date" className='text-[1.1rem] pl-3 rounded-2xl pt-1 w-[75%] pb-1 ml-4 mt-1 border-2 border-black'/>
                </div>
                <div className='mt-1 ml-20'>
                    <h1 className='ml-6 text-[1rem]'>Email :</h1>
                    <input value={signupform.email} name='email' onChange={handlechangesignup} type="email" placeholder='Enter your Email' className='text-[1.1rem] pl-3 rounded-2xl pt-1 w-[75%] pb-1 ml-4 mt-1 border-2 border-black'/>
                </div>
                <div className='mt-1 ml-20 relative'>
                    <h1 className='ml-6 text-[1rem] '>Password :</h1>
                    <input value={signupform.password} name='password' onChange={handlechangesignup} type={isshowpasswordsign?'text':'password'} placeholder='Enter your password' className='text-[1.1rem] pl-4 rounded-2xl pt-1 w-[75%] pb-1 ml-4 mt-1 border-2 border-black'/>
                    <FontAwesomeIcon icon={isshowpasswordsign?faEye:faEyeSlash} onClick={showpasssign} className='absolute bottom-3 right-32'/>
                </div>
                <div className='mt-4 mr-10 flex justify-center'>
                    <button onClick={submitsignup} className='ml-4 bg-amber-500 text-white px-20 text-2xl py-1 mt-1 rounded-3xl'>SignUp</button>
                </div>
                <div className='mt-4 text-center mr-4'>
                    <p>If you already have an account click on <b>LogIn</b></p>
                </div>
                
            </form>
            }
          </div>
       </div>

    </div>
  )
}

export default Login
