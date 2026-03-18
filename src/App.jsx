import { useState } from "react"
import Content from "./Components/Content"
import Shorts from "./Components/Shorts"
import WatchLater from "./Components/WatchLater"
import Playlist from "./Components/Playlist"
import FilterCategory from "./Components/FilterCategory"
import Header from "./Components/Header"
import Sidebar from "./Components/Sidebar"
import { Routes, Route } from "react-router-dom"
import Library from "./Components/Library"
import History from "./Components/History"
import Liked from "./Components/Liked"

function App() {

  const [isOpen, setOpen] = useState(true);
  console.log(isOpen)

  return (
    <div>

      <div>
        <div className="flex flex-col">
          {/* header section  */}
          <Header isOpen={isOpen} setOpen={setOpen} />

          <div className="flex justify-between">
            {/* side bar  */}
            {
              isOpen && <div>
                <Sidebar />
              </div>
            }

            {/* content wrapper  */}
            <div className={`flex flex-col ${isOpen ? 'w-[calc(100%-250px)]' : 'w-full'} `}>
              {/* filter category  */}
              <FilterCategory />

              {/* contents  */}
              <div className="px-8 bg-[#121212] py-8">
                <Routes>
                  <Route path="/" element={<Content />} />
                  <Route path="/explores" element={<Content />} />
                  <Route path="/shorts" element={<Shorts />} />
                  <Route path="/subscriptions" element={<Content />} />
                  <Route path="/library" element={<Library />} />
                  <Route path="/history" element={<History />} />
                  <Route path="/your-videos" element={<div className='text-white'>Your Videos Page</div>} />
                  <Route path="/watch-later" element={<WatchLater />} />
                  <Route path="/playlists" element={<Playlist />} />
                  <Route path="/liked" element={<Liked />} />
                  <Route path="/more" element={<div className='text-white'>More Page</div>} />
                </Routes>
              </div>

            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default App
