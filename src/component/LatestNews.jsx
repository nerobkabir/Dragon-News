import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-5 bg-gray-200 p-3 '>
            <p className='bg-red-600 p-2 text-white'>Latest</p>
        
            <Marquee className='flex gap-2 ' pauseOnHover={true} speed={80}>
                <p >Match Highlights: Germany vs Spain — as it happened ! Match Highlights: Germany vs Spain as...</p>
            </Marquee>
        </div>
    );
};

export default LatestNews;