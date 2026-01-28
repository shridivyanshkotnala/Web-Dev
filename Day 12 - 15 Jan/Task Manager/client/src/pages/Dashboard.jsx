import React from 'react'
import { summary } from '../assets/data';
import { FaNewspaper, FaArrowsToDot } from 'react-icons/fa6';
import { MdAdminPanelSettings } from 'react-icons/md';
import { LuClipboardPenLine } from 'react-icons/lu';
import clsx from 'clsx';
import Chart from '../components/Dashboard/Chart.jsx';
import TaskTable from '../components/Dashboard/TaskTable.jsx';
import UserInfoTable from '../components/Dashboard/UserInfoTable.jsx';

const Card = ({icon,bg,label,count})=>{
  return(
    <div className='w-full h-32 bg-white p-5 shadow-md rounded-md flex items-center justify-between'>
      <div className='h-full flex flex-1 flex-col justify-between'>
        <p className='text-base text-gray-600'>{label}</p>
        <span className='text-2xl font-semibold'>{count}</span>
        <span className='text-sm text-gray-400'>{"110 last month"}</span>
      </div>
      <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center text-white",bg)}>
        {icon}
      </div>
      
    </div>
  )
}

function Dashboard() {
    
    const totals = summary?.tasks || {};
    const stats = [
    {
      _id: "1",
      label: "TOTAL TASK",
      total: summary?.totalTasks || 0,
      icon: <FaNewspaper />,
      bg: "bg-[#1d4ed8]",
    },
    {
      _id: "2",
      label: "COMPLTED TASK",
      total: totals["completed"] || 0,
      icon: <MdAdminPanelSettings />,
      bg: "bg-[#0f766e]",
    },
    {
      _id: "3",
      label: "TASK IN PROGRESS ",
      total: totals["in progress"] || 0,
      icon: <LuClipboardPenLine />,
      bg: "bg-[#f59e0b]",
    },
    {
      _id: "4",
      label: "TODOS",
      total: totals["todo"],
      icon: <FaArrowsToDot />,
      bg: "bg-[#be185d]" || 0,
    },
  ];

  return (
    <div className='h-full py-4'>
      <div className='grid grid-cols-1 md:grid-cols-4 gap-5'>
        {stats.map(({icon,bg,label,total}, index)=>(
          <Card key={index} icon={icon} bg={bg} label={label} count={total} />
        ))}
      </div>
      <div className='w-full bg-white my-16 bg-white p-4 rounded shadow-sm'>
        <h4 className='text-xl text-gray-600 font-semibold mb-6'>Chart By Priority</h4>
        <Chart/>
      </div>
      {/* Bottom part of dashboard */}
      <div className='w-full flex flex-col md:flex-row gap-4 2xl:gap-10 py-8'>
        {/* left part */}
        
          <TaskTable tasks={summary.last10Task} />
        
        
        {/* right part */}
          <UserInfoTable users={summary.users} />
      </div>
      
    </div>
  )
}

export default Dashboard
