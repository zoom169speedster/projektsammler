import React from 'react'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { AddItem } from '../redux/cartSlice';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';


const Card = ({name,image,id,price,type}) => {
  let dispatch = useDispatch() 

  return (
    <div className='w-[250px] h-[320px] bg-white p-2 rounded-lg flex flex-col gap-1 shadow-lg hover:border-2 border-green-400'>
      <div className='w-full overflow-hidden'> 
        <img className='h-[200px] w-[250px] object-cover rounded-lg' src={image} alt="" />
      </div>
      <div className='text-2xl font-semibold'>
        {name}
      </div>
      <div className='w-full flex justify-between items-center '>
        <div className='text-green-500 font-semibold text-lg'> Rs {price}/-</div> 
        <div className='flex items-center justify-center gap-1 text-green-500 font-semibold '> {type==="veg" ?
         <LuLeafyGreen /> : <GiChickenOven /> } <span>{type}</span>  </div> 
      </div>
      <button className='w-full rounded-lg text-white bg-green-500 hover:bg-green-400 p-1' onClick={()=> {dispatch(AddItem({id:id,name:name,price:price,image:image,qty:1}));
       toast.success("item added")
       }}>Add to Dish</button> 
    </div>
  )
}

export default Card
