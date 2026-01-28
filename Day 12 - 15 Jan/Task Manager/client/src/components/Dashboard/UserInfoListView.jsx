import React from 'react'
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { getInitials } from '../../utils/getInitials.js';
const UserInfoListView = ({user}) => {
  return (
    <div className='relative'>

         <Popover className="relative">
          <PopoverButton className="group inline-flex items-center outline-none">
            <span>{getInitials(user?.name)}</span>
          </PopoverButton>
          <PopoverPanel
            transition
            anchor="bottom"
            className="absolute z-50 left-1/2 transform -translate-x-1/2 mt-2 w-80 origin-top-left"
          >
            <div className='flex items-center gap-4 rounded-lg shadow-lg bg-white p-4'>

                <div className='w-16 h-16 bg-blue-600 rounded-full text-white flex items-center justify-center text-2xl'>

                    {getInitials(user?.name)}

                </div>
                <div className=" flex flex-col gap-y-1">
                    <p className='text-black text-xl font-bold'>{user?.name}</p>
                    <span className="text-base text-gray-500">
                        {user.title}
                    </span>
                    <span className="text-blue-500">
                        {user.email}
                    </span>
                </div>

            </div>
           
              
          </PopoverPanel>
        </Popover>
      
    </div>
  )
}

export default UserInfoListView
