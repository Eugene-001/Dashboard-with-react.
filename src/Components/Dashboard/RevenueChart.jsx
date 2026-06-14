import React from 'react'
import { BarChart, Bar, YAxis, XAxis, CartesianGrid, ResponsiveContainer, Tooltip }  from "recharts"

function RevenueChart() {

    const data = [
        {month: "Jan", revenue: 45000, expense: 32000},
        {month: "Feb", revenue: 45000, expense: 32000},
        {month: "Mar", revenue: 45000, expense: 32000},
        {month: "Apr", revenue: 45000, expense: 32000},
        {month: "May", revenue: 45000, expense: 32000},
        {month: "Jun", revenue: 45000, expense: 32000},
        {month: "Jul", revenue: 45000, expense: 32000},
        {month: "Aug", revenue: 45000, expense: 32000},
        {month: "Sept", revenue: 45000, expense: 32000},
        {month: "Oct", revenue: 45000, expense: 32000},
        {month: "Nov", revenue: 45000, expense: 32000},
        {month: "Dec", revenue: 45000, expense: 32000}
    ];


  return (
    <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-bl-2xl border border-slate-200/50 dark:border-slate-700/50 p-6'>
      <div className='flex items-center justify-between mb-6'>
        <div className='text-xl font-bold text-slate-800 dark:text-white'>
            <h3>
                <h3 className='text-xl font-bold text-slate-800 dark:text-white'>Revenue Chart</h3>
                <p className='text-sm font-medium text-slate-500 dark:text-slate-400'>Monthtly Revenue and expenses</p>
            </h3>
        </div>

        <div className='flex items-center space-x-4'>
            <div className='flex items-center space-x-2'>
                <div className='w-3 h-3 bg-blue-500 rounded-full'>
                </div>
                <div className='text-sm text-slate-600 dark:text-slate-400'>
                    <span>Revenue</span>
                </div>
            </div>

            <div className='flex items-center space-x-2'>
                <div className='w-3 h-3 bg-slate-500 rounded-full'>
                </div>
                <div className='text-sm text-slate-600 dark:text-slate-400'>
                    <span>Expenses</span>
                </div>
            </div>
        </div>
      </div>

        <div className='h-80'>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>

                    
                    <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.4} />

                   
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" tickLine={false} />

                    
                    <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" tickLine={false}
                        tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />

                    
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#1e293b',
                            border: 'none',
                            borderRadius: '12px',
                            color: '#f1f5f9',
                            fontSize: '13px'
                        }}
                        formatter={(value) => [`$${value.toLocaleString()}`, undefined]}
                        labelStyle={{ color: '#94a3b8', fontWeight: 600, marginBottom: 4 }}
                        cursor={{ fill: '#C5D1EB ' }}
                    />

               
                    <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} maxBarSize={32} />
                    
                    <Bar dataKey="expense" fill="#99BFEA" radius={[6, 6, 0, 0]} maxBarSize={32} />
                </BarChart>
            </ResponsiveContainer>
        </div>




    </div>
  )
}

export default RevenueChart
