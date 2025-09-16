import React from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel'
import { Button } from '../ui/button'
import { useDispatch } from 'react-redux'
import { setSearchQuery } from '@/Redux/JobSlice'
import { useNavigate } from 'react-router-dom'
const CategoryCarousal = () => {
  const category =[
    "FrontEnd Developer",
    "Backend Developer",
    "Data Science",
    "Graphic Designer",
    "FullStack Developer"
  ]
  const dispatch= useDispatch();
  const navigate =useNavigate()

  const searchJobHandler =(query)=>{
    dispatch(setSearchQuery(query));
    navigate("/browse")
  }
  return (
    <div>
      <Carousel className="w-full max-w-xl mx-auto my-20">
        <CarouselContent>
          {
            category.map((item,index)=>(
            <CarouselItem key={index} className="md:basis-1/2 lg:basis:1/3">
                 <Button variant="outline" className="bg-purple-500 text-white cursor-pointer" onClick={()=>searchJobHandler(item)}>{item}</Button>
             </CarouselItem>
            ))
          }
        </CarouselContent>
        <CarouselPrevious className="cursor-pointer"/>
        <CarouselNext className="cursor-pointer"/>
      </Carousel>
    </div>
  )
}

export default CategoryCarousal