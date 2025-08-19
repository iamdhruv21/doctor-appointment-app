import { useContext } from 'react'
import { DoctorContext } from './context/DoctorContext';
import { AdminContext } from './context/AdminContext';
import { Route, Routes } from 'react-router-dom'
import { Toaster } from "@/components/ui/sonner"
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Admin/Dashboard';
import AllAppointments from './pages/Admin/AllAppointments';
import AddDoctor from './pages/Admin/AddDoctor';
import DoctorsList from './pages/Admin/DoctorsList';
import Login from './pages/Login';
import DoctorAppointments from './pages/Doctor/DoctorAppointments';
import DoctorDashboard from './pages/Doctor/DoctorDashboard';
import DoctorProfile from './pages/Doctor/DoctorProfile';

const App = () => {

  const { dToken } = useContext(DoctorContext)
  const { aToken } = useContext(AdminContext)

  return dToken || aToken ? (
    <div className='bg-[#F8F9FD]'>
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
      <div className='flex items-start'>
        <Sidebar />
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/all-appointments' element={<AllAppointments />} />
          <Route path='/add-doctor' element={<AddDoctor />} />
          <Route path='/doctor-list' element={<DoctorsList />} />
          <Route path='/doctor-dashboard' element={<DoctorDashboard />} />
          <Route path='/doctor-appointments' element={<DoctorAppointments />} />
          <Route path='/doctor-profile' element={<DoctorProfile />} />
        </Routes>
      </div>
    </div>
  ) : (
    <>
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
      <Login />
    </>
  )
}

export default App