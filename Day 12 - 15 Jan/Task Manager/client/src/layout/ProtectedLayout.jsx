import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Sidebar from '../components/Sidebar/Sidebar.jsx';
import Navbar from '../components/Navbar/Navbar.jsx';
import { useRef } from 'react';
import { setSidebarOpen } from '../Redux/Slices/authSlice.js';
import { Transition } from '@headlessui/react';
import { Fragment } from 'react';
import clsx from 'clsx';
import { IoMdClose } from 'react-icons/io';

function ProtectedLayout() {
    const {user} =  useSelector((state) => state.auth) // Replace with actual authentication logic
    const location = useLocation();

    if (!user){
        return <Navigate to="/login" state = {{from : location}} replace />
    }

  return (
    <div className="w-full h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-1/5 bg-white h-screen sticky top-0 hidden md:block">
        <Sidebar />
      </div>
      <MobileSidebar />

        {/* Main Content and mobile slider*/}
        <div className="flex-1 bg-gray-100 overflow-y-auto">
          <Navbar/>
            <div className="p-4 2xl:px-10">
              <Outlet />
            </div>
        </div>

    </div>
  )
}

const MobileSidebar = () =>{
  const {isSidebarOpen} = useSelector((state)=> state.auth);
  const dispatch = useDispatch();
  const mobileMenuRef = useRef(); 

  const closeSidebar = () =>{
    dispatch(setSidebarOpen(false));
  }
  return(
    <>
    <Transition
    show={isSidebarOpen}
    enter = "transition-opacity duration-700"
    enterFrom = "opacity-x-10"
    enterTo = "opacity-x-100"
    leave = "transition-opacity duration-700"
    leaveFrom = "opacity-x-100"
    leaveTo = "opacity-x-10"
    as={Fragment}
    >
      {
        (ref) => (
          <div
          ref = {(node) => mobileMenuRef.current = node}
          className ={clsx("md:hidden w-full h-full bg-black/40 transition-all duration-700 transform", isSidebarOpen ? "translate-x-0" : "translate-x-full")}
          onClick = {()=> closeSidebar()}>
            <div className='h-full bg-white w-2/4'>
              <div className='w-full flex justify-end px-5 '>
                <button
                onClick={() => closeSidebar()}
                className = "flex justify-end items-end mt-4">
                  <IoMdClose size={25}/>
                </button>
              </div>
              <div >
                <Sidebar />
              </div>
            </div>
          </div>
        )
      }
    </Transition>
    
    </>

  );
}

export default ProtectedLayout
