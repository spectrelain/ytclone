import React from 'react';
import { formatViews } from '../utils/format';

const HorizontalVideoCard = ({ thumbnail, title, channelName, views = '120K', metaRight }) => {
  return (
    <div className='flex gap-4'>
      <div className='relative'>
        <img className='w-[260px] h-[146px] object-cover rounded' src={thumbnail} alt={title} />
        {metaRight && (
          <span className='absolute bottom-2 right-2 text-xs bg-black/80 text-white px-1.5 py-0.5 rounded'>{metaRight}</span>
        )}
      </div>
      <div className='flex flex-col gap-1'>
        <h3 className='text-white text-lg font-roboto line-clamp-2'>{title}</h3>
        <span className='text-[#aaaaaa] text-sm font-roboto'>{channelName}</span>
        <span className='text-[#aaaaaa] text-xs font-roboto'>{typeof views === 'number' ? formatViews(views) : views} views</span>
      </div>
    </div>
  );
};

export default HorizontalVideoCard;


