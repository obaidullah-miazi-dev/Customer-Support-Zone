
import { Suspense } from 'react'
import './App.css'
import CountCard from './Components/CountCard'
import Navbar from './Components/Navbar'
import TicketsCards from './Components/TicketsCards'
import IssuesManage from './Components/IssuesManage'
import { ToastContainer } from 'react-toastify';


const fetchData = async () => {
  const res = await fetch('/data.json')
  return res.json()
}

function App() {

  const fetchPromise = fetchData()

  return (
    <>
      <Navbar></Navbar>
      <Suspense fallback={<p>loading data....</p>}>
        <IssuesManage fetchPromise={fetchPromise}>
      </IssuesManage>
      </Suspense>
    </>
  )
}

export default App
