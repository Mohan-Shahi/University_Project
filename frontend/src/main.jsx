import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './route/App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPage from './route/LandingPage.jsx';
import SearchResult from './route/SearchReasult.jsx';
import ListRoom from './route/ListRoom.jsx';
import HelpSection from './route/HelpSection.jsx';
import SpecificRoomDetail from './route/SpecificRoomDetail.jsx';

const router = createBrowserRouter([
  {
    path:"/",
    element:<App />,
    children:[
      {
      path:"/",
      element:<LandingPage />
    },
    {
      path:"/search",
      element:<SearchResult />
    },
    {
      path:"/listing",
      element:< ListRoom/>
    },
    {
      path:"/help",
      element:<HelpSection />
    },
    {
      path:"/roomDetail",
      element:<SpecificRoomDetail />
    },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
