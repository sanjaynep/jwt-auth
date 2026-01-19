import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Register from './components/register.jsx'
import Login from './components/login.jsx'
import ActivateAccount from './components/activatehtml.jsx'
import DAshboard from './components/profile.jsx';
import ProtectedRoute from "./protectedroute.jsx";
import Changepassword from './components/change_password.jsx';
import Emailbox from './components/email_form.jsx';
import New_password from './components/new_password.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/activate/:uid/:token",
    element: <ActivateAccount />,
  },
  {
    path:"/profile",
    element:(
      <ProtectedRoute>
       <DAshboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "change-password",
    element: (
      <ProtectedRoute>
        <Changepassword />
      </ProtectedRoute>
    ),
  },
  {
    path: "/reset/:uid/:token",
    element: <New_password />,
  },
  {
    path: "/resetpassword",
    element: <Emailbox/>,
  },

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)
