import React, { useState } from 'react';
import { toast } from 'react-toastify';



const Model = ({ model, carts, setCarts }) => {
  const { image, title, description, price } = model;
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscription = () => {
    setIsSubscribed(true);
    const isFound = carts.find(item => item.id === model.id)
    if(isFound){
      toast.error("Item already in cart!")
      return
    }

    setCarts([...carts, model]);
    toast.success("Item added to cart!")
  }

  return (
    <div className="border border-zinc-200 shadow-xl rounded-4xl">
      <div className="bg-zinc-200 py-10 flex justify-center rounded-t-4xl relative h-56">
        <img src={image} alt="" className="w-40 h-40 object-contain" />
        {/* <div className="`absolute top-4 px-6 py-4 rounded-full ${status === 'popular' && 'bg-red-600' } &{status == 'favourite' && 'bg-amber-600'}`">
          {status}
        </div> */}
      </div>
      <div className="p-10 space-y-6">
        <h3 className="text-3xl font-semibold">{title}</h3>
        <p className="text-[#9e9ea8]">{description}</p>
        <h4>
          {price == 0 ? (
            <span className="text-4xl font-bold text-green-500">Free</span>
          ) : (
            <div>
              <span className="text-4xl font-semibold">${price}</span>
              <span className="text-xl text-[#71717a] font-normal">/month</span>
            </div>
          )}
        </h4>
        <button
          onClick={handleSubscription}
          className="bg-[#e8000c] w-full text-center p-6 text-xl shadow-xl font-semibold rounded-2xl text-white gap-2"
        >
          {isSubscribed ? "Subscribed" : "Subscribe Now"}
        </button>
      </div>
    </div>
  );
};

export default Model;