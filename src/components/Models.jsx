import React, { use } from 'react';
import Model from './Model';

const Models = ({ modelsPromise, carts, setCarts }) => {
  const models = use(modelsPromise);
  return (
    <div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center py-20">
          <h2 className="text-5xl font-bold">Choose Your AI Model</h2>
          <p className='text-xl mt-5 text-gray-500'>One subscription gives you access to all frontier AI models</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {models.map((model) => (
            <Model
              key={model.id}
              model={model}
              carts={carts}
              setCarts={setCarts}
            />
          ))}
        </div>
        <div className="text-center text-gray-500 my-20">
          All models are available under one powerful subscription • Cancel
          anytime
        </div>
      </div>
    </div>
  );
};

export default Models;