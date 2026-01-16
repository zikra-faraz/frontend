import React, { useEffect } from "react";
import { useDataContext } from "../context/contextApi";
import { Sidebar, VideoCard } from "./index.js";
import Loader from "./SmallComponent/Loader.jsx";

function Feed() {
  const { loading, searchResults } = useDataContext();
  console.log(searchResults);
  console.log(loading);
  useEffect(() => {
    document.getElementById("root").classList.remove("custom-h");
  }, []);
  if (loading) return <Loader />;
  return (
    <div className="flex flex-row h-[calc(100%-56px)]">
      <Sidebar />

      <div
        className={`grow w-[calc(100%-240px)] md:w-[800px] h-full overflow-y-auto bg-black `}
      >
        <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-5 ">
          {!loading &&
            searchResults.map((item) => {
              if (item.id.kind !== "youtube#video") return false;

              return <VideoCard key={item?.id?.videoId} video={item} />;
            })}
        </div>
      </div>
    </div>
  );
}

export default Feed;
