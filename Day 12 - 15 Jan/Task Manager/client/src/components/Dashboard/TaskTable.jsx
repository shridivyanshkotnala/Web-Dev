import clsx from 'clsx'
import React from 'react'
import { MdKeyboardArrowDown, MdKeyboardArrowUp, MdKeyboardDoubleArrowUp } from 'react-icons/md'
import tasktype, { bgs, priority } from '../../utils/support.js'
import UserInfoListView from './UserInfoListView.jsx'
import moment from 'moment'

const TaskTable = ({tasks}) => {

    const icons = {
        high: <MdKeyboardDoubleArrowUp/>,
        medium: <MdKeyboardArrowUp/>,
        low: <MdKeyboardArrowDown/>
    }


    const TableHeader =() =>(
        <thead className='border-b border-gray-300'>
            <tr className='text-left text-black'>
                <th className='py-2'>Task Title</th>
                <th className='py-2'>Priority</th>
                <th className='py-2'>Team</th>
                <th className='py-2 hidden md:block'>Created At</th>
            </tr>
        </thead>
    )

    const TableRow=({task})=>(
        <tr className="border-b border-gray-300 text-gray-600 hover:bg-gray-300/10">

            <td className='py-2'>

                <div className='flex gap-2 items-center'>
                    <div
                    className={clsx("w-4 h-4 rounded-full",tasktype[task.stage])}/>

                    <p className='text-base text-black'>{task.title}</p>
                </div>

            </td>
            <td className="py-2">
                <div className="flex gap-1 items-center">
                    <span className={clsx("text-lg", priority[task.priority])}>{icons[task.priority]}</span>
                    <span className="capitalize">{task.priority}</span>
                </div>
            </td>
            <td className='py-2'>
                <div className='flex relative'>
                    {task.team?.map((member, index) => (
                        <div key={index} className={clsx("w-7 h-7 rounded-full text-white flex items-center justify-center text-sm -mr-1 relative",bgs[index % bgs.length])} >

                            <UserInfoListView user={member}/>
                        </div>
                    ))}

                    
                </div>
            </td>
            <td className='py-2 hidden md:block'>
                <span className ="text-base text-gray-600">
                    {moment(task.createdAt).fromNow()}
                </span>
            </td>

        </tr>
    )
  return (
    <>
    <div className='w-full md:w-2/3 bg-white px-2 md:px-4 py-4 shadow-md rounded overflow-visible'>
    <table className='w-full'>
        <TableHeader/>
        <tbody>
            {tasks?.map((task,id) =>(
                <TableRow key={id} task={task}/>
            ))}
        </tbody>
    </table>

    </div>
    </>
  )
}

export default TaskTable
