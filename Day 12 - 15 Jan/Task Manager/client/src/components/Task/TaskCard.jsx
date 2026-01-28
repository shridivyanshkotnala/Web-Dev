import clsx from 'clsx'
import React ,{useState} from 'react'
import { MdAttachFile, MdKey, MdKeyboardArrowDown, MdKeyboardArrowUp, MdKeyboardDoubleArrowUp, MdList } from 'react-icons/md'
import tasktype, { bgs, priority } from '../../utils/support'
import { useSelector } from 'react-redux'
import TaskDialog from './TaskDialog.jsx'
import { formatDate } from '../../utils/dataFunction.js'
import { BiMessageAltDetail } from 'react-icons/bi' 
import UserInfoListView from '../Dashboard/UserInfoListView.jsx'
import { IoMdAdd } from 'react-icons/io'
import AddSubTask from './AddTaskComp/AddSubTask.jsx'


const icons = {
    high : <MdKeyboardDoubleArrowUp/>,
    medium : <MdKeyboardArrowUp/>,
    low : <MdKeyboardArrowDown/>
}

const TaskCard = ({task}) => {
    const user = useSelector((state) => state.auth.user);
    const [open, setOpen] = useState(false);  
  return (
    <>
    <div className="w-full h-fit bg-white shadow-md p-4 rounded">
        <div className="flex justify-between w-full">
            <div className={clsx("flex flex-1 gap-1 items-center text-sm font-medium",priority[task?.priority])}>
            <span>{icons[task?.priority]}</span>
            <span>{task?.priority} Priority</span>
            </div>
            {(user?.isAdmin || user?.role === 'admin') && (<TaskDialog task={task}/>) }
        </div>

        <>
        <div className='flex items-center gap-2'>
            <div className={clsx("w-4 h-4 rounded-full", tasktype[task?.stage])}/>
                <h4>
                    {task?.title}
                </h4>
        </div>
        <span className='text-sm text-gray-600'>{formatDate(new Date(task?.date))}</span>
        </>

        <div className='w-full border-t border-gray-200 my-2'/>
        <div className="flex justify-between items-center mb-2">
            <div className='flex items-center gap-3'>
                <div className='flex gap-1 items-center text-sm text-gray-600'>
                    <BiMessageAltDetail/>
                    <span>{task?.activities?.length}</span>
                </div>
                <div className="flex gap-1 items-center text-sm text-gray-600">
                    <MdAttachFile/>
                    <span>{task?.assets?.length}</span>
                </div>
                <div className="flex gap-1 items-center text-sm text-gray-600">
                    <MdList/>
                    <span>0/{task?.subTasks?.length}</span>
                </div>
            </div>

            {/* Mapping the team members */}
            <div className="flex flex-row-reverse">
                {task?.team?.map((member, index)=>(
                    <div key={index} className ={clsx("w-7 h-7 rounded-full text-white flex items-center justify-center text-sm -mr-1", bgs[index % bgs?.length])}>
                        <UserInfoListView user={member}/>
                    </div>
                ))}
            </div>
        </div>
        
        {/* SubTodos Display */}
        {task.subTasks?.length > 0 ? (
            <div className='py-4 border-t border-gray-200'>
                <h5 className='text-base line-clamp-1 text-black'>
                    {task?.subTasks[0]?.title}
                </h5>

                <div className="p-4 space-x-8">
                    <span className="text-sm text-gray-600">
                        {formatDate(new Date(task?.subTasks[0]?.date))}
                    </span>
                    <span className='bg-blue-600/10 px-3 py-1 rounded-full text-blue-700 font-medium'>
                        {task?.subTasks[0]?.tag}
                    </span>
                </div>
            </div>

        ):(<>
        <div className="py-4 border-t border-gray-200">
            <span className='text-gray-500'>No SubTask Mentioned</span>
        </div>
        </>)}

        {/* subtask editable by admin */}

        <div className='w-full pb-2'>
            <button
            onClick={()=> setOpen(true)}
            disabled ={user?.role === "admin" ? false :true}
            className="w-full flex gap-4 items-center text-sm text-gray-500 font-semibold disabled:cursor-not-allowed disabled:text-gray-300">
                <IoMdAdd className="text-lg" />
                <span>Add Subtask</span>
            </button>
        </div>
    </div>
    
    <AddSubTask open={open} setOpen={setOpen} id={task?._id}/>
    </>
  )
}

export default TaskCard
