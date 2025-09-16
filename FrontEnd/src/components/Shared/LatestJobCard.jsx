import React from 'react'
import { Badge } from '../ui/badge'

const LatestJobCard = ({item,onClick}) => {
  return (
    <div className='p-5 rounded-md shadow-xl bg-white border border-gray-100 cursor-pointer' onClick={onClick}>
        <div>
            <h1 className='font-medium text-lg '>{item?.company?.name}</h1>
            <h1 className='text-sm text-gray-500'>title</h1>
        </div>
        <div>
            <h1 className='font-bold text-lg my-2'>{item?.title}</h1>
            <p className='text-sm text-gray-600'>{item?.description}
            </p>
        </div>
        <div className='flex items-center gap-2 mt-4'>
            <Badge  className="text-blue-700 font-bold" variant="ghost">{item?.position} Position</Badge>
            <Badge  className="text-[#f83602] font-bold" variant="ghost">{item?.salary} LPA</Badge>
            <Badge  className="text-[#7209b7] font-bold" variant="ghost">{item?.jobType}</Badge>

        </div>
    </div>
  )
}

export default LatestJobCard