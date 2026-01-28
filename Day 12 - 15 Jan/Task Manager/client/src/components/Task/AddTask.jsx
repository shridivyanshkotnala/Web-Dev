import React, { useState } from 'react'
import ModalWrapper from '../ModalWrapper/ModalWrapper.jsx'
import { Dialog } from '@headlessui/react';
import { useForm } from 'react-hook-form';
import TextBox from '../Forms/Textbox.jsx'
import UserList from './AddTaskComp/UserList.jsx';
import SelectList from './AddTaskComp/SelectList.jsx';
import Textbox from '../Forms/Textbox.jsx';
import { BiImages } from 'react-icons/bi';
import Button from '../Forms/Button.jsx';

const LISTS = ["TODO", "IN PROGRESS", "COMPLETED"];
const PRIORITY = ["HIGH", "MEDIUM", "NORMAL", "LOW"];
const uploadedFileURLs=[];

const AddTask = ({open, setOpen}) => {
    const task = null; //for update task functionality
    const {register, handleSubmit, formState: { errors }} = useForm();
    const [team,setTeam] = useState(task ? task.team : []);
    const submitHandler =() =>{};

    const [stage, setStage] = useState(task ? task.stage.toUpperCase() : LISTS[0]);

    const [priority, setPriority] = useState(task ? task.priority.toUpperCase() : PRIORITY[2]);

    const [assets, setAssets] = useState([]);
    const handleSelect = (e) => {
      setAssets(e.target.files)
    };
    const [uploading, setUploading] = useState(null);

  return (
     <ModalWrapper open={open} setOpen={setOpen}>
       {/* Add Task form or content goes here */}
        <form onSubmit={handleSubmit(submitHandler)}>
            <Dialog.Title as="h2" className="text-base font-bold leading-6 text-gray-900 mb-4">
                {task ? "UPDATE TASK" : "ADD TASK"}
            </Dialog.Title>

            <div className="mt-2 flex flex-col gap-6">
              <TextBox
                label="Task Title"
                placeholder="Enter task title"
                type="text"
                name="title"
                className="w-full rounded"
                register={register("title", { required: { value: true, message: "Task title is required" } })}
                required
                error={errors.title ? errors.title.message :null} />

                <UserList setTeam={setTeam} team={team}/>

                <div className='flex gap-4'>
                  <SelectList label="Stage" lists={LISTS} selected={stage} setSelected={setStage}/>

                  <div className="w-full">
                    <Textbox 
                    placeholder="Date"
                    type="date"
                    label="Due Date"
                    name="dueDate"
                    className="w-full rounded"
                    register={register("dueDate", { required: { value: true, message: "Due date is required" } })}
                    required
                    error={errors.dueDate ? errors.dueDate.message :null}/>
                  </div>
                </div>
                <div className="flex gap-4">
                  <SelectList label="Priority" lists={PRIORITY} selected={priority} setSelected={setPriority}/>

                  <div className="w-full flex items-center justify-center mt-4">
                    <label className="flex  items-center gap-1 text-base text-ascent-2 hover:text-ascent-1 cursor-pointer my-4 " htmlFor="fileUpload">

                      <input type="file" id="fileUpload" className="hidden" onChange={(e)=> handleSelect(e)}
                      accept=".jpg, .png, .jpeg" />
                      <BiImages />
                      <span>Upload Assets</span>
                    </label>
                  </div>
                </div>

                <div className="bg-gray-50 py-6 sm:flex-row-reverse gap-4">
                  {uploading ? (
                    <span className="text-sm py-2 text-red-500">Uploading Assets</span>
                  ):(
                    <Button
                    label="Submit"
                    type="submit"
                    className="bg-blue-600 px-8 text-sm font-semibold text-white hover:bg-blue-700 sm:w-auto"/>
                  )}
                  <Button
                  type="button"
                  className="bg-white px-5 text-sm font-semibold text-gray-900 sm:w-auto"
                  label="Cancel"
                  onClick={() => setOpen(false)}/>
                </div>

            </div>
        </form>
     </ModalWrapper>
  )
}

export default AddTask
