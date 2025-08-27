import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { FiShoppingBag } from "react-icons/fi";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';


const Nav = () => {
   let { input, setInput, cate, setCate, showCart, setShowCart } = useContext(dataContext)

   useEffect(() => {
      let newlist = food_items.filter((item) => item.food_name.includes(input) || item.food_name.toLowerCase()
         .includes(input))
      setCate(newlist)
   }, [input])
 
   let items = useSelector(state=>state.cart)

   return (
      <div className='w-full h-[80px] flex justify-between items-center px-5 md:px-8'>
         <div className='w-12 h-12 bg-white flex items-center justify-center rounded-md shadow-md'>
            <MdFastfood className='w-6 h-6 text-green-500' />
         </div>
         <form className='w-[45%] h-[55px] md:w-[70%]  bg-white flex items-center px-5 gap-5 rounded-md shadow-md' onSubmit={(e) => e.preventDefault()} >
            <IoSearch className='text-green-500 h-5 w-5' />
            <input type="text" placeholder='Search items.... ' className='w-full outline-none text-[16px]  md:text-[20px]' onChange={(e) => setInput(e.target.value)} value={input} />
         </form>
         <div className='w-12 h-12 bg-white flex items-center justify-center rounded-md shadow-md relative' onClick={()=>setShowCart(true)} > 
            <span className='text-green-500 absolute top-0 right-1 font-semibold'>{items.length}</span> 
            <FiShoppingBag className='w-6 h-6 text-green-500 cursor-pointer' />
         </div>

      </div>
   )
}

export default Nav
