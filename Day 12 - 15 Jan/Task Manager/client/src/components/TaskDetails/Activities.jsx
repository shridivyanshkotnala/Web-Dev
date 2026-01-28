import React, { useState } from 'react'
import { MdOutlineMessage, MdOutlineDoneAll } from 'react-icons/md';
import { FaThumbsUp, FaUser, FaBug } from 'react-icons/fa';
import { GrInProgress } from 'react-icons/gr';
import moment from 'moment';
import {Loading} from '../Loading/Loading.jsx';
import Button from '../Forms/Button.jsx';

const act_types = [
    "Started",
    "Completed",
    "In Progress",
    "Commented",
    "Bug",
    "Assigned",
];

const TASKTYPEICON = {
  commented: (
    <div className='w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center text-white'>
      <MdOutlineMessage />,
    </div>
  ),
  started: (
    <div className='w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white'>
      <FaThumbsUp size={20} />
    </div>
  ),
  assigned: (
    <div className='w-6 h-6 flex items-center justify-center rounded-full bg-gray-500 text-white'>
      <FaUser size={14} />
    </div>
  ),
  bug: (
    <div className='text-red-600'>
      <FaBug size={24} />
    </div>
  ),
  completed: (
    <div className='w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white'>
      <MdOutlineDoneAll size={24} />
    </div>
  ),
  "in progress": (
    <div className='w-8 h-8 flex items-center justify-center rounded-full bg-violet-600 text-white'>
      <GrInProgress size={16} />
    </div>
  ),
};



const Activities = ({ activity, id }) => {
    const [selected, setSelected] = useState(act_types[0]);
    const [text, setText] = useState("");
    const isLoading = false;
    
    const handleSubmit = () => {
        // Submit activity logic here
    }
    const Card = ({ item, isConnected }) => {

        
        return (
            <div className="flex space-x-4 relative">
                <div className="flex flex-col items-center flex-shrink-0 relative">
                    <div className='w-10 h-10 flex items-center justify-center z-10'>
                        {TASKTYPEICON[item?.type]}
                    </div>
                    {isConnected && (
                        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-full bg-gray-300"/>
                    )}
                </div>

                <div className="flex flex-col gap-y-1 mb-8">
                    <p className="font-semibold">{item?.by?.name}
                    </p>
                    <div className="text-gray-500 space-y-2">
                        <span className="capitalize">{item?.type} </span>
                        <span className="text-sm">{moment(item?.date).fromNow()}</span>
                    </div>
                    <div className="text-gray-700">{item?.activity}</div>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full flex gap-10 2xl:gap-20 min-h-screen px-10 py-8 bg-white shadow rounded-md justify-between overflow-y-auto">
            <div className="w-full md:w-1/2">
                <h4 className="text-gray-600 font-semibold text-lg mb-5">Activities
                </h4>
                <div className="w-full">
                    {activity?.map((act, index) => (
                        <Card key={index} item={act} isConnected={index !== activity.length - 1} />
                    ))}
                </div>
            </div>

            <div className="w-full md:w-1/3">
                <h4 className="text-gray-600 font-semibold text-lg mb-5">
                    Add Activity
                </h4>
                <div className="w-full flex flex-wrap  gap-5">
                    {act_types.map((type,index)=>(
                        <div key={type} className="flex gap-2 items-center">
                            <input type="checkbox" className="w-4 h-4"
                            checked={selected === type? true:false}
                            onChange={(e)=>setSelected(type)}/>
                            <p>{type}</p>
                        </div>
                    ))}

                    <textarea rows={10} value={text} onChange={(e)=> setText(e.target.value)}
                    placeholder='type......'
                    className="bg-white w-full mt-10 border border-gray-300 p-4 rounded-md focus:ring-2 ring-blue-500"/>

                    {isLoading ? (<Loading/>) : (<Button
                        type="button"
                        label="Submit"
                        onClick={handleSubmit}
                        className="bg-blue-600 text-white rounded-md "/>
                    )}
                </div>
            </div>

        </div>
    )
}

export default Activities
