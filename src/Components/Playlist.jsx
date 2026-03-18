import React from 'react';

const playlists = [
    { title: 'Linux essentials', count: 24, image: '/video_11.png' },
    { title: 'AI and Neuroscience', count: 18, image: '/video_10.png' },
    { title: 'Web dev crash stuff', count: 12, image: '/video_6.png' },
];

const Playlist = () => {
    return (
        <div>
            <h2 className="text-white text-xl font-roboto mb-6">Playlists</h2>
            <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
                {playlists.map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-3">
                        <div className="relative">
                            <img className="w-full h-[180px] object-cover rounded" src={item.image} alt={item.title} />
                            <div className="absolute bottom-2 right-2 bg-[#0f0f0f]/80 text-white text-xs px-2 py-1 rounded">
                                {item.count} videos
                            </div>
                        </div>
                        <h3 className="text-white text-lg font-roboto">{item.title}</h3>
                        <span className="text-[#aaaaaa] text-sm font-roboto">View full playlist</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Playlist;


