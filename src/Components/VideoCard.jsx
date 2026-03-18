import React from 'react';
import { formatViews } from '../utils/format';

const VideoCard = ({ thumbnail, title, channelName, channelImage, views = '1.7M', duration = '12:34' }) => {
  return (
    <div className='flex flex-col gap-3'>
      <div className='relative'>
        <img className='w-full max-h-[200px] h-full object-cover rounded' src={thumbnail} alt={title} />
        <span className='absolute bottom-2 right-2 text-xs bg-black/80 text-white px-1.5 py-0.5 rounded'>{duration}</span>
      </div>
      <div className='flex items-center gap-4'>
        <img className='w-[40px] h-[40px] rounded-full border-2 border-white object-cover' src={channelImage} alt={channelName} />
        <div className='flex flex-col gap-1'>
          <h3 className='text-white text-base font-roboto line-clamp-2'>{title}</h3>
          <span className='text-[#aaaaaa] text-sm font-roboto'>{channelName}</span>
          <span className='text-[#aaaaaa] text-sm font-roboto'>{typeof views === 'number' ? formatViews(views) : views} views</span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;


