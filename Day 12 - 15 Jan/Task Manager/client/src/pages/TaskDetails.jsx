import React, { useState } from 'react'
import { MdKeyboardArrowUp, MdKeyboardDoubleArrowUp, MdKeyboardArrowDown, MdOutlineMessage, MdOutlineDoneAll, MdTaskAlt } from 'react-icons/md';
import { FaTasks, FaThumbsUp, FaUser, FaBug } from 'react-icons/fa';
import { RxActivityLog } from 'react-icons/rx';
import { GrInProgress } from 'react-icons/gr';
import { useParams } from 'react-router-dom';
import { tasks } from '../assets/data.js';
import Tabs from '../components/Task/Tabs.jsx';
import clsx from 'clsx';
import tasktype, { priority } from '../utils/support.js';
import { getInitials } from '../utils/getInitials.js';
import Activities from '../components/TaskDetails/Activities.jsx';


const assets = [
  "https://images.pexels.com/photos/2418664/pexels-photo-2418664.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.pexels.com/photos/8797307/pexels-photo-8797307.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.pexels.com/photos/2534523/pexels-photo-2534523.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.pexels.com/photos/804049/pexels-photo-804049.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
];

const ICONS = {
  high: <MdKeyboardDoubleArrowUp />,
  medium: <MdKeyboardArrowUp />,
  low: <MdKeyboardArrowDown />,
};

const bgColor = {
  high: "bg-red-200",
  medium: "bg-yellow-200",
  low: "bg-blue-200",
};


const TABS = [
  { title: "Task Detail", icon: <FaTasks /> },
  { title: "Activities/Timeline", icon: <RxActivityLog /> },
];


function TaskDetails() {
  const { id } = useParams();
  const [selected, setSelected] = useState(0);
  const task = tasks[3];
  return (
    <div className='w-full flex flex-col gap-3 mb-4 overflow-y-hidden'>
      <h1 className='text-2xl text-gray-600 font-bold'>{task.title}</h1>

      <Tabs tabs={TABS} setSelected={setSelected} />
      {selected === 0 ? <>
        <div className="w-full flex flex-col md:flex-row gap-5 2xl:gap-8 bg-white shadow-md p-8 overflow-y-auto ">
          {/* left side */}
          <div className=" w-full md:w-1/2 space-y-8">

            {/* Priority Label of task */}
            <div className="flex items-center gap-5">
              <div className={clsx("flex gap-1 items-center text-base font-semibold px-3 py-1 rounded-full", priority[task?.priority], bgColor[task?.priority])}>
                <span className='
              text-lg'>{ICONS[task?.priority]}</span>
                <span className="uppercase">{task?.priority}</span>
              </div>

              <div className={clsx("flex items-center gap-2")}>
                <div className={clsx("w-4 h-4 rounded-full", tasktype[task?.stage])} />
                <span className='text-black uppercase'>{task?.stage}</span>
              </div>
            </div>

            <p className='text-gray-500'>Created At : {new Date(task?.date).toDateString()}
            </p>

            <div className="flex items-center gap-8 p-4 border-y border-gray-200">
              <div className="space-x-2">
                <span className='font-semibold'>Assets :</span>
                <span>{task?.assets?.length}</span>
              </div>
              <span className='text-gray-400'>|</span>
              <div className='space-x-2'>
                <span className='font-semibold'>Sub-Task :</span>
                <span>{task?.subTasks?.length}</span>
              </div>
            </div>

            {/* Team Members involved */}

            <div className="space-y-4 py-6">
              <p className="text-gray-600 font-semibold text-sm">TASK TEAM</p>

              <div className='space-y-3'>
                {task?.team?.map((member, index) => (
                  <div key={index} className='flex gap-4 py-2 items-center border-t border-gray-200'>
                    <div className="w-10 h-10 rounded-full text-white flex items-center justify-center text-sm -mr-1 bg-blue-600">
                      <span className="text-center">{getInitials(member?.name)}</span>
                    </div>

                    <div>
                      <p className='text-lg font-semibold'>{member?.name}</p>
                      <span className='text-gray-500'>{member?.title}</span>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* SubTask */}
            <div className="space-y-4 py-6">
              <p className="text-gray-500 font-semibold text-sm">
                SUB-TASKS
              </p>
              <div className="space-y-8">
                {task?.subTasks?.map((el, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-violet-50-200">
                      <MdTaskAlt size={26}
                        className='text-violet-600' />
                    </div>
                    <div className="space-y-1">
                      <div className="flex gap-2 items-center">
                        <span className="text-sm text-gray-500">
                          {new Date(el?.date).toDateString()}
                        </span>
                        <span className="px-2 py-0.5 text-center text-sm rounded-full bg-violet-100 text-violet-700 font-semibold">{el?.tag}</span>
                      </div>
                      <p className='text-gray-600 font-semibold'>{el?.title}</p>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </div>


          {/* right side */}
          <div className="w-full md:w-1/2 space-y-8">
              <p className="text-lg font-semibold">
                Assets
              </p>

              <div className="w-full grid grid-cols-2 gap-4">
                {task?.assets?.map((asset, index) =>(
                  <img key={index} src={asset} alt={task?.title} className="w-full rounded h-28 md:h-36 2xl:h-52 cursor-pointer trasistion-all duration-700 hover:scale-125 hover:z-50"/> 
                ))}
              </div>
          </div>

        </div>
      </> : <> <Activities activity={task?.activities} id={id}/></>}
    </div>
  )
}

export default TaskDetails
