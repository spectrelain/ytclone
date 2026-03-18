import React from 'react';
import HorizontalVideoCard from './HorizontalVideoCard';

const historyItems = [
  { title: 'Install BlackArch Fast', channel: 'Ghosty Science', image: '/video_11.png', meta: '2 days ago • 18:22' },
  { title: 'A deep dive into the rabbit hole', channel: 'melancholic downtime', image: '/video_4.png', meta: '4 days ago • 12:10' },
  { title: 'Neuroscience of Sleep', channel: 'rainbows', image: '/video_10.png', meta: '1 week ago • 9:05' },
  { title: 'Web Dev Tips', channel: 'oneway door', image: '/video_6.png', meta: '2 weeks ago • 15:42' },
];

const History = () => {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-white text-2xl font-roboto">History</h2>
      <div className="flex flex-col gap-6">
        {historyItems.map((item, idx) => (
          <HorizontalVideoCard
            key={idx}
            thumbnail={item.image}
            title={item.title}
            channelName={item.channel}
            views={item.meta}
            metaRight={undefined}
          />
        ))}
      </div>
    </div>
  );
};

export default History;


