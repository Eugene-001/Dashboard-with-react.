import React, { useState } from 'react'
import Sidebar from './Components/Layout/Sidebar'
import Header from './Components/Layout/Header'
import Dashboard from './Components/Dashboard/Dashboard';

function App() {

    const [sideBarCollapsed, setSideBarCollapsed] = useState(false);
    const [currentPage, setCurrentPage] = useState("Dashboard"); 


  return (
  <div className='min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500'>
      
      <div className="flex h-screen overflow-hidden">

          <Sidebar collapsed = {sideBarCollapsed} 
          onToggle={() => setSideBarCollapsed(!sideBarCollapsed)}
          currentPage={() => {currentPage}}
          onPageChange = {setCurrentPage}/>

          <div className='flex-1 flex flex-col overflow-hidden'>
            {/* COMMENT: Pass onToggle to Header so clicking the hamburger toggles sidebar collapse/expand */}
            <Header onToggle={() => setSideBarCollapsed(!sideBarCollapsed)} />

            <main className='flex-1 overflow-y-auto bg-transparent'>
              <div className='p-6 space-y-6'>
                  {currentPage === "Dashboard" && <Dashboard />}
              </div>
            </main>
           
          </div>


    


      </div>

    </div>
  )
}

export default App
