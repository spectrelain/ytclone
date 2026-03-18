import React from 'react';

const recentVideos = [
  { title: 'Installing Gentoo in 2025', channel: 'GentooTutorials', image: '/video_2.png', views: '245K' },
  { title: 'AI Eye Contact Trick Explained', channel: 'Ghosty Science', image: '/video_5.png', views: '1.3M' },
  { title: 'Robotics: Build a Replica', channel: 'melancholic downtime', image: '/video_7.png', views: '981K' },
  { title: 'Kali Linux for Pentesting', channel: 'BlackCat', image: '/video_9.png', views: '612K' },
  { title: 'Web Dev: 10 Tips', channel: 'oneway door', image: '/video_6.png', views: '432K' },
  { title: 'Neuroscience of Focus', channel: 'rainbows', image: '/video_10.png', views: '213K' },
];

const shelves = [
  { title: 'History', image: '/video_3.png', to: '/history' },
  { title: 'Your videos', image: '/video_4.png', to: '/your-videos' },
  { title: 'Watch later', image: '/video_8.png', to: '/watch-later' },
  { title: 'Liked videos', image: '/video_12.png', to: '/liked' },
  { title: 'Playlists', image: '/video_11.png', to: '/playlists' },
];

const Library = () => {
  return (
    <div className="flex flex-col gap-10">
      <div>
        <h2 className="text-white text-2xl font-roboto mb-4">Library</h2>
        <div className="grid lg:grid-cols-5 sm:grid-cols-3 grid-cols-2 gap-6">
          {shelves.map((item, idx) => (
            <a key={idx} href={item.to} className="flex flex-col gap-2">
              <div className="w-full h-[120px] bg-[#1f1f1f] rounded-xl overflow-hidden">
                <img className="w-full h-full object-cover" src={item.image} alt={item.title} />
              </div>
              <span className="text-white text-sm font-roboto">{item.title}</span>
            </a>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-white text-xl font-roboto mb-4">Recent</h3>
        <div className="grid md:grid-cols-4 grid-cols-1 gap-8">
          {recentVideos.map((v, idx) => (
            <div key={idx} className="flex flex-col gap-3">
              <img className="w-full h-[180px] object-cover rounded" src={v.image} alt={v.title} />
              <div className="flex items-center gap-3">
                <img className="w-[36px] h-[36px] rounded-full object-cover border-2 border-white" src={"/subscribe_" + ((idx % 5) + 1) + ".png"} alt={v.channel} />
                <div className="flex flex-col">
                  <h4 className="text-white text-base font-roboto line-clamp-2">{v.title}</h4>
                  <span className="text-[#aaaaaa] text-sm font-roboto">{v.channel} • {v.views} views</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Library;


