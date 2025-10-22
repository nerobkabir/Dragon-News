import React from 'react';
import Header from '../component/Heder';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div className='bg-gray-100 min-h-screen'>
            <header className='w-11/12 mx-auto py-2'>
                <Header></Header>
            </header>
            <main className='w-11/12 mx-auto py-2'>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default AuthLayout;