
import { Suspense } from 'react'
import './App.css'
import CountCard from './Components/CountCard'
import Navbar from './Components/Navbar'
import TicketsCards from './Components/TicketsCards'
import IssuesManage from './Components/IssuesManage'
import { ToastContainer } from 'react-toastify';
import Footer from './Components/Footer'


const fetchData = async () => {
  const res = await fetch('/data.json')
  return res.json()
}

function App() {

  const fetchPromise = fetchData()

  return (
    <>
      <Navbar></Navbar>
      <Suspense fallback={ <div className="flex justify-center items-center h-screen">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-t-transparent border-purple-500 rounded-full animate-spin"></div>
        
      </div>
    </div>}>
        <IssuesManage fetchPromise={fetchPromise}>
      </IssuesManage>
      </Suspense>
      <Footer></Footer>
    </>
  )
}

export default App
