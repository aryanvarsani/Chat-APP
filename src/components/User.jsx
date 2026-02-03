import React,{useEffect} from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import { countercontext } from '../context/context'
import { useContext } from 'react';
const User = () => {
  const navigate=useNavigate()
  const value=useContext(countercontext)
  const gohome=()=>{
     navigate('/chat')
  }
  useEffect(() => {
    console.log(value.user);
  }, [value.user])
  return (
    <div>
       <div className='bg-white h-[600px] w-[25%] rounded-2xl mx-auto mt-16 '>
           <div className='flex justify-center '>
              <img  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG_8yUlsY5mKz7R29V1vV8wjUpgs_zDsH8RA&s.png" alt="" className='w-[300px] rounded-full '/>
           </div>
           
           <div className='flex-col '>
               <div className=''>
                <div className='flex justify-center mt-5'>
                   <span className='font-semibold text-3xl'>{value.user.name}</span>

               </div>
               <div className='flex justify-center mt-2 '>
                   <span className='font-semibold'>{value.user.dob}</span>
               </div>
            </div>
               <div className='ml-40 mt-3'>
                    <div className=' ml-1 text-2xl font-serif font-semibold pl-4'>{value.user.friends.length}</div>
                    <div className=' font-serif text-lg'>Friends</div>
               </div>
           </div>
           <div className='flex justify-center mt-4'>
             <button className='bg-amber-400  text-2xl px-8 py-1 rounded-2xl hover:bg-amber-500'>Edit</button>
             <button onClick={gohome} className='bg-amber-400  text-2xl px-5 ml-2  py-1 rounded-2xl hover:bg-amber-500'>GoHome</button>
           </div>
       </div>
    </div>
  )
}

export default User
