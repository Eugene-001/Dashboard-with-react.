import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

function SalesChart() {

    const data = [
        {name: "Electronics", value: 45, color: "#3b82f6"},
        {name: "Clothing", value: 30, color: "#8b5cf6"},
        {name: "Books", value: 15, color: "#10b981"},
        {name: "Other", value: 10, color: "#f59e0b"},
    ];


  return (
    <div className='bg-white dark:bg-slate-900 backdrop-blur-xl rounded-b-2xl p-6 border border-slate-200/50 dark:border-slate-700/50  '>
        <div className='mb-6'>
            <h3 className='text-lg font-bold text-slate-800 dark:text-white'> Sales by category.</h3>
            <p className='text-sm text-slate-500 dark:text-slate-400'>Production Distribution</p>
        </div>

        <div className='h-48 w-full'>

            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    {/* LABEL: Tooltip showing percentage */}
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#1e293b',
                            border: 'none',
                            borderRadius: '12px',
                            color: '#f1f5f9',
                            fontSize: '13px'
                        }}
                        formatter={(value) => [`${value}%`, undefined]}
                    />
                    {/* LABEL: Donut Pie — innerRadius creates the hole */}
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        dataKey="value"
                        paddingAngle={4}
                    >
                        {/* LABEL: Each slice gets its color from the data */}
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>

        </div>

        <div className='space-y-3'> {data.map((item, index) => {
            return <div className='flex items-center justify-between' key={index}> 
                <div className='flex items-center space-x-3' >

                    <div className='w-3 h-3 rounded-full' style={{backgroundColor: item.color}}>
                    </div>
                    <span className='dark:white'>{item.name}</span>

                </div>

                <div className='text-sm font-semibold text-slate-800 dark:white'>
                    {item.value}%
                </div>
            </div>
        })} 

        </div>
    </div>
  )
}

export default SalesChart
