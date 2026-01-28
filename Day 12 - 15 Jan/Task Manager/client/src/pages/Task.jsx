import React, {  useState } from 'react'
import { useParams } from 'react-router-dom'
import { MdGridView } from 'react-icons/md'
import { FaList } from 'react-icons/fa'
import  tasktype from '../utils/support.js' 
import { Loading } from '../components/Loading/Loading.jsx'
import Title from '../components/Task/Title.jsx'
import Button from '../components/Forms/Button.jsx'
import { IoMdAdd } from 'react-icons/io'
import Tabs from '../components/Task/Tabs.jsx'  
import TaskTitle from '../components/Task/TaskTitle.jsx'
import BoardView from '../components/Task/views/BoardView.jsx'
import ListView from '../components/Task/views/ListView.jsx'
import {tasks} from "../assets/data.js"
import AddTask from '../components/Task/AddTask.jsx'
const tabs = [
  { title : "Board View", icon : <MdGridView/>},
  { title : "List View", icon : <FaList/>},
]



function Task() {

  const params = useParams();

  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const status = params?.status || "";
  const filteredTasks = status ? tasks.filter(t => t.stage === status) : tasks;

  return loading ? (
    <div className='py-10 '><Loading/></div>
  ) : (
    <div className='w-full'>
      {/* Your task content goes here */}
      <div className='flex items-center justify-between mb-4'>
        <Title title={status ? `${status} Tasks` : "all Tasks"} />

        { !status && <Button onClick={() => setOpen(true)} label="Create Task" icon={<IoMdAdd/>} className="flex flex-row-reverse gap-1 items-center bg-blue-600 text-white rounded-md py-2 2xl:py-2.5" />}
      </div>
      
      <Tabs tabs={tabs} setSelected={setSelected} >
          {!status && (
          <div className='w-full flex justify-between  gap-4 md:gap-x-12 py-4'>
            <TaskTitle label="To Do" className={tasktype.todo}/>
            <TaskTitle label="In Progress" className={tasktype["in progress"]}/>
            <TaskTitle label="Completed" className={tasktype.completed}/>
            </div>)}

          {selected === 0 ? <BoardView tasks={filteredTasks}/> : <ListView tasks={filteredTasks}/>}
      </Tabs>
      
      <AddTask open={open} setOpen={setOpen}/> 

    </div>
  )
}

export default Task
