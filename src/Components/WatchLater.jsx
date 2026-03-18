import React from 'react';
import HorizontalVideoCard from './HorizontalVideoCard';

const items = [
    { title: 'The future of robotics', channel: 'melancholic downtime', views: '1.1M', image: '/video_7.png' },
    { title: 'Install Kali like a pro', channel: 'Ghosty Science', views: '822K', image: '/video_9.png' },
    { title: 'Neuroscience of sleep', channel: 'rainbows', views: '403K', image: '/video_5.png' },
];

const WatchLater = () => {
    return (
        <div className="flex gap-10">
            <div className="flex-1">
                <h2 className="text-white text-2xl font-roboto mb-4">Watch later</h2>
                <p className="text-[#aaaaaa] text-sm mb-6">Private • {items.length} videos</p>
                <div className="flex flex-col gap-6">
                    {items.map((item, idx) => (
                        <HorizontalVideoCard
                            key={idx}
                            thumbnail={item.image}
                            title={item.title}
                            channelName={item.channel}
                            views={item.views}
                            metaRight={'12:34'}
                        />
                    ))}
                </div>
            </div>
            <div className="w-[360px] hidden lg:block">
                <div className="bg-[#1f1f1f] rounded-xl overflow-hidden">
                    <img className="w-full h-[200px] object-cover" src="/video_8.png" alt="playlist cover" />
                </div>
                <div className="mt-4">
                    <h3 className="text-white text-xl font-roboto">Watch later</h3>
                    <p className="text-[#aaaaaa] text-sm">Your private list of videos to watch</p>
                </div>
            </div>
        </div>
    );
};

export default WatchLater;


