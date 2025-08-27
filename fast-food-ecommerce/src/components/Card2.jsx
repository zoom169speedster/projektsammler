import React from 'react'
import image1 from "../assets/image1.avif"
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { RemoveItem } from '../redux/cartSlice';
import { IncrementQty } from '../redux/cartSlice';
import { DecrementQty } from '../redux/cartSlice';

const Card2 = ({name,id,price,image,qty}) => {

let dispatch = useDispatch()  

   return (
      <div className='w-full h-[120px] shadow-lg p-2 flex justify-between'>
         <div className='w-[60%] h-full  flex'>
            <div className='w-[50%] h-full overflow-hidden'>
               <img src={image} alt="" className='object-cover rounded-lg' />
            </div>
            <div className='w-[40%] h-full flex flex-col gap-2 m-2'>
               <div className='text-lg text-gray-600 font-semibold'>{name}</div>
               <div className='w-[100px] h-[50px] bg-slate-200 flex rounded-lg overflow-hidden shadow-lg font-bold border-2 border-green-400'>

                  <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400 hover:bg-green-200'onClick={()=> qty>1?dispatch(DecrementQty(id)):1}>-</button> 

                  <span className='w-[40%] h-full bg-slate-200 flex justify-center items-center text-green-400'>{qty}</span> 

                  <button className='w-[30%] h-full bg-white flex justify-center items-center hover:bg-green-200 text-green-400' onClick={()=>{
                     dispatch(IncrementQty(id)) }}>+</button>

               </div>
            </div>
         </div>
         <div className='flex flex-col justify-start items-end'> 
         <span className='text-green-500'>Rs {price}/-</span>  
          <RiDeleteBin6Line  className='w-10 text-red-500 mt-2 cursor-pointer' onClick={()=>dispatch(RemoveItem(id))}/> 
         </div>
      </div>
   )
}
export default Card2
