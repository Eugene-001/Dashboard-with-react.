import { BarChart3, Calendar, ChevronDown, HelpCircle, LayoutDashboard, MessageSquare, Settings, ShoppingBag, Users, Zap } from 'lucide-react'
import React, { useState } from 'react'

const menuItems = [
    {
        id: "dashboard",
        icon: LayoutDashboard,
        label: "Dashboard",
        badge: "new"
    },
    {
        id: "analytics",
        icon: BarChart3,
        label: "Analytics",
        // submenu: [
        //     { id: "overview", label: "Overview"},
        //     { id: "reports", label: "Reports"},
        //     { id: "insights", label: "Insights"}
        // ],
    }, 
    {
        id: "users",
        icon: Users,
        label: "Users",
        count: "2.4K",

        // submenu: [
        //     { id: "all-users", label: "All users"},
        //     { id: "roles", label: "Roles & Permissions"},
        //     { id: "activity", label: "Activity"}
        // ]
    },

    {
        id: "ecommerce",
        icon: ShoppingBag,
        label: "E-commerce",   
    },
    {
        id: "messages",
        icon: MessageSquare,
        label: "Messages",
        badge: "12"
    },
    {
        id: "calendar",
        icon: Calendar,
        label: "Calendar",
    },
    {
        id: "settings",
        icon: Settings,
        label: "Settings",
    },
    {
        id: "help",
        icon: HelpCircle,
        label: "Help & Support",
    }

]

// COMMENT: Use local state to track which menu item is active
function Sidebar({ collapsed, onToggle, currentPage, onPageChange }) {
    // COMMENT: activeItem state — clicking a menu item sets it as active; removes hardcoded active flag
    const [activeItem, setActiveItem] = useState("dashboard");
  return (
    <div className =  {` ${collapsed ? "w-20" : "w-72"} transition duration-300 ease-in-out bg-white/80 dark:bg-slate-900/90 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col relative z-10`}>
      {/* { Logo } */}
        <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
            <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-linear-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Zap className='w-6 h-6 text-white'/>
                    </div>

                    {/* {Conditional Rendering} */}
                {!collapsed && (
                        <div>
                            <h1 className='text-xl font-bold text-slate-800 dark:text-white'>
                                Nexus
                            </h1>

                            <p className='text-xs text-slate-500 dark:text-slate-400'>
                                Admin Panel
                            </p>
                    </div>
                )}
            </div>
        </div>

        {/* {Navigation links}  */}
            <nav className='flex-1 p-4 space-y-2 overflow-y-auto'>
                {menuItems.map((item) => (
                    <div key={item.id}>
                        {/* COMMENT: onClick sets this item as active and notifies parent; active styling compares against state instead of hardcoded flag */}
                        <button onClick={() => { setActiveItem(item.id); onPageChange(item.id); }} className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${activeItem === item.id ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'} `}>
                                <div className="flex items-center space-x-3">
                                       <item.icon className='w-5 h-5'/>
                                       {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                                </div>
                                {/* COMMENT: Hide badge on collapse */}
                                {!collapsed && item.badge && (
                                    <span className="px-2 py-0.5 text-xs font-medium bg-blue-500 text-white rounded-full">{item.badge}</span>
                                )}
                                {/* COMMENT: Hide count on collapse */}
                                {!collapsed && item.count && (
                                    <span className="text-xs text-slate-400">{item.count}</span>
                                )}
                                {/* COMMENT: Hide submenu chevron on collapse */}
                                {!collapsed && item.submenu && <ChevronDown className='w-4 h-4 transition-transform' />}
                                
                                {/* <div className='ml-8 mt-2 space-y-1'>
                                    {item.submenu.map ((subitem) => {
                                        return <button>{subitem.label}</button>
                                    })}
                                </div> */}



                        </button>
                    </div>
                ))}
            </nav>


        {/* {User Profile}*/}
        <div className='p-4 border-t border-slate-200/50 dark:border-slate-700/50'>
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <img src="https://cdn-icons-png.flaticon.com/512/3541/3541871.png" alt="user" className='w-10 h-10 rounded-full ring-2 ring-blue-500'/>

                    {/* COMMENT: Hide user name/role text on collapse */}
                    {!collapsed && (
                        <div className="flex-1 min-w-0">
                            <p className='text-sm font-medium text-slate-800 dark:text-white truncate'>Eugene ADAVORE.</p>
                            <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>Administrator</p>
                        </div>
                    )}
                    </div>
        </div>

    </div>
  )
}

export default Sidebar
