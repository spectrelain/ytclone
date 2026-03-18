import React from 'react';

const shorts = [
    { title: 'How I hacked my productivity', views: '1.2M', image: '/short_1.png' },
    { title: 'Linux tips you should know', views: '890K', image: '/short_2.png' },
    { title: 'This robot is alive?', views: '2.1M', image: '/short_3.png' },
    { title: 'Web dev in 60 seconds', views: '540K', image: '/short_4.png' },
    { title: 'AI eye contact trick', views: '3.4M', image: '/short_5.png' },
    { title: 'Cybersec red flags', views: '760K', image: '/short_6.png' },
];

const Shorts = () => {
    return (
        <div>
            <div className="flex items-center gap-2 mb-4">
                <h2 className="text-white text-xl font-roboto">Shorts</h2>
            </div>
            <div className="grid md:grid-cols-6 sm:grid-cols-3 grid-cols-2 gap-6">
                {shorts.map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-2 group">
                        <div className="w-full bg-[#1f1f1f] rounded-xl overflow-hidden relative">
                            <img className="w-full aspect-[9/16] object-cover group-hover:scale-[1.02] transition-transform" src={item.image} alt={item.title} />
                            <span className="absolute bottom-2 right-2 text-xs bg-black/80 text-white px-1.5 py-0.5 rounded">{item.views}</span>
                        </div>
                        <h3 className="text-white text-sm font-roboto leading-snug line-clamp-2">{item.title}</h3>
                        <span className="text-[#aaaaaa] text-xs font-roboto">{item.views} views</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Shorts;


