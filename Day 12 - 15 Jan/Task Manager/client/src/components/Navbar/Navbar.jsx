import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { setSidebarOpen } from '../../Redux/Slices/authSlice.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { MdOutlineSearch } from 'react-icons/md';
import UserAvatar from "../User/UserAvatar.jsx"
import NotificationPanel from '../User/NotificationPanel.jsx';

function Navbar() {

    const {user} =  useSelector((state) => state.auth) // Replace with actual authentication logic
    
    const dispatch = useDispatch();

  return (
    <div className='flex justify-between items-center bg-white px-4 py-3 2xl:py-4 sticky z-10 top-0'> 
    {/* left part of navbar */}
      <div className='flex gap-4'>
        <button onClick={()=>
            dispatch(setSidebarOpen(true))}
            className = "text-2xl text-gray-600 block md:hidden "
        >
            <i className="fa-solid fa-bars"></i>
        </button>
      
      <div className='w-64 2xl:w-[400px] flex items-center py-2 px-3 gap-2 rounded-full bg-gray-100'>
        <MdOutlineSearch className='text-gray-500 texl-xl'/>
        <input type="text" 
        placeholder='Search....'
        className='flex-1 outline-none bg-transparent text-gray-800 placeholder:text-gray-500'/>
        </div>

      </div>
    {/* right part of navbar */}

        <div className='flex gap-2 items-center'>

            <NotificationPanel/>

            <UserAvatar />

        </div>
    </div>
  )
}

export default Navbar
