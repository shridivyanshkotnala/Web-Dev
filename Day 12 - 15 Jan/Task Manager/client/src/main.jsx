
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import { createBrowserRouter } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import TaskDetails from './pages/TaskDetails.jsx'
import Users from './pages/Users.jsx'
import Trash from './pages/Trash.jsx'
import Task from './pages/Task.jsx'
import Login from './pages/Login.jsx'
import ProtectedLayout from './layout/ProtectedLayout.jsx'
import { Provider } from 'react-redux'
import { store } from './Redux/store.js'


const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />
  },
  {
    element: <ProtectedLayout />,
    children: [
      {path : "/", element: <Dashboard />},
      {path : "/dashboard", element: <Dashboard />},
      {path : "/tasks", element: <Task />},
      {path : "/completed/:status", element: <Task />},
      {path : "/in-progress/:status", element: <Task />},
      {path : "/todo/:status", element: <Task />},
      {path : "/task/:id" , element: <TaskDetails />},
      {path : "/team",element: <Users /> },
      {path : "/trashed", element: <Trash /> }
    ]
  }
]
)

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router = {router}/>
  </Provider>
)
