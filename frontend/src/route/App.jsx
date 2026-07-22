import AppFooter from "../components/footerBody"
import AppHead from "../components/Head_Nav"
import {Outlet} from "react-router-dom"


function App() {
  return(
    <>
     <AppHead />
     <Outlet />
     <AppFooter />
    </>
  )
}

export default App
