import React, { useState } from 'react';



const categories = [
    'all',
    'NeuroScience',
    'FrontEnd',
    'web development',
    'Robotics',
    'Linux',
    'CyberSecurity',
    'Stories',
    'AI',
    'Interviews',
]

const FilterCategory = () => {
    const [activeCategory, setCategory] = useState(0);
    return (
        <div className='w-full px-8  py-3 border-t border-[#383838] border-b  scrollbar-none bg-[#121212] flex items-center justify-between sticky top-[50px] right-0 gap-4 overflow-x-auto'>
            {
                categories?.map((item, index) => (
                    <button onClick={() => setCategory(index)} className={`px-6 py-3 cursor-pointer  rounded-3xl md:text-base text-sm  font-roboto capitalize ${activeCategory === index ? 'bg-white text-black' : 'bg-[#383838] text-white'}`}>{item}</button>
                ))
            }
        </div>
    );
};

export default FilterCategory;