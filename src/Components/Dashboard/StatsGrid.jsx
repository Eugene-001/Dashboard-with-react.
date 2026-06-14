import { ArrowRight, DollarSign, Users, ShoppingCart, TrendingUp } from 'lucide-react'
import React from 'react'

const stats = [
    { id: 1, title: "Total Revenue", value: "$48,250", change: "+12.5%", vsLast: "vs last month", color: "bg-blue-500", icon: DollarSign, progress: 75 },
    { id: 2, title: "Active Users", value: "2,840", change: "+8.2%", vsLast: "vs last month", color: "bg-blue-500", icon: Users, progress: 60 },
    { id: 3, title: "Orders", value: "1,420", change: "+23.1%", vsLast: "vs last month", color: "bg-blue-500", icon: ShoppingCart, progress: 85 },
    { id: 4, title: "Conversion Rate", value: "3.24%", change: "+4.3%", vsLast: "vs last month", color: "bg-blue-500", icon: TrendingUp, progress: 45 },
]

function StatsGrid() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'>

        {stats.map((stat) => (
            <div key={stat.id} className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700 hover:shadow-sm hover:shadow-slate-200/20 dark:hover:shadow-slate-600/20 transition-all duration-300 group'>

            <div className='flex items-start justify-between'>

                 <div className='flex-1'>

                        <p className='text-sm font-medium text-slate-600 dark:text-slate-400 mb-2'>
                            {stat.title}
                        </p>

                        <p className='text-3xl font-bold text-slate-800 dark:text-white mb-4'>
                            {stat.value}
                        </p>

                        <div className='flex items-center space-x-2'>
                            <ArrowRight className='w-4 h-4 text-green-500'/>

                            <span className='text-sm font-medium text-green-600'>{stat.change}</span>

                            <span className='text-sm text-slate-500 dark:text-slate-400'> 
                                {stat.vsLast}
                            </span>
                        </div>

                 </div>

                 <div className={`p-3 rounded-xl group-hover:scale-110 transition-all duration-200 ${stat.color}`}>

                    <stat.icon className='w-6 h-6 text-white'/>

                 </div>

            </div>

            <div className='mt-4 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden'>
                <div className={`h-full ${stat.color} rounded-full transition-all duration-500`} style={{ width: `${stat.progress}%` }}>
                        
                </div>
            </div>
        </div>
        ))}


    </div>
  )
}

export default StatsGrid
 