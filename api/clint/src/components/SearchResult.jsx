import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDataContext } from "../context/contextApi";
import { fetchDataFromApi } from "../utils/api";
import { SearchResultVideoCard, Sidebar } from "./index";

function SearchResult() {
  const { searchQuery } = useParams();
  const [result, setResult] = useState();
  const { setLoading } = useDataContext();
  useEffect(() => {
    document.getElementById("root").classList.remove("custom-h");
    searchResult();
  }, [searchQuery]);

  const searchResult = () => {
    setLoading(true);
    fetchDataFromApi(`search?part=snippet,id&q=${searchQuery}`).then((data) => {
      setResult(data?.items);
      setLoading(false);
    });
  };
  return (
    <div className="flex flex-row h-[calc(100%-56px)]">
      <Sidebar />
      <div className="grow w-[calc(100%-240px)] h-full overflow-y-auto bg-black">
        <div className="grid grid-cols-1 gap-2 p-5">
          {result?.map((item) => {
            if (item.id.kind !== "youtube#video") return false;
            return (
              <SearchResultVideoCard key={item?.id?.videoId} video={item} />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default SearchResult;
