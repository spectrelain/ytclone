import React from 'react';
import VideoCard from './VideoCard';

const likedItems = [
  { title: 'Happy Star time', channel: 'funnikitti', image: '/video_1.png', views: '1.7M' },
  { title: 'Install Gentoo', channel: 'GentooTutorials', image: '/video_2.png', views: '450K' },
  { title: 'My favorite night story', channel: 'BlackCat', image: '/video_3.png', views: '890K' },
  { title: 'AI eyecontacts', channel: 'ghosty science', image: '/video_5.png', views: '3.1M' },
  { title: 'Kali Linux Setup', channel: 'BlackCat', image: '/video_9.png', views: '1.2M' },
  { title: 'Designing a robot', channel: 'melancholic downtime', image: '/video_7.png', views: '730K' },
];

const Liked = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-white text-2xl font-roboto">Liked videos</h2>
        <span className="text-[#aaaaaa] text-sm font-roboto">{likedItems.length} videos</span>
      </div>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
        {likedItems.map((v, idx) => (
          <VideoCard
            key={idx}
            thumbnail={v.image}
            title={v.title}
            channelName={v.channel}
            channelImage={"/subscribe_" + ((idx % 5) + 1) + ".png"}
            views={v.views}
          />
        ))}
      </div>
    </div>
  );
};

export default Liked;


