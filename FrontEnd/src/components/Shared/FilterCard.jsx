import React, { useEffect, useState } from 'react'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group.jsx'
import { Label } from '../ui/label'
import { setSearchQuery } from '@/Redux/JobSlice.js'
import { useDispatch } from 'react-redux'
const FilterCard = () => {
  const filterData =[
    {
      FilterType:"Location",
      array:["Delhi","NCR",'Hydrabad',"Pune","Mumbai"]
    },
    {
      FilterType:"Industary",
      array:["Delhi NCR","Mumbai","Banglore","Haryana"]
    },
    {
      FilterType:"Salary",
      array:["0-40k","40k-1L","1L-1.5L"]
    }
  ]
  const [selectedValue,setSelectedValue] =useState("")
  const  dispatch = useDispatch()//for dispatching the filtered jobs
  const changeHandler =(value)=>{//here we set that selected value
    setSelectedValue(value)//here we get that value
  }

  useEffect(()=>{
    //console.log(selectedValue);//here we get that selected value
    dispatch(setSearchQuery(selectedValue))
  },[selectedValue]) //with change with selected Value we will get different value as well
  return (
    <div className='w-full bg-white p-3 rounded-md'>
      <h1 className='font-bold text-lg'>Filter Job</h1>
      <hr className='mt-3'/>
      <RadioGroup onValueChange ={changeHandler} value={selectedValue}>
        {
          filterData.map((data,index)=>(
            <div>
              <h1 className='font-bold text-lg'>{data.FilterType}</h1>
              {
                data.array.map((item,idx)=>{
                  const itemId =`r${index-idx}`
                  return(
                    <div className='flex items-center space-x-2 m-2' key={idx}>
                      <RadioGroupItem value ={item} id={itemId}/>  
                      <Label htmlFor={itemId}>{item}</Label>                    
                    </div>
                  )
            })
              }
            </div>
          ))
        }
      </RadioGroup>
    </div>
  )
}

export default FilterCard