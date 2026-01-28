import React, { use, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Menu, MenuButton,MenuItems, MenuItem } from '@headlessui/react';
import { getInitials } from '../../utils/getInitials.js';
import { ChevronDownIcon } from '@heroicons/react/24/solid';
import { FaUser, FaUserLock } from 'react-icons/fa';
import { IoLogOutOutline } from 'react-icons/io5';
import { PencilIcon, Square2StackIcon, ArchiveBoxXMarkIcon, TrashIcon } from '@heroicons/react/24/outline';


function UserAvatar() {
    const {user} =  useSelector((state) => state.auth) // Replace with actual authentication logic
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [open, setOpen] = useState(false);
    const [openPassword, setOpenPassword] = useState(false);
    const logoutHandler = () => {
      console.log("Logging out...");
    }

  return (
    <div>
        <Menu as="div" className= "relative inline-block text-left">
        <MenuButton className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-full bg-blue-600 items-center justify-center">
          <span className="text-white font-semibold">
            {getInitials(user?.name)}
          </span>
        </MenuButton>

        <MenuItems
          transition
          anchor="bottom end"
          className="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-2xl ring-1 ring-black/5 focus:outline-none p-4 "
        > 
         
          <MenuItem>
            {({active})=>(
                <button
                onClick = {()=> setOpen(true)} className ="text-gray-700 group flex w-full items-center rounded-md px-2 py-2 text-base">
                    <FaUser className='mr-2' aria-hidden="true" />
                    Profile
                </button>
            )}
          </MenuItem>
          <MenuItem>
            {({active})=>(
                <button
                onClick = {()=> setOpenPassword(true)} className ="text-gray-700 group flex w-full items-center rounded-md px-2 py-2 text-base">
                    <FaUserLock className='mr-2' aria-hidden="true" />
                    Change Password
                </button>
            )}
          </MenuItem>
          <MenuItem>
            {({active})=>(
                <button
                onClick = {logoutHandler} className ="text-red-600 group flex w-full items-center rounded-md px-2 py-2 text-base">
                    <IoLogOutOutline className='mr-2' aria-hidden="true" />
                    Logout
                </button>
            )}
          </MenuItem>
          
          
        </MenuItems>
      </Menu>
      
    </div>
  )
}

export default UserAvatar
