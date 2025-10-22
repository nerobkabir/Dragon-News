import React from 'react';
import LeftSide from '../component/LeftSide';
import RightSide from '../component/RightSide';
import { Outlet } from 'react-router';

const Home = () => {
    return (
        <div className='w-11/12 mx-auto py-3 grid grid-cols-12'>
           
            <aside  className='col-span-3 sticky top-0 h-fit'>
            <LeftSide></LeftSide>
           </aside>
           <section className='col-span-6 gap-5'>
            <Outlet></Outlet>
           </section>
           <aside className='col-span-3 sticky top-0 h-fit'>
            <RightSide></RightSide>
           </aside>
           
        </div>
    );
};

export default Home;