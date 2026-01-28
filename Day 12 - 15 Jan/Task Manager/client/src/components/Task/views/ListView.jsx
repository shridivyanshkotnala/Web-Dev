import React, { useState } from 'react'
import clsx from 'clsx'
import { MdKeyboardArrowDown, MdKeyboardArrowUp, MdKeyboardDoubleArrowUp } from 'react-icons/md'
import tasktype from '../../../utils/support'
import { priority, bgs } from '../../../utils/support'
import moment from 'moment'
import UserInfoListView from '../../Dashboard/UserInfoListView.jsx'
import { formatDate } from '../../../utils/dataFunction.js'
import { BiMessageAltDetail } from 'react-icons/bi'
import { MdAttachFile, MdList } from 'react-icons/md'
import Button from '../../Forms/Button.jsx'
import ConfirmationDialog from '../Dialogs/Dialogs.jsx'

const icons = {
    high: <MdKeyboardDoubleArrowUp />,
    medium: <MdKeyboardArrowUp />,
    low: <MdKeyboardArrowDown />
}

const ListView = ({ tasks }) => {
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const deleteClicks = (taskId) => {
        setSelectedTask(taskId);
        setOpenDialog(true);
    }
    const deleteHandler = () => {}
    
    const TableHeader = () => (
        <thead className='border-b border-gray-300'>
            <tr className='text-left text-black'>
                <th className='py-2'>Task Title</th>
                <th className='py-2'>Priority</th>
                <th className='py-2 line-clamp-1'>Created At</th>
                <th className='py-2'>Assets</th>
                <th className='py-2'>Team</th>
            </tr>
        </thead>
    )

    const TableRow = ({ task }) => (
        <tr className="border-b border-gray-300 text-gray-600 hover:bg-gray-300/10">

            <td className='py-2'>

                <div className='flex gap-2 items-center'>
                    <div
                        className={clsx("w-4 h-4 rounded-full", tasktype[task.stage])} />

                    <p className='w-full line-clamp-2 text-base text-black'>{task.title}</p>
                </div>

            </td>

            <td className="py-2">
                <div className="flex gap-1 items-center">
                    <span className={clsx("text-lg", priority[task.priority])}>{icons[task.priority]}</span>
                    <span className="capitalize line-clamp-1">{task.priority}</span>
                </div>
            </td>

            <td className='py-2'>
                <span className="text-base text-gray-600">
                    {formatDate(new Date(task.date))}
                </span>
            </td>

            <td className='py-2'>
            <div className='flex items-center gap-3'>
                <div className='flex gap-1 items-center text-sm text-gray-600'>
                    <BiMessageAltDetail />
                    <span>{task?.activities?.length}</span>
                </div>
                <div className="flex gap-1 items-center text-sm text-gray-600">
                    <MdAttachFile />
                    <span>{task?.assets?.length}</span>
                </div>
                <div className="flex gap-1 items-center text-sm text-gray-600">
                    <MdList />
                    <span>0/{task?.subTasks?.length}</span>
                </div>
            </div>
            </td>

            <td className='py-2'>
                <div className='flex relative'>
                    {task.team?.map((member, index) => (
                        <div key={index} className={clsx("w-7 h-7 rounded-full text-white flex items-center justify-center text-sm -mr-1 relative", bgs[index % bgs.length])} >

                            <UserInfoListView user={member} />
                        </div>
                    ))}

                </div>
            </td>

            <td className='py-2 flex gap-2 md:gap-4 justify-end'>

                <Button className="text-blue-600 hover:text-blue-500 sm:px-0 text-sm md:text-base" label="Edit" type="button"/>
                
                <Button className="text-red-700 hover:text-red-500 sm:px-0 text-sm md:text-base" label="Delete" type="button"
                onClick={()=>deleteClicks(task._id)}/>
            </td>


        </tr>
    )


    return (
        <>
            <div className=' bg-white px-2 pt-4 pb-9 md:px-4  shadow-md rounded '>
                <table className='w-full overflow-x-auto'>
                    <TableHeader />
                    <tbody>
                        {tasks?.map((task, id) => (
                            <TableRow key={id} task={task} />
                        ))}
                    </tbody>
                </table>

            </div>

            <ConfirmationDialog
            open={openDialog}
            setOpen={setOpenDialog}
            onClick={deleteHandler}
            />
        </>
    )
}

export default ListView
