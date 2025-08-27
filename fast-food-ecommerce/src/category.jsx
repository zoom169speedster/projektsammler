import React from 'react'
import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineFoodBank } from "react-icons/md";
import { FaPizzaSlice } from "react-icons/fa";
import { GiHamburger } from "react-icons/gi";


 const Categories = [
   {
      id:1,
      name:"All",
      icon:<TiThSmallOutline className='text-green-500 h-[40px] w-[40px]' />
   },
   {
      id:2,
      name:"breakfast",
      icon:<MdOutlineFreeBreakfast className='text-green-500 h-[40px] w-[40px]' />
   },
   {
      id:3,
      name:"soups",
      icon:<LuSoup  className='text-green-500 h-[40px] w-[40px]' />
   },
   {
      id:4,
      name:"pasta",
      icon:<CiBowlNoodles  className='text-green-500 h-[40px] w-[40px]' />
   },
   {
      id:5,
      name:"main_course",
      icon:<MdOutlineFoodBank  className='text-green-500 h-[40px] w-[40px]' />
   },
   {
      id:6,
      name:"pizza",
      icon:<FaPizzaSlice  className='text-green-500 h-[40px] w-[40px]' />
   },
   {
      id:7,
      name:"burger",
      icon:<GiHamburger className='text-green-500 h-[40px] w-[40px]' /> 
   }
  
]
export default Categories