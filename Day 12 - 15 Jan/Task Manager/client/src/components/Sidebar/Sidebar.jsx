import React from 'react'
import { MdDashboard, MdTaskAlt, MdOutlinePendingActions, MdOutlinePlaylistAddCheck, MdOutlineAddTask, MdSettings } from 'react-icons/md';
import { FaTasks, FaUsers, FaTrashAlt } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { setSidebarOpen } from '../../Redux/Slices/authSlice';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { Link } from 'react-router-dom';

const linkData = [  
    {label: "Dashboard", link: "dashboard", icon : <MdDashboard/>},
    {label:"Tasks" , link:"tasks", icon : <FaTasks/>},
    {label:"Completed", link:"completed/completed", icon: <MdTaskAlt/>},
    {label:"In Progress", link:"in-progress/in-progress", icon: <MdOutlinePendingActions/>},
    {label: "To Do", link:"todo/todo", icon: <MdOutlinePlaylistAddCheck/>},
    {label: "Team", link:"team", icon: <FaUsers/>},
    {label: "Trash", link:"trashed", icon: <FaTrashAlt/>},
];

const Sidebar  = () =>{
    const {user} = useSelector((state) => state.auth); // Replace with actual user authentication logic

    const dispatch = useDispatch();
    const location = useLocation();

    const path = location.pathname.split("/")[1];

    const sidebarLinks = user?.role === "admin" ? linkData : linkData.slice(0,5) // Non-admin users see only first 5 links and admin only can see trash link

    const closeSidebar = () =>{
        dispatch(setSidebarOpen(false));
    };

    const NavLink = ({el})=>{

        return(
            <Link 
            to = {el.link}
            onClick={closeSidebar}
            className={clsx("w-full lg:w-3/4 flex gap-2 px-3 py-2 rounded-full items-center text-gray-800 text-base hover:bg-blue-400", path===el.link.split("/")[0] ? "bg-blue-700 text-white" : "")}>
                {el.icon}
                <span>{el.label}</span>
            </Link>
        );
    }

    return(
        <> 
           <div className='w-full h-full flex flex-col gap-6 p-5'>

            <h1 className='flex gap-1 items-center'>
                <p className='bg-blue-600 p-2 rounded-full'>
                    <MdOutlineAddTask className="text-white text-2xl font-black"/>
                </p>
                <span className='text-2xl font-bold text-black'>
                    TaskMe
                </span>
            </h1>
            <div className = "flex-1 flex flex-col gap-y-5 py-8">
                {
                    sidebarLinks.map((link)=>(
                        <NavLink el={link} key={link.label} />
                    ))
                }
            </div>
            <div>
                <button className='w-full flex gap-2 p-2 items-center text-lg text-gray-800'>
                    <MdSettings/>
                    <span>Settings</span>
                </button>
            </div>
            </div> 
            
        </>
    );
}
export default Sidebar
