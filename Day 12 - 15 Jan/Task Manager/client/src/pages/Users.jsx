import React ,{useState} from 'react'
import Title from '../components/Task/Title';
import Button from '../components/Forms/Button';
import { IoMdAdd } from 'react-icons/io';
import { summary } from '../assets/data';
import { getInitials } from '../utils/getInitials.js';
import clsx from 'clsx';
import ConfirmationDialog, { UserAction } from '../components/Task/Dialogs/Dialogs.jsx';
import AddUser from '../components/User/AddUser.jsx';

function Users() {
  const [openDialog, setOpenDialog] = useState(false); 
  const [open , setOpen] = useState(false);
  const [openAction, setOpenAction] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const userActionHandler = () => {};
  const deleteHandler = () => {};

  const editClick = (user) =>{
    setSelectedUser(user);
    setOpen(true);
  }

  const deleteClick = (userId) =>{
    setSelectedUser(userId);
    setOpenDialog(true);
  }
  const TableHeader = () => (
    <thead className='border-b border-gray-300'>
      <tr className='text-black text-left'>
        <th className='py-2'>Full Name</th>
        <th className='py-2'>Title</th>
        <th className='py-2'>Email</th>
        <th className='py-2'>Role</th>
        <th className='py-2'>Active</th>
      </tr>
    </thead>
  );

  const TableRow = ({user}) => (
     <tr className='border-b border-gray-200 text-gray-600 hover:bg-gray-400/10'>
      <td className='p-2'>
        <div className='flex items-center gap-3'>
          <div className='w-9 h-9 rounded-full text-white flex items-center justify-center text-sm bg-blue-700'>
            <span className='text-xs md:text-sm text-center'>
              {getInitials(user.name)}
            </span>
          </div>
          {user.name}
        </div>
      </td>

      <td className='p-2'>{user.title}</td>
      <td className='p-2'>{user.email || "user.emal.com"}</td>
      <td className='p-2'>{user.role}</td>

      <td>
        <button
          // onClick={() => userStatusClick(user)}
          className={clsx(
            "w-fit px-4 py-1 rounded-full",
            user?.isActive ? "bg-blue-200" : "bg-yellow-100"
          )}
        >
          {user?.isActive ? "Active" : "Disabled"}
        </button>
      </td>
      <td className='p-2 flex gap-4 justify-end'>
        <Button
          className='text-blue-600 hover:text-blue-500 font-semibold sm:px-0'
          label='Edit'
          type='button'
          onClick={() => editClick(user)}
        />

        <Button
          className='text-red-700 hover:text-red-500 font-semibold sm:px-0'
          label='Delete'
          type='button'
          onClick={() => deleteClick(user?._id)}
        />
      </td>

</tr>
  );
  return (<>
    <div className = "w-full md:px-1 px-0 mb-6">
      <div className='flex items-center justify-between mb-8'>
        <Title title="Team Management"/>
        <Button label="Add Team Member"
        icon={<IoMdAdd className='text-lg'/>}
        className="flex flex-row-reverse gap-1 items-center bg-blue-600 text-white rounded-lg"
        onClick={()=>setOpen(true)}/>
      </div>

      <div className=' bg-white px-2 pt-4 pb-9 md:px-4  shadow-md rounded '>
                <table className='w-full overflow-x-auto'>
                    <TableHeader />
                    <tbody>
                        {summary.users?.map((user, id) => (
                            <TableRow key={id} user={user} />
                        ))}
                    </tbody>
                </table>

            </div>
    </div>

    <AddUser open={open} setOpen={setOpen} userData={selectedUser} key={new Date().getTime().toString()}/>              

    <ConfirmationDialog open={openDialog} setOpen={setOpenDialog} onClick={deleteHandler} />

    <UserAction open={openAction} setOpen={setOpenAction} onClick={userActionHandler}/>

    </>
  )
}

export default Users
