import React, { useState } from 'react';
import Kmeter from './Kmeter';

const Drawer = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={`absolute z-[100] bottom-0 left-0 w-full max-h-[1000px] bg-[#F7EAEE] shadow-lg rounded-t-3xl py-5 transition-all duration-500 ease-in-out ${isOpen ? 'min-h-[400px]' : 'min-h-0'}`}
            >
                <div className="flex flex-col px-6">
                    <div className="flex justify-center items-center h-1 w-10 mx-auto rounded-full bg-[#B7ABB5]"></div>
                    <div className='flex'>
                        <p className="text-2xl font-bold">Name</p>
                        <p className="text-2xl font-semibold">21</p>
                    </div>
                    <div className='flex flex-row gap-3'>
                        <div className='flex flex-row bg-[#FFFCF9] rounded-full p-2'>
                            <p className='text-xs font-semibold'>👩‍🎓</p>
                            <p className='text-xs font-semibold'>#tag1</p>
                        </div>
                        <div className='flex flex-row bg-[#FFFCF9] rounded-full p-2'>
                            <p className='text-xs font-semibold'>👩‍🎓</p>
                            <p className='text-xs font-semibold'>#tag1</p>
                        </div>
                    </div>
                    <Kmeter />
                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
                        {isOpen && (
                            <div>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                <p className="text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Drawer;
