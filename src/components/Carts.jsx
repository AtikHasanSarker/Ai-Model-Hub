import React from 'react';
import Cart from './Cart';
import { toast } from 'react-toastify';

const Carts = ({ carts, setCarts }) => {
  const totalPrice = carts.reduce((sum, cart) => sum + cart.price, 0);
  const handlePayment = () =>{
    setCarts ([]);
    toast.success("Payment Successful!")
  }
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="text-center">
        <h2 className="text-center text-5xl font-bold">Your Cart</h2>
      </div>
      <div>
        {carts.length === 0 ? (
          <p className="text-center mt-15">Your cart is empty</p>
        ) : (
          <div>
            <div className="space-y-10 my-15">
              {carts.map((cart) => (
                <Cart
                  key={cart.id}
                  cart={cart}
                  carts={carts}
                  setCarts={setCarts}
                ></Cart>
              ))}
            </div>
            <div className="flex justify-between rounded-2xl border bg-black p-8 text-3xl font-bold">
              <h2 className="text-white">Total</h2>
              <p className="text-red-600">${totalPrice}</p>
            </div>
            <button
              onClick={handlePayment}
              className="btn rounded-2xl border text-white mt-15 w-full text-center bg-red-600 p-10 text-3xl font-bold"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Carts;