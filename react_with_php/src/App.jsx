import Confirm_dlete from "./component/Confirm_dlete"
import Edit from "./component/Edit"
import Get from "./component/Get"
import Post from "./component/Post"
import {createBrowserRouter ,RouterProvider} from 'react-router-dom'
function App() {
  const route = createBrowserRouter([
    {
      path:"/add-user",
      element: <Post/>
    },
     {
      path:"/",
      element: <Get/>
    },
     {
      path:"/edit-user/:id",
      element: <Edit/>
    },
    {
      path: "/dlete-confirm-user/:id",
      element:<Confirm_dlete/>
    },
    {
     path:"/dlete-user/:id",
     element: <Confirm_dlete/>
    }
  ])
  return (
   <>
     <RouterProvider router={route}/>
   </>
  )
}

export default App
