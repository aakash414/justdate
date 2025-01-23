"use client"
import React from 'react';

const Headertoggle = () => {
    const [index, setIndex] = React.useState(0);
    const [size, setSize] = React.useState(3);
    
    React.useEffect(() => {
        const interval = setInterval(() => {
          setIndex((prevIndex) => (prevIndex === 2 ? 0 : prevIndex + 1));
        }, 1000); 
    
        return () => clearInterval(interval);
    }, []);

    const translationMap = [
        ['translate-x-0', 'translate-x-full', 'translate-x-[200%]'],
        ['translate-x-[200%]', 'translate-x-0', 'translate-x-full'],
        ['translate-x-full', 'translate-x-[200%]', 'translate-x-0']
    ];

    return (
        <div className="flex gap-3 relative mx-10">
            {[0, 1, 2].map((i) => (
                <div
                    key={i}
                    className={`absolute h-[2px] w-1/${translationMap.length} last:bg-green-500 bg-black transition-transform duration-500 ease-in-out ${translationMap[index][i]}`}
                />
            ))}
        </div>
    );
};

export default Headertoggle;