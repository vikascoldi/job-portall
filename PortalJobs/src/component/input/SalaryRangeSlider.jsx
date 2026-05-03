import { Target } from 'lucide-react';
import React, { useState } from 'react'

const SalaryRangeSlider = ({filters,handleFiltersChange}) => {
    const [minSalary,setMinSalary]=useState(filters?.minSalary || 0);
    const [maxSalary,setMaxSalary]=useState(filters?.maxSalary || 0);
  return (
    <div className='space-y-4'>
        <div className='grid grid-cols-2 gap-4'>
            <div>
                <label  className='block text-sm font-medium text-gray-700 mb-2'>
                    Min Salary
                </label>
                <input type="number" placeholder='0' min="0" step="1000" value={minSalary || ""} onChange={({target})=>setMinSalary(target.value)} onBlur={()=>handleFiltersChange("minSalary",minSalary ? parseInt(minSalary):"")} className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200'  />
            </div>

            <div>
                <label className='block text-sm font-medium text-gray-700 mb-2' >
                    Max Salary
                </label>
                <input type="number" placeholder='No Limit' min="0" step="1000" value={maxSalary || ""} onChange={({target})=>setMaxSalary(target.value)} onBlur={()=>handleFiltersChange("maxSalary",maxSalary ? parseInt(maxSalary):"")} className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200' />
            </div>

        </div>
        {/* dispaly current  range */}

        {(minSalary ||  maxSalary)?(
            <div className='text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded'>
                Range:{minSalary ? `$${minSalary.toLocaleString()}`:"$0"}-{" "}
                {maxSalary ? `$${maxSalary.toLocaleString()}`:"No Limit"}
            </div>
        ):null}
        
      
    </div>
  )
}

export default SalaryRangeSlider
