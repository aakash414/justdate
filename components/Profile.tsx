"use client";
import React from 'react';

const Profile = () => {
  

  return (
    <div className='relative h-screen w-screen overflow-hidden'>
      <div className='absolute inset-0 bg-gray-900'>
        <img src='https://images.unsplash.com/photo-1544005313-94ddf0286df2' className='object-cover h-full w-full' alt='profile' />
      </div>
    </div>
  );
};

export default Profile;
