import React, { useContext, useState } from 'react'
import { ImCross } from "react-icons/im";
import Nav from '../components/Nav'
import Categories from '../category'
import Card from '../components/Card'
import { food_items } from '../food'
import { dataContext } from '../context/UserContext'
import Card2 from '../components/Card2';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';


const Home = () => {

  let { cate, setCate, input, showCart, setShowCart } = useContext(dataContext)

  function filter(category) {
    if (category === "All") {
      setCate(food_items)
    } else {
      let newList = food_items.filter((item) => (item.food_category === category))
      setCate(newList)
    }
  }

  let items = useSelector(state => state.cart)
  let subtotal = items.reduce((total, item) => total + item.qty * item.price, 0)
  let deliveryFee = 20;
  let taxes = subtotal * 0.5 / 100
  let total = Math.floor(subtotal + deliveryFee + taxes)


  return (
    <div className='bg-slate-200 w-full min-h-screen'>
      <Nav />

      {!input ? <div className='flex flex-wrap justify-center items-center gap-5 w-[100%]'>
        {Categories.map((item, index) => {
          return <div key={index} className='w-[120px] h-[120px] bg-white flex flex-col items-center justify-center gap-3 shadow-md text-gray-700 font-semibold text-[16px] rounded-md hover:bg-green-300 cursor-pointer transition-all' onClick={() => filter(item.name)} >
            {item.icon}
            {item.name}
          </div>
        })}
      </div> : null}


      <div className='w-full flex flex-wrap gap-7 items-center justify-center pt-8 pb-8'>
        {cate.length>1? cate.map((item, index) => (
          <Card key={index} name={item.food_name} image={item.food_image} price={item.price} id={item.id}
            type={item.food_type} />
        )): 
        <div className='text-2xl text-green-500 mt-5 font-semibold'>No dish Found</div>
         }
       
      </div>

      <div className={` w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-7 transition-all duration-500 flex flex-col items-center overflow-auto ${showCart ? "translate-x-0" : "translate-x-full"} `}>
        <header className='w-full flex justify-between '>
          <span className='text-green-500 text-[18px] font-semibold'>Order items</span>
          <ImCross className='text-green-500 hover:text-green-600 text-[16px] 
            cursor-pointer font-semibold'
            onClick={() => setShowCart(false)} />
        </header>
        {items.length>0? <>
          <div className='w-full mt-9 flex flex-col gap-8'>
            {items.map((item) => (
              <Card2 name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty} />
            ))}
          </div>

          <div className='w-full border-t-2 border-b-2 border-gray-500 mt-7'>
            <div className='w-full flex  justify-between items-center'>
              <span className='text-xl font-semibold text-gray-600'>subtotal</span>
              <span className='text-green-500 font-semibold text-lg'> Rs {subtotal}/</span>
            </div>

            <div className='w-full flex  justify-between items-center'>
              <span className='text-xl font-semibold text-gray-600'>Delivery Fee</span>
              <span className='text-green-500 font-semibold text-lg'> Rs {deliveryFee}/</span>
            </div>

            <div className='w-full flex  justify-between items-center'>
              <span className='text-xl font-semibold text-gray-600'>Taxes</span>
              <span className='text-green-500 font-semibold text-lg'> Rs {taxes}/</span>
            </div>

          </div>
          <div className='w-full flex  justify-between items-center p-8'>
            <span className=' font-semibold text-gray-600 text-2xl'>Total</span>
            <span className='text-green-500 font-semibold text-lg'> Rs {total}/</span>
          </div>
          <button className='w-[80%] p-3 rounded-lg bg-green-500 text-white hover:bg-green-400 
          transition-all ' onClick={()=>{
            toast.success("Order placed")
          }}>Place Order</button>
        </> :
         <div className='text-center text-green-500 text-2xl font-semibold mt-5'>Empty Cart</div> 
         }
       
      </div>
    </div>
  )
}

export default Home
