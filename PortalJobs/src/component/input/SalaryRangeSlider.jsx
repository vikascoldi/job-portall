import { Target } from 'lucide-react';
import React, { useState } from 'react'

const SalaryRangeSlider = ({filters,handleFiltersChange}) => {
    const [minSalary,setMinSalary]=useState(filters?.minSalary || 0);
    const [maxSalary,setMaxSalary]=useState(filters?.maxSalary || 0);
  return (
    <div>
        <div>
            <div>
                <label >
                    Min Salary
                </label>
                <input type="number" placeholder='0' min="0" step="1000" value={minSalary || ""} onChange={({target})=>setMinSalary(target.value)} onBlur={()=>handleFiltersChange("minSalary",minSalary ? parseInt(minSalary):"")} />
            </div>

            <div>
                <label >
                    Max Salary
                </label>
                <input type="number" placeholder='No Limit' min="0" step="1000" value={maxSalary || ""} onChange={({target})=>setMaxSalary(target.value)} onBlur={()=>handleFiltersChange("maxSalary",maxSalary ? parseInt(maxSalary):"")} />
            </div>
        </div>
        
      
    </div>
  )
}

export default SalaryRangeSlider
