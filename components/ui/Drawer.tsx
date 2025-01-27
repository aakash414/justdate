import React, { useState } from 'react';
import Kmeter from './Kmeter';
import Image from 'next/image';

const Drawer = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Unified handler for like/dislike actions
    const handleAction = (action: 'like' | 'dislike', event: React.MouseEvent) => {
        event.stopPropagation();
        setIsOpen(false);
        if (action === 'like') {
            console.log('Liked!');
        } else if (action === 'dislike') {
            console.log('Disliked!');
        }
        setTimeout(() => {
            window.scrollTo({ top: window.scrollY + window.innerHeight, behavior: 'smooth' });
        }, 1000);
    };

    return (
        <div>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={`absolute z-[100] bottom-0 left-0 w-full bg-[#F7EAEE] shadow-lg rounded-t-2xl py-5 transition-all duration-500 ease-in-out ${isOpen ? 'min-h-[500px]' : 'min-h-0'}`}
            >
                <div className="flex flex-col px-6 gap-3">
                    <div className="flex justify-center items-center h-1 w-10 mx-auto rounded-full bg-[#B7ABB5]"></div>
                    <div className='flex items-center gap-3'>
                        <p className="text-xl font-semibold font-poppins">Yasin</p>
                        <span className="text-base font-semibold">•</span>
                        <p className="text-base font-normal font-sans">21</p>
                    </div>
                    <div className='flex flex-row gap-3 '>
                        <div className='flex flex-row bg-[#FFFCF9] rounded-full p-2'>
                            <p className='text-base font-normal'>👩‍🎓</p>
                            <p className='text-base font-normal !font-sans'>Singer</p>
                        </div>
                        <div className='flex flex-row bg-[#FFFCF9] rounded-full p-2'>
                            <p className='text-base font-normal'>👩‍🎓</p>
                            <p className='text-base font-normal'>Model</p>
                        </div>
                    </div>
                    <Kmeter />
                    {isOpen && (
                        <div className={`overflow-hidden transition-all duration-10000 ease-in-out ${isOpen ? 'h-auto opacity-100' : 'h-0 opacity-0'}`}>
                            <div className='flex flex-col gap-6 justify-between text-base font-normal !font-sans'>
                                <div>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec purus nec enim facilisis tristique</p>
                                </div>
                                <div className='flex justify-center gap-3'>
                                    <button onClick={(e) => handleAction('dislike', e)}>
                                        <Image src="/icons/close.svg" alt='closelogo' width={60} height={60} />
                                    </button>
                                    <button onClick={(e) => handleAction('like', e)}>
                                        <Image src="/icons/heart.svg" alt='lovelogo' width={60} height={60} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Drawer;
