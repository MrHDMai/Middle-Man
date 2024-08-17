import React from 'react';
import { BsSearch } from "react-icons/bs";

const HeaderMain = () => {
  return (
    <div className='border-b border-gray-200 py-6 dark:bg-gray-800'>
      <div className='container sm:flex justify-between items-center'>
        <div className='font-bold text-2xl text-center pb-4 sm:pb-0 text-blackish dark:text-gray-200'>The Middle Man</div>
        <div className='hidden items-center space-x-4 cursor-pointer md:flex'>
          <div className='relative'>
            <input 
              type="text"
              placeholder="Search Directory..."
              className="bg-gray-100 border border-gray-300 rounded-md pl-10 pr-4 py-2 text-gray-600"
            />
            <BsSearch size={20} className='absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-600' />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderMain;
