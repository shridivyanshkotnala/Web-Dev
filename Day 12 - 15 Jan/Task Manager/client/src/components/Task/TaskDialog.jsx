import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom';
import { Menu } from '@headlessui/react';
import { BsThreeDots } from 'react-icons/bs';
import { AiTwotoneFolderOpen } from 'react-icons/ai';
import { MdOutlineEdit, MdAdd } from 'react-icons/md';
import { HiDuplicate } from 'react-icons/hi';
import { RiDeleteBin6Fill } from 'react-icons/ri';
import AddTask from './AddTask.jsx';
import AddSubTask from './AddTaskComp/AddSubTask.jsx';
import ConfirmationDialog from './Dialogs/Dialogs.jsx';
import { UserAction } from './Dialogs/Dialogs.jsx';
const TaskDialog = ({task}) => {

  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  const navigate = useNavigate();
  const duplicateHandler = () => {};
  const deleteClicks = () => {};
  const deleteHandler = () => {}

  const items = [
    {
      label: "Open Task",
      icon: <AiTwotoneFolderOpen className='mr-2 h-5 w-5' aria-hidden='true' />,
      onClick: () => navigate(`/task/${task._id}`),
    },
    {
      label: "Edit",
      icon: <MdOutlineEdit className='mr-2 h-5 w-5' aria-hidden='true' />,
      onClick: () => setOpenEdit(true),
    },
    {
      label: "Add Sub-Task",
      icon: <MdAdd className='mr-2 h-5 w-5' aria-hidden='true' />,
      onClick: () => setOpen(true),
    },
    {
      label: "Duplicate",
      icon: <HiDuplicate className='mr-2 h-5 w-5' aria-hidden='true' />,
      onClick: () => duplicateHandler(),
    },
  ];
  
  return (
    <>
    <div>
      <Menu as="div" className="relative inline-block text-left">
        <Menu.Button className="inline-flex w-full justify-center rounded-md px-4 py-2 text-sm font-medium text-gray-600">
          <BsThreeDots/>
        </Menu.Button>

        <Menu.Items transition className="absolute p-4 right-0 mt-2 w-56 origin-top-right bg-white divide-y divide-gray-100 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 ">
          <div className="px-1 py-1 space-y-2">
            {items.map((el)=>(
              <Menu.Item key={el.label}>
                {({active})=>(
                  <button onClick={el?.onClick}
                  className={`${active ? "bg-blue-500 text-white" : "text-gray-900 "} group flex w-full items-center rounded-md px-2 py-2 text-sm`}>
                    {el?.icon}
                    {el?.label}
                  </button>
                )}
              </Menu.Item>
            ))}
          </div>
          <div className="px-1 py-1">
            <Menu.Item>
              {({active})=>(
                <button
                onClick={()=> deleteClicks()}
                className={`${active ? "bg-blue-500 text-white" : "text-red-900 "} group flex w-full items-center rounded-md px-2 py-2 text-sm`}>
                  <RiDeleteBin6Fill className='mr-2 h-5 w-5' aria-hidden='true' />
                  Delete
                </button>
              )}
            </Menu.Item>
          </div>
        </Menu.Items>
      </Menu>
    </div>

    <AddTask open={openEdit} setOpen={setOpenEdit} task={task}
    key={new Date().getTime()}/>

    <AddSubTask open={open} setOpen={setOpen} />

    <ConfirmationDialog
    open={openDialog}
    setOpen={setOpenDialog}
    onClick={deleteHandler}
    />
    </>
  )
}

export default TaskDialog





