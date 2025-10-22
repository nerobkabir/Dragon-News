import React, { Suspense } from 'react';
import Categories from './Categories';

const LeftSide = () => {
    return (
        <div>
            <Suspense fallback="data loading">
                <Categories></Categories>
            </Suspense>
        </div>
    );
};

export default LeftSide;