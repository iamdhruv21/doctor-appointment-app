import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import Appointment from './pages/Appointment'
import MyAppointments from './pages/MyAppointments'
import MyProfile from './pages/MyProfile'
import Footer from './components/Footer'
import 'react-toastify/dist/ReactToastify.css';
import Verify from './pages/Verify'
import { Toaster } from "@/components/ui/sonner"

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
        <Toaster
            richColors
            toastOptions={{
                classNames: {
                    toast: "rounded-lg p-4 shadow-md",
                    success: "bg-success/10 text-success",
                    error: "bg-danger/10 text-danger",
                    warning: "bg-yellow-100 text-yellow-800",
                    info: "bg-info/10 text-info"
                },
            }}
        />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/doctors' element={<Doctors />} />
        <Route path='/doctors/:speciality' element={<Doctors />} />
        <Route path='/login' element={<Login />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/appointment/:docId' element={<Appointment />} />
        <Route path='/my-appointments' element={<MyAppointments />} />
        <Route path='/my-profile' element={<MyProfile />} />
        <Route path='/verify' element={<Verify />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App