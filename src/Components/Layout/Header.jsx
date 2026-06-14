import React from 'react'
import { Menu, Search, Filter, Plus, Sun ,Bell, Settings, ChevronDown} from 'lucide-react'

// COMMENT: Accept onToggle prop so the menu button can collapse/expand sidebar
function Header({ onToggle }) {
  return (
    <div className='bg-white/80 dark:bg-slate-900/90 bckdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 px-6 py-4'>
     
     <div className="flex items-center justify-between">
        {/* {Left side} */}
          <div className="flex items-center space-x-4">
            {/* COMMENT: onClick={onToggle} — clicking hamburger toggles sidebar collapse */}
            <button onClick={onToggle} className='p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'>
              {/* {Menu Icon} */}
              <Menu className='w-5 h-5'/>
            </button>

            <div className="hidden md:block">
              <h1 className='text-xl font-black text-slate-800 dark:text-white'>
                Dashboard
              </h1>
              <p className='text-slate-800 dark:text-slate-400'>
                Welcome back, Eugene! What would you like to see today..?
              </p>
            </div>


          </div>

        {/* {Center side} */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative flex items-center gap-2">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2"/>
              <input type="text" placeholder='What are you looking for..?' className='w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'/>

              <button className='absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'>
                <Filter />
              </button>
            </div>
          </div>

        {/* {Right side} */}

          <div className="right flex items-center space-x-2">

                <button className="hidden lg:flex items-center space-x-2 py-2 px-4 bg-linear-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
                  <Plus className='w-4 h-4' />
                  <span className='text-sm font-medium'>New</span>
                </button>

                <button className='p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'>
                  <Sun className="w-4 h-4" />
                </button>

                <button className='relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'>
                  <Bell className="w-5 h-5" />
                  <span className='absolute -top-1 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center'>3</span>
                </button>

                <button className='relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'>
                  <Settings className='w-5 h-5'/>
                </button>

                 {/* {User Profile...!} */}

                 <div className="flex items-center space-x-3 pl-3 border-l border-slate-200 dark:border-slate-700">
                    <img src="https://cdn-icons-png.flaticon.com/512/3541/3541871.png" alt="user" className='w-8 h-8 rounded-full ring-2 ring-blue-500' />
                     <div>
                      <p className='text-sm font-medium text-slate-800 dark:text-white truncate'>Eugene ADAVORE.</p>
                      <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>Administrator</p>
                     
                    </div>  
                     <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400"/>       
                 </div>



            </div>
            
          </div>



    </div>
  )
}

export default Header
