import React from 'react';
import image from "../assets/logo.png"
import { format } from 'date-fns';

const Navbar = () => {
    return (
        <div className='flex items-center flex-col justify-center'>
            <img  src={image} alt="" />
            <p className='text-2xl'>Journalism Without Fear or Favour</p>
            <p>{format(new Date(), "EEEE, MMMM MM, yyyy")}</p>
        </div>
    );
};

export default Navbar;