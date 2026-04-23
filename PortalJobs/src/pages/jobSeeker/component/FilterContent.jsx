import { ChevronDown, ChevronUp } from 'lucide-react'
import React from 'react'
import { CATEGORIES, JOB_TYPES } from '../../../utils/data';
import SalaryRangeSlider from '../../../component/input/SalaryRangeSlider';

const FilterSection=({title,children,isExpanded,onToggle})=>(
  <div className='border-b border-gray-200 pb-4 mb-4 last:border-b-0'>
    <button className='flex items-center justify-between w-full text-left font-semibold text-gray-900 mb-3 hover:text-blue-600 transition-colors' onClick={onToggle}>
      {title}
      {isExpanded ? (
        <ChevronUp className='w-4 h-4' />
      ):(
        <ChevronDown className='w-4  h-4' />
      )}
    </button>
    {isExpanded && children}
  </div>
);




const FilterContent = ({toggleSection,clearAllFilters,expandedSections,filters,handleFiltersChange}) => {
  return (

    <>
  <div className='flex items-center justify-between mb-6'>
    <button onClick={clearAllFilters} className='text-blue-600 hover:text-blue-700 font-semibold text-sm'>
      Clear All
    </button>
  </div>
  <FilterSection title="Job Type" isExpanded={expandedSections?.jobType} onToggle={()=>toggleSection("jobType")} >
    <div className='space-y-3'>
      {JOB_TYPES.map((type)=>(
        <label key={type.value} className='flex items-center  cursor-pointer'>
          <input type="checkbox" className='rounded-xl border-gray-300 text-blue-600 shadow-sm' checked={filters?.type ===type.value} onChange={(e)=>handleFiltersChange("type",e.target.checked ? type.value:"")} />
          <span className='ml-2 font-medium text-gray-700'>{type.value}</span>
        </label>
      ))}
    </div>
  </FilterSection>
  {/* salary range */}
  <FilterSection title="Salary Range" isExpanded={expandedSections.salary} onToggle={()=>toggleSection("salary")} >
    <SalaryRangeSlider  filters={filters} handleFiltersChange={handleFiltersChange} />
  </FilterSection>

   <FilterSection title="Category" isExpanded={expandedSections?.categories} onToggle={()=>toggleSection("categories")} >
    <div className='space-y-3'>
      {CATEGORIES.map((type)=>(
        <label key={type.value} className='flex items-center cursor-pointer'>
          <input type="checkbox" className=' border-gray-100 text-blue-600 shadow-sm' checked={filters?.category ===type.value} onChange={(e)=>handleFiltersChange("category",e.target.checked ? type.value:"")} />
          <span className='text-gray-700 ml-2 font-medium'>{type.value}</span>
        </label>
      ))}
    </div>
  </FilterSection>

   
  </>
    )
    
  
}

export default FilterContent
