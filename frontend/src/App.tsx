import { BrowserRouter, Route, Routes } from "react-router-dom"
import GuestHome from "./pages/Home/GuestHome"
import GuestNavbar from "./components/Navbar/GuestNavbar"

const App = () => {
  return (
    <BrowserRouter>
    <GuestNavbar />
    <Routes>
      <Route path="/" element = {<GuestHome />} />
    </Routes>
      
    </BrowserRouter>
  )
}

export default App