// import React from 'react'
// import FanCard from './FanCard';
// import fans from '../../data/fans.js'; 
// const FanPage = () => {
//   return (
//     <div className='flex p-5 '>
//     <div className='mr-50'>
//       <h1 className='text-5xl text-amber-100 font-bold mt-30 ml-10'>Happy <br />Users</h1>
//     </div>
    
// <div className='flex  flex-wrap  items-center p-5 '>
//   {fans.map((fan, index) => (
//     <FanCard key={index} fan={fan} />
//   ))}
// </div>

//     </div>

//   )
// }

// export default FanPage
import React from "react";
import FanCard from "./FanCard";
import fans from "../../data/fans.js";

const FanPage = () => {
  return (
    <section className="bg-gray-900 py-16 px-6 md:px-12 lg:px-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl text-amber-300 font-bold leading-tight">
          Happy <br className="hidden md:block" /> Users
        </h1>
        <p className="text-gray-300 text-lg max-w-md">
          See what creators around the world are saying about Roxa.  
          Their stories inspire us to keep building better tools.
        </p>
      </div>

      {/* Fan Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {fans.map((fan, index) => (
          <FanCard key={index} fan={fan} />
        ))}
      </div>
    </section>
  );
};

export default FanPage;
