import React from 'react';
import { toast } from 'react-toastify';

const Cart = ({ cart, carts, setCarts }) => {
  const { image, title, description, price } = cart;
  const handleRemove = (cart) => {
    const filteredArray = carts.filter((item) => item.id !== cart.id);
    setCarts(filteredArray)
    toast.success("Item removed!")
  };
  return (
    <div className="p-4 flex justify-between items-center bg-gray-200 rounded-2xl border hover:border-red-600">
      <div className="flex gap-4 items-center">
        <div className="w-20">
          <img src={image} alt="" className="w-full" />
        </div>
        <div className="flex flex-col">
          <h2 className="text-3xl font-medium">{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      <div className="flex gap-10 items-center">
        <div className="text-3xl font-bold">${price}/month</div>
        <div onClick={() => handleRemove(cart)}>
          <i className="fa-solid fa-xmark"></i>
        </div>
      </div>
    </div>
  );
};

export default Cart;