import React from 'react';

const SocialLink = () => {
    return (
        <div>
            <h1 className='text-2xl font-bold mb-3'>Login With</h1>
            <div className='space-y-3'>
                <button className='btn w-full'>Login With Google</button>
            <br />
            <button className='btn w-full'>Login With Github</button>
            </div>
        </div>
    );
};

export default SocialLink;