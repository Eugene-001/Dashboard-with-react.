import { MoreHorizontal } from 'lucide-react'
import React from 'react'

function TableSection() {


    const recentOrders = [
    { id: "001", customer: "Alice Johnson", product: "Wireless Headphones", amount: 129.99, status: "Completed" },
    { id: "002", customer: "Bob Smith", product: "Smart Watch", amount: 249.00, status: "Processing" },
    { id: "003", customer: "Carol White", product: "USB-C Hub", amount: 45.50, status: "Completed" },
    { id: "004", customer: "David Lee", product: "Mechanical Keyboard", amount: 89.99, status: "Pending" },
    { id: "005", customer: "Emma Brown", product: "4K Monitor", amount: 399.00, status: "Completed" },
    { id: "006", customer: "Frank Garcia", product: "Laptop Stand", amount: 59.99, status: "Cancelled" },
    { id: "007", customer: "Grace Kim", product: "Webcam HD", amount: 79.99, status: "Completed" },
    { id: "008", customer: "Henry Patel", product: "Bluetooth Speaker", amount: 34.99, status: "Pending" },
];


    const getStatusColor = (status) => {
        switch (status) {
            case "Completed": 
                return "bg-green-100 text-emerald-700;"

            case "Pending":
                return "bg-amber-100 text-amber-700";

            case "Processing":
                return "bg-blue-100 text-blue-700";

            case "Cancelled":
                return "bg-red-100 text-red-700"
        }
    }


  return (
    <div className='space-y-6'>

      <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-b-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden'>

        <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>

            <div className='flex items-center justify-between'>

                <div>
                    <h3 className='text-l font-bold text-slate-800 dark:text-white'>Recent Order</h3>
                    <p className='text-sm text-slate-500 dark:text-slate-400'>Latest Customer Order</p>
                </div>

                <button className='text-blue-500 hover:text-blue-700 text-sm font-medium'>View All</button>

            </div>

        </div>

        <div className='overflow-x-auto '>
            <table className='w-full '>
             
                    <tr>
                        <th className='text-left p-4 text-sm font-semibold text-slate-600'>Order ID</th>
                        <th className='text-left p-4 text-sm font-semibold text-slate-600'>Customer</th>
                        <th className='text-left p-4 text-sm font-semibold text-slate-600'>Product</th>
                        <th className='text-left p-4 text-sm font-semibold text-slate-600'>Amount</th>
                        <th className='text-left p-4 text-sm font-semibold text-slate-600'>Status</th>
                    </tr>

                    <tbody>
                       {recentOrders.map((order, index) => {
                        return  <tr className='border-b border-slate-200/50 dark:border-slate-700/50 '>
                            <td className='p-4' key={index}>
                                <span className='text-sm font-medium text-blue'>{order.id}</span>
                            </td>

                             <td className='p-4'>
                                <span className='text-sm font-medium text-blue'>{order.customer}</span>
                            </td>

                             <td className='p-4'>
                                <span className='text-sm font-medium text-blue'>{order.product}</span>
                            </td>

                             <td className='p-4'>
                                <span className='text-sm font-medium text-blue'>{order.amount}</span>
                            </td>

                             <td className='p-4'>
                                <span className={`text-slate-400 font-medium text-xs px-3 py-1 rounded-full ${getStatusColor(order.status)}` }>{order.status}</span>
                            </td>

                             <td className='p-4'>
                                <MoreHorizontal className='w-4 h-4'/>
                            </td>

                        </tr>
                       })}
                    </tbody>

                   
             

            </table>
        </div>

      </div>

        <div className="Top-product bg-white dark:g-slate-900/80 backdrop:blur-xl rounded-2xl border border-slate-200/50 overflow-hidden ">
                
            <div className='p-6 border-b border-slate-200/50 '>
                <div className='flex items-center justify-between'>
                    <div className='text-lg font-medium text-slate-800'>
                       <h3 className='text-lg font-medium text-slate-800'>Top Products</h3>
                    </div>

                    <div>
                       <p className='text-sm text-slate-500 '> Best Performing Products</p>
                    </div>

                    <button className='text-blue-500 text-sm font-medium'>View all</button>
                </div>

                <div className='p-6 space-y-4'>
                        <div className='flex items-center justify-between p-4 rounded-xl'>

                            <div className='flex-1'>

                                <h4 className='text-sm font-semibold text-slate-800'>
                                    Product Name
                                </h4>

                                <p className='text-xs text-slate-500'>Product Sales</p>
                            </div>

                            <div className='text-right'>
                                <p className='text-sm font-semibold text-slate-800'>Product Sales</p>
                            </div>

                            <div className='text-right'>
                                <p className='text-sm font-semibold text-slate-800'>Product Revenue</p>
                            </div>

                        </div>
                </div>


            </div>

        </div>

    </div>
  )
}

export default TableSection
