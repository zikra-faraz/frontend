import React from "react";

//to get views number in  comma separated form
import { Link } from "react-router-dom";
import { BsFillCheckCircleFill } from "react-icons/bs";
import {
  demoThumbnailUrl,
  demoVideoTitle,
  demoChannelTitle,
} from "../utils/constants.jsx";

function VideoCard({
  video: {
    id: { videoId },
    snippet,
  },
}) {
  return (
    <Link to={`/video/${videoId}`}>
      <div className="flex flex-col mb-8 z-1">
        <div className="relative h-48 md:h-40 md:rounded-xl overflow-hidden  ">
          <img
            className="h-full w-full object-cover"
            src={snippet?.thumbnails?.high?.url || demoThumbnailUrl}
            alt={snippet?.title}
          />
        </div>
        <div className="flex text-white  mt-3">
          <div className="flex items-start">
            <div className="flex h-9 w-9 rounded-full overflow-hidden">
              <img
                className="h-full w-full object-cover"
                src={snippet?.thumbnails?.medium?.url || demoThumbnailUrl}
              />
            </div>
            <div className="flex flex-col ml-3 overflow-hidden">
              <span className="text-sm font-bold line-clamp-2">
                {snippet?.title.slice(0, 60) || demoVideoTitle.slice(0, 60)}
              </span>
              <span className="text-[12px] font-semibold mt-2 text-white/[0.7] flex items-center">
                {snippet?.channelTitle || demoChannelTitle}
                <BsFillCheckCircleFill className="text-white/[0.5] text-[12px] ml-1" />
              </span>
              {/* <div className="flex text-[12px] font-semibold text-white/[0.7] truncate overflow-hidden">
                            <span>{`${abbreviateNumber(
                                video?.stats?.views,
                                2
                            )} views`}</span>
                            <span className="flex text-[24px] leading-none font-bold text-white/[0.7] relative top-[-10px] mx-1">
                                .
                            </span>
                            <span className="truncate">
                                {video?.publishedTimeText}
                            </span>
                        </div> */}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default VideoCard;
