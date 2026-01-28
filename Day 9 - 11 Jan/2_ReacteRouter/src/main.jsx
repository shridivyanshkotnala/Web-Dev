import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Layout from "./Layout.jsx"
import { createBrowserRouter } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import User from './components/User/User.jsx'
import Github, { githubLoader } from './components/Github/Github.jsx'

const router = createBrowserRouter([{
  path :"/",
  element : <Layout/>,
  children : [
    {
      path : "",
      element: <Home/>
    },
    {
      path: "about",
      element : <About/>
    },
    {
      path: "user/:userid",
      element : <User/>
    },
    {
      path: "github",
      element : <Github/>,
      loader : githubLoader
    }
  ]
}])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router ={router}/>
  </StrictMode>,
)
