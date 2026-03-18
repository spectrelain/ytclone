import React from 'react';
import { BiLike } from 'react-icons/bi';
import { IoIosArrowDown, IoMdHome } from 'react-icons/io';
import { MdOutlineExplore, MdOutlineSubscriptions, MdOutlineVideoLibrary, MdOutlineWatchLater, MdVideoLibrary } from 'react-icons/md';
import { RiHistoryFill } from 'react-icons/ri';
import { SiYoutubeshorts } from 'react-icons/si';
import { NavLink } from 'react-router-dom';

const MenuItem = ({ icon, text, to }) => {
    return <NavLink to={to} className={({ isActive }) => `flex items-center w-full gap-4 ${isActive ? 'bg-[#383838] py-1.5' : ''} pl-8 pr-10`}>
        <button className='cursor-pointer text-white'>{icon}</button>
        <h4 className='text-lg text-white font-roboto capitalize font-semibold'>{text}</h4>
    </NavLink>
}

const Subscriptions = ({ image, channel }) => {
    return <div className={`flex items-center w-full gap-4  pl-8 pr-10 `}>
        <button className='cursor-pointer text-white'>
            <img className='w-[30px] h-[30px] rounded-full object-cover' src={image} alt={channel} />
        </button>
        <h4 className='text-lg text-white font-roboto capitalize font-semibold'>{channel}</h4>
    </div>
}

const Sidebar = () => {
    return (
        <div className={`sticky top-[50px] left-0`}>
            <div className='max-w-[250px] w-full h-screen bg-[#212121]  py-10 border-r-2 border-[#383838] border-t'>

                {/* navigation bar  */}
                <div className='flex flex-col gap-6 mb-8'>
                    <MenuItem to='/' text={'Home'} icon={<IoMdHome size={'1.5rem'} />} />
                    <MenuItem to='/explores' text={'Explores'} icon={<MdOutlineExplore size={'1.5rem'} />} />
                    <MenuItem to='/shorts' text={'Shorts'} icon={<SiYoutubeshorts size={'1.5rem'} />} />
                    <MenuItem to='/subscriptions' text={'Subscriptions'} icon={<MdOutlineSubscriptions size={'1.5rem'} />} />
                </div>

                {/* separate  */}
                <div className='w-full border-t-2 border-[#383838] mb-8'></div>

                {/* library  */}
                <div className='flex flex-col gap-6 mb-8'>
                    <MenuItem to='/library' text={'Library'} icon={<MdOutlineVideoLibrary size={'1.5rem'} />} />
                    <MenuItem to='/history' text={'History'} icon={<RiHistoryFill size={'1.5rem'} />} />
                    <MenuItem to='/your-videos' text={'Your Videos'} icon={<MdVideoLibrary size={'1.5rem'} />} />
                    <MenuItem to='/watch-later' text={'Watch later'} icon={<MdOutlineWatchLater size={'1.5rem'} />} />
                    <MenuItem to='/liked' text={'Liked Videos'} icon={<BiLike size={'1.5rem'} />} />
                    <MenuItem to='/more' text={'show more'} icon={<IoIosArrowDown size={'1.5rem'} />} />

                </div>
                {/* separate  */}
                <div className='w-full border-t-2 border-[#383838] mb-8'></div>

                <div className="flex flex-col gap-6 mb-8">
                    <Subscriptions channel={'BlackCat'} image={'/subscribe_3.png'} />
                    <Subscriptions channel={'funnikitti'} image={'/subscribe_1.png'} />
                    <Subscriptions channel={'GentooTutorials'} image={'/subscribe_2.png'} />
                    <Subscriptions channel={'melancholic downtime'} image={'/subscribe_4.png'} />
                    <Subscriptions channel={'ghosty science'} image={'/subscribe_5.png'} />
                </div>
            </div>
        </div>
    );
};

export default Sidebar;