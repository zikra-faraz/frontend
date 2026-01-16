import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSearchData } from "./context/DataContext.jsx";
import Loader from "./Loader.jsx";
import Container from "./Container.jsx";
//to see current ot actual value of url use useLoaction
// to access value from url use useParams
// const {id} = useParams()

function Results() {
  const {
    getResultsForWebSearch,
    imageResults,
    getNews,
    getImageResults,
    webResults,
    searchTerm,
    setSearchTerm,
    newsResults,
    getVideoResults,
    videoResults,
    loading,
  } = useSearchData();
  const location = useLocation();

  useEffect(() => {
    getResultsForWebSearch("google");
    getNews("world Cup");
    getImageResults("rose");
    getVideoResults("animals");
  }, []);

  if (loading) return <Loader />;
  switch (location.pathname) {
    case "/search":
      return (
        <div className="dark:bg-slate-800">
          <Container>
            <div className="sm:px-56 flex flex-wrap justify-between space-y-6 py-20 dark:bg-slate-800">
              {webResults?.result?.map(({ href, title, body }, index) => (
                <div key={index} className="md:w-2/5 w-full ">
                  <a href={href} target="_blank" rel="noreferrer">
                    <p className="text-sm dark:text-white">
                      {href.length > 30 ? href.substring(0, 30) : href}
                    </p>
                    <p className="text-lg hover:underline dark:text-blue-300 text-blue-700  ">
                      {title}
                    </p>
                    <p className="text-lg  dark:text-white">
                      {body.length > 30 ? body.substring(0, 30) : body}...
                    </p>
                  </a>
                </div>
              ))}
            </div>
          </Container>
        </div>
      );

    case "/images":
      return (
        <>
          <div className="dark:bg-slate-800">
            <Container>
              <div className="flex flex-wrap justify-center items-center">
                {imageResults?.result?.map(
                  ({ image, title, thumbnail, url }) => (
                    <a href={url} target="_blank" rel="noreferrer" key={index}>
                      <img src={thumbnail} alt={title} loading="lazy" />
                      <a href={image} target="_blank">
                        Download
                      </a>

                      <p className="text-lg hover:underline dark:text-blue-300 text-blue-700  ">
                        {title}
                      </p>
                    </a>
                  )
                )}
              </div>
            </Container>
          </div>
        </>
      );

    case "/news":
      return <>n</>;
    case "/videos":
      return <>v</>;

    default:
      return "Error....";
  }
}

export default Results;
