import React from 'react';
import 'remixicon/fonts/remixicon.css';

const Header = () => {
    return (
        <div className='fixed w-full z-10 p-20  flex item-center justify-end  '>
            <button className='bg-black   outline-3 outline-offset-2  px-4 py-2 rounded-full text-white font-bold hover:bg-gray-600'>Hire me</button>
            <i className="ri-menu-fill  text-4xl  ml-3"></i>
        </div>
    );
};

export default Header;
