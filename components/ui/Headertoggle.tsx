"use client"
import React from 'react';

interface HeaderToggleProps {
    size: number;
    index: number;
  }
  
  const Headertoggle: React.FC<HeaderToggleProps> = ({ size, index }) => {    
    const translationMap = [
        ['translate-x-0', 'translate-x-[128%]', 'translate-x-[256%]'],
        ['translate-x-[128%]', 'translate-x-0', 'translate-x-0'],
        ['translate-x-[256%]', 'translate-x-[256%]', 'translate-x-[128%]'],
    ];

    return (
        <div className="flex gap-3 mx-10 z-50 relative mt-10">
            {[0, 1, 2].map((i) => (
                <div
                    key={i}
                    className={`absolute h-[2px] w-[28%] first:!bg-green-500 bg-black transition-transform duration-500 ease-in-out ${translationMap[i][index]}`}
                />
            ))}
        </div>
    );
};

export default Headertoggle;