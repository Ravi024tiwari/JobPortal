import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Badge } from '../ui/badge'
import { useSelector } from 'react-redux'

const AppliedJobTable = () => {
    //here we get all the jobs of of logged in user..
    const {allAppliedJobs} =useSelector((store)=>store.Job)//Here we get all applied jobs
    console.log("All applied jobs of logged in users..",allAppliedJobs)
  return (
    <div>
        <Table>
            <TableCaption>A list of Your Applied Jobs....</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead>JobRole</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead className="text-right" >Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {
                    allAppliedJobs.length<=0 ?<span className='font-bold text-center'>You haven't apply any job yet...</span> : allAppliedJobs.map((item)=>(//It will make 4 rows of same Type of data its have
                    <TableRow key={item._id}>
                        <TableCell>{item.createdAt.split("T")[0]}</TableCell>
                        <TableCell>{item?.job?.title}</TableCell>
                        <TableCell>{item?.job?.company?.name}</TableCell>
                        <TableCell className="text-right"><Badge className={`${item.status==="rejected" ?'bg-red-500':item.status==="pending"?'bg-gray-500':'bg-green-400'} text-white p-1`}>{item?.status.toUpperCase()}</Badge></TableCell>
                    </TableRow>
                ))
                }
            </TableBody>
        </Table>
    </div>
  )
}

export default AppliedJobTable