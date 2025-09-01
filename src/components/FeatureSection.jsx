
// import FeatureCard from './FeatureCard';
// import featuresList, { featureNames } from '../../data/features.js'; // Assuming you have a data file for features
// import React from 'react'

// const FeatureSection = () => {
//   return (
//     <>
//     <div className='text-amber-100 flex flex-wrap justify-center items-center p-10'>

//         {featuresList.map(
//             (feature,index)=>(

//             <FeatureCard key={index} feature={feature} />
//         )
//         )}
//     </div>
//     <div className='flex justify-center items-center gap-10 p-10 text-amber-100'>
// {featureNames.map((name,index)=>(

//             <h2 className='' key={index}>{name}</h2>
//             ))}
//     </div>
//     </>
//   )
// }

// export default FeatureSection

import FeatureCard from "./FeatureCard";
import featuresList, { featureNames } from "../../data/features.js";
import React from "react";

const FeatureSection = () => {
  return (
    <section className="bg-gray-900 py-16 px-6 md:px-12 lg:px-20">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-amber-300">
          Powerful Features
        </h2>
        <p className="text-gray-300 mt-3 text-lg">
          Everything you need to create amazing videos with ease.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuresList.map((feature, index) => (
          <FeatureCard key={index} feature={feature} />
        ))}
      </div>

      {/* Feature Names */}
      <div className="flex flex-wrap justify-center items-center gap-6 mt-14 text-amber-100">
        {featureNames.map((name, index) => (
          <h3
            key={index}
            className="text-lg md:text-xl font-medium hover:text-amber-400 transition"
          >
            {name}
          </h3>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;
