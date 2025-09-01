// import React from 'react'
// import Pricecard from './Pricecard'
// import planList from '../../data/plans' // Assuming you have a data file for plans
// const Pricing = () => {
//   return (
//     <div className='  p-10 flex flex-col items-center justify-center'>
//       <h2 className='text-4xl text-amber-100'> Flexible Pricing 
//       for teams of all sizes</h2>

// <div className="flex gap-3">
//       <button className='bg-amber-400 rounded-2xl text-2xl p-3 m-5' >Monthly</button>
//       <button className='bg-green-400 rounded-2xl text-2xl p-3 m-5'>Annual</button>
// </div>
// <div className=' flex justify-center items-center gap-10'>


// {planList.map((plan,index) =>(<Pricecard key={index} plan={plan}/>))}

// </div>

//     </div>
//   )
// }

// export default Pricing
import React from "react";
import Pricecard from "./Pricecard";
import planList from "../../data/plans"; // Assuming you have a data file for plans

const Pricing = () => {
  return (
    <section className="bg-gray-900 py-16 px-6 md:px-12 lg:px-20 text-center">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-amber-300">
        Flexible Pricing for Teams of All Sizes
      </h2>
      <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">
        Choose a plan that fits your workflow. Upgrade anytime as your team grows.
      </p>

      {/* Toggle Buttons */}
      <div className="flex justify-center gap-4 mt-8">
        <button className="px-6 py-3 rounded-2xl text-lg md:text-xl font-medium bg-amber-400 hover:bg-amber-300 transition">
          Monthly
        </button>
        <button className="px-6 py-3 rounded-2xl text-lg md:text-xl font-medium bg-green-400 hover:bg-green-300 transition">
          Annual
        </button>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {planList.map((plan, index) => (
          <Pricecard key={index} plan={plan} />
        ))}
      </div>
    </section>
  );
};

export default Pricing;
