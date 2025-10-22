import React from 'react';
import Navbar from '../component/Navbar';
import { Outlet } from 'react-router';
import LatestNews from '../component/LatestNews';
import Heder from '../component/Heder';


const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            <section className='w-11/12 mx-auto my-3'>
                <LatestNews></LatestNews>
            </section>
            <Heder></Heder>
            <main>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default Root;