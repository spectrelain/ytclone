import React from 'react';
import { BsFillGrid3X3GapFill } from 'react-icons/bs';
import { CiSearch } from 'react-icons/ci';
import { FaBell } from 'react-icons/fa';
import { IoMdMic } from 'react-icons/io';
import { IoMenuSharp } from 'react-icons/io5';
import { RiVideoUploadLine } from 'react-icons/ri';

const Header = ({isOpen, setOpen}) => {
    return (
        <div className='w-full sticky top-0 left-0 z-50'>
            <div className='flex items-center justify-between md:gap-10 gap-4 bg-[#121212] h-[50px] w-full px-8'>
                {/* header left wrapper  */}
                <div className="flex items-center gap-8">
                    <button onClick={() => setOpen(!isOpen)} className='text-2xl font-bold text-white font-roboto cursor-pointer md:block hidden'><IoMenuSharp size={'1.5rem'} /></button>

                    <img className='md:max-w-[89px] w-full h-[20px] object-cover cursor-pointer' src="/logo.png" alt="logo" />
                </div>

                {/* search wrapper  */}
                <div className="md:max-w-[578px] max-w-[200px] w-full h-[40px] flex items-center">
                    <form className='w-full h-full flex items-center'>
                        <input className='md:max-w-[478px] w-full h-full border-[#323232] border-2 rounded-[2px] pl-3 outline-0 placeholder-white text-white text-lg font-roboto' type="text" placeholder='Search..' />
                        <button type='submit' className='w-[56px] h-full bg-[#323232] text-white font-bold cursor-pointer flex items-center justify-center'><CiSearch color='white' size={'1.5rem'} /></button>

                        <button type='submit' className='w-[56px] h-full bg-[#121212] text-white font-bold cursor-pointer flex items-center justify-center'><IoMdMic color='white' size={'1.5rem'} /></button>
                    </form>
                </div>


                {/* header right wrapper  */}
                <div className="flex items-center gap-8">
                    <button className='text-white font-bold cursor-pointer md:block hidden'><RiVideoUploadLine size={'1.5rem'} /></button>

                    <button className='text-white font-bold cursor-pointer md:block hidden'><BsFillGrid3X3GapFill size={'1.5rem'} /></button>

                    <button className='text-white font-bold cursor-pointer md:block hidden'><FaBell size={'1.5rem'} /></button>
                    <button className='w-[40px] h-[40px] cursor-pointer'>
                        <img className='w-[30px] h-[30px] object-cover rounded-full' src="/channel.jpg" alt="channel" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Header;