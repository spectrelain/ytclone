import React from 'react';
import VideoCard from './VideoCard';

const contents = [
    {
        title: 'Happy Star time',
        image: '/video_1.png',
        channelImage: '/subscribe_1.png',
        channelName: 'funnikitti'
    },
    {
        title: 'install gentoo',
        image: '/video_2.png',
        channelImage: '/subscribe_2.png',
        channelName: 'GentooTutorials'
    },
    {
        title: 'My favorite night time story',
        image: '/video_3.png',
        channelImage: '/subscribe_3.png',
        channelName: 'BlackCat'
    },
    {
        title: 'A deep dive into the rosy rabbit hole',
        image: '/video_4.png',
        channelImage: '/subscribe_4.png',
        channelName: 'melancholic downtime'
    },
    {
        title: 'AI eyecontacts',
        image: '/video_5.png',
        channelImage: '/subscribe_5.png',
        channelName: 'ghosty science'
    },
    {
        title: 'install BlackARCH',
        image: '/video_11.png',
        channelImage: '/subscribe_5.png',
        channelName: 'ghosty science'
    },
    {
        title: 'Designing a robot replica',
        image: '/video_7.png',
        channelImage: '/subscribe_1.png',
        channelName: 'funnikitti'
    },
    {
        title: 'AI eyecontacts',
        image: '/video_5.png',
        channelImage: '/subscribe_1.png',
        channelName: 'funnikitti'
    },
    {
        title: 'lets meet in the metaverse',
        image: '/video_6.png',
        channelImage: '/subscribe_2.png',
        channelName: 'GentooTutorials'
    },
    {
        title: 'building a robot replica',
        image: '/video_7.png',
        channelImage: '/subscribe_3.png',
        channelName: 'BlackCat'
    },
    {
        title: 'picnic storytime',
        image: '/video_8.png',
        channelImage: '/subscribe_1.png',
        channelName: 'funnikitti'
    },
    {
        title: 'installing kali linux',
        image: '/video_9.png',
        channelImage: '/subscribe_3.png',
        channelName: 'BlackCat'
    },
    {
        title: 'Introduction to the wired',
        image: '/video_10.png',
        channelImage: '/subscribe_4.png',
        channelName: 'melancholic downtime'
    },
    {
        title: 'Hack the box: Episode 65',
        image: '/video_12.png',
        channelImage: '/subscribe_5.png',
        channelName: 'ghosty science'
    },

    {
        title: 'Story time',
        image: '/video_1.png',
        channelImage: '/subscribe_1.png',
        channelName: 'funnikitti'
    },
    {
        title: 'cat',
        image: '/video_2.png',
        channelImage: '/subscribe_2.png',
        channelName: 'GentooTutorials'
    },
    {
        title: 'Meloi of the dark night',
        image: '/video_3.png',
        channelImage: '/subscribe_3.png',
        channelName: 'BlackCat'
    },
    {
        title: 'Perfect responsive layouts',
        image: '/video_4.png',
        channelImage: '/subscribe_4.png',
        channelName: 'melancholic downtime'
    },
    {
        title: 'Science of seeing',
        image: '/video_5.png',
        channelImage: '/subscribe_5.png',
        channelName: 'ghosty science'
    },
    {
        title: 'AI seer: vision models explained',
        image: '/video_11.png',
        channelImage: '/subscribe_5.png',
        channelName: 'ghosty science'
    },
    {
        title: 'Night lights vlog',
        image: '/video_7.png',
        channelImage: '/subscribe_1.png',
        channelName: 'funnikitti'
    },
    {
        title: 'This is a song (lo‑fi mix)',
        image: '/video_5.png',
        channelImage: '/subscribe_1.png',
        channelName: 'funnikitti'
    },
    {
        title: 'Gentoo: init system basics',
        image: '/video_6.png',
        channelImage: '/subscribe_2.png',
        channelName: 'GentooTutorials'
    },
    {
        title: 'Kali shell tricks',
        image: '/video_7.png',
        channelImage: '/subscribe_3.png',
        channelName: 'BlackCat'
    },
    {
        title: 'One day in my life',
        image: '/video_8.png',
        channelImage: '/subscribe_1.png',
        channelName: 'funnikitti'
    },
    {
        title: 'Bug bounty essentials overview',
        image: '/video_9.png',
        channelImage: '/subscribe_3.png',
        channelName:  'BlackCat'
    },
    {
        title: 'Blackout: minimal UI design',
        image: '/video_10.png',
        channelImage: '/subscribe_4.png',
        channelName: 'melancholic downtime'
    },
    {
        title: 'Journey into large language models',
        image: '/video_12.png',
        channelImage: '/subscribe_5.png',
        channelName: 'ghosty science'
    },
]

const Content = () => {
    const randomViews = () => {
        const min = 1000;
        const max = 5000000;
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    return (
        <div>
            <div className="grid md:grid-cols-4 gap-8 grid-cols-1">
                {contents?.map((item, index) => (
                    <VideoCard
                        key={index}
                        thumbnail={item?.image}
                        title={item?.title}
                        channelName={item?.channelName}
                        channelImage={item?.channelImage}
                        views={randomViews()}
                    />
                ))}
            </div>
        </div>
    );
};

export default Content;