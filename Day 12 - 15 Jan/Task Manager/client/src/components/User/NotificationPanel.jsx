import React, { act, useState } from 'react'
import { HiBellAlert } from 'react-icons/hi2';
import { BiSolidMessageRounded } from 'react-icons/bi';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { IoIosNotificationsOutline } from 'react-icons/io';
import moment from 'moment';
import { Link } from 'react-router-dom';

const data = [
    {
        _id: "1",
        notiType: "alert",
        message: "Your task deadline is approaching.",
        isRead: false,
        createdAt: "2026-01-17T07:54:04Z"
    },
    {
        _id: "2",
        notiType: "message",
        message: "You have a new message from John.",
        isRead: false,
        createdAt: "2026-01-11T12:30:00Z"
    },
    {
        _id: "3",
        notiType: "alert",
        message: "System maintenance scheduled for tonight.",
        isRead: true,
        createdAt: "2026-01-09T08:15:00Z"
    },
    {
        _id: "4",
        notiType: "message",
        message: "Anna commented on your post.",
        isRead: false,
        createdAt: "2026-01-15T14:45:00Z"
    },
    {
        _id: "5",
        notiType: "alert",
        message: "New login from unrecognized device.",
        isRead: true,
        createdAt: "2026-01-10T09:20:00Z"
    },
    {
        _id: "6",
        notiType: "message",
        message: "Meeting rescheduled to 3 PM.",
        isRead: false,
        createdAt: "2026-01-14T11:00:00Z"
    }
];

const ICONS = {
    alert:(
        <HiBellAlert className="h-5 w-5 text-gray-600 group-hover:text-indigo-600"/>
    ),
    message : (
        <BiSolidMessageRounded className="h-5 w-5 text-gray-600 group-hover:text-indigo-600"/>
    )
}
const NotificationPanel = () => {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    const readhandler = () =>{};
    const viewhandler = () =>{};

    const callToAction = [
        {name:"cancel", href:"#", icon:""},
        {name:"Mark All Read", href:"#", icon:"", onClick:() => readhandler("all","")},
    ]
  return (
    <div>
        <>
      <Popover className="relative">
          <PopoverButton className="inline-flex items-center outline-none">
            <div className="w-8 h-8 flex items-center justify-center text-gray-800 relative">
                <IoIosNotificationsOutline className='text-2xl'/>
            {
                data?.length > 0 && (
                    <span className ="absolute text-center top-0 right-0 text-xs font-semibold bg-red-600 w-4 h-4 rounded-full text-white">
                        {data.length}
                    </span>
                )
            }

            </div>
          </PopoverButton>
          
          <PopoverPanel
            transition
            className="absolute -right-16 md:-right-2 z-10 flex w-screem max-w-max px-4"
          >
           {({close})=> 
           data?.length > 0 && (
            <div className='w-screen max-w-md flex-auto overflow-hidden rounded-3xl bg-white text-sm leading-6 shadow-lg ring-1 ring-gray-900/5'>

                <div className='p-4'>

                    {data?.slice(0,5).map((item,index) => (

                        <div key ={item._id + index}
                        className = "group relative flex gap-x-4 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-900">

                            <div className="mt-1 h-8 w-8 flex items-center justify-center rounded-lg bg-gray-200 group-hover:bg-white">
                                {ICONS[item.notiType]}
                            </div>

                            <div className="cursor-pointer"
                            onClick={()=> viewhandler(item)}>

                                <div className="flex items-center gap-3 font-semibold text-gray-900
                                capitalize dark:text-gray-100">

                                    <p>
                                        {item.notiType}
                                    </p>

                                    <span className="text-xs font-normal lowercase">
                                        {moment(item.createdAt).fromNow()}
                                    </span>
                                </div>
                                <p className="line-clamp-1 mt-1 text-gray-600 dark:text-gray-500">
                                    {item.message}
                                </p>

                            </div>

                        </div>
                    ))}
                </div>
                <div className='grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50 dark:bg-gray-800'>
                    {callToAction.map((action) => (
                        <Link
                        key={action.name}
                        onClick={action?.onClick ? ()=>action.onClick() : ()=>close()}
                        className='flex items-center justify-center gap-x-2.5 p-3 font-semibold text-blue-600 hover:bg-gray-100 dark:hover:bg-gray-800'>
                        {action.name}
                        </Link>
                    ))}
                </div>

            </div>

           )} 
          </PopoverPanel>
        </Popover>
        </>
    </div>
  )
}

export default NotificationPanel
