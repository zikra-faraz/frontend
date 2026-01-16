import { createContext, useContext, useState } from "react";

export const DataContext = createContext();
const baseUrl = "https://google-api31.p.rapidapi.com/";
export const DataContextProvider = ({ children }) => {
  const [webResults, setWebResults] = useState([]);
  const [newsResults, setNewsResults] = useState([]);
  const [imageResults, setImageResults] = useState([]);
  const [videoResults, setVideoResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const getResultsForWebSearch = async (url) => {
    setLoading(true);
    const requestedData = {
      text: url,
      safesearch: "off",
      timelimit: "",
      region: "wt-wt",
      max_results: 20,
    };
    const response = await fetch(`${baseUrl}websearch`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
        "X-RapidAPI-Host": "google-api31.p.rapidapi.com",
      },

      body: JSON.stringify(requestedData),
    });
    const data = await response.json();
    console.log(data);
    setWebResults(data);
    setLoading(false);
  };

  const getNews = async (url) => {
    setLoading(true);
    const requestedData = {
      text: url,
      region: "wt-wt",
      max_results: 25,
    };
    const response = await fetch(baseUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
        "X-RapidAPI-Host": "google-api31.p.rapidapi.com",
      },
      body: JSON.stringify(requestedData),
    });
    const data = await response.json();
    console.log(data);
    setNewsResults(data);
    setLoading(false);
  };

  const getImageResults = async (url) => {
    setLoading(true);
    const requestedData = {
      text: url,
      safesearch: "off",
      region: "wt-wt",
      color: "",
      size: "",
      type_image: "",
      layout: "",
      max_results: 100,
    };

    const response = await fetch(`${baseUrl}imagesearch`, {
      method: "POST",

      headers: {
        "content-type": "application/json",
        "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
        "X-RapidAPI-Host": "google-api31.p.rapidapi.com",
      },
      body: JSON.stringify(requestedData),
    });
    const data = await response.json();
    console.log(data);
    setImageResults(data);
    setLoading(false);
  };

  const getVideoResults = async (url) => {
    setLoading(true);
    const requestedData = {
      text: url,
      safesearch: "off",
      timelimit: "",
      duration: "",
      resolution: "",
      region: "wt-wt",
      max_results: 50,
    };
    const response = await fetch(`${baseUrl}videosearch`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
        "X-RapidAPI-Host": "google-api31.p.rapidapi.com",
      },
      body: JSON.stringify(requestedData),
    });
    const data = await response.json();
    console.log(data);
    setVideoResults(data);
    setLoading(false);
  };
  return (
    <DataContext.Provider
      value={{
        getResultsForWebSearch,
        getNews,
        webResults,
        searchTerm,
        setSearchTerm,
        loading,
        getImageResults,
        imageResults,
        newsResults,
        getVideoResults,
        videoResults,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
export const useSearchData = () => useContext(DataContext);
// Purpose:

// GET: The GET method is used for requesting data from a specified resource. It is intended for safe and idempotent operations, which means it should not have any side effects on the server, and multiple identical requests should produce the same result.
// POST: The POST method is used for submitting data to be processed to a specified resource. It is intended for non-idempotent operations, meaning multiple identical requests may produce different results (e.g., creating a new resource on the server).

//Data in URL:

// GET: Data is appended to the URL in the form of query parameters. This means the data is visible in the URL, making it less secure for sensitive information.
// POST: Data is sent in the request body, which is not visible in the URL. This makes it a more secure method for sending sensitive data.

// Security:

// GET: Because data is visible in the URL, it's less secure for sensitive information. Passwords, API keys, or other confidential data should not be included in GET requests.
// POST: Since data is sent in the request body, it's a more secure method for sending sensitive information.
// Use Cases:

// GET: Suitable for requests that retrieve data, search queries, or navigate to web pages. It should not be used for actions that change server state.
// POST: Used for submitting forms, uploading files, making complex API requests, or any action that results in a change on the server.

// Certainly! Idempotency means that no matter how many times you perform the same operation, the result remains the same.

// For GET:
// In simple words, a GET request is idempotent. If you make the same GET request multiple times, it's like asking for information, and it won't change the information itself. For example, if you ask "What's 2 + 2?" repeatedly, you'll always get the same answer, 4. It doesn't change anything.

// For POST:
// A POST request is not idempotent. When you make a POST request, you're telling the server to do something, like adding a new record to a database. If you make the same POST request multiple times, it could create multiple records. It's like telling someone to "add one more chair" each time you ask. If you ask repeatedly, you'll end up with more chairs, and the result changes with each request.

// In simple terms, idempotency is about whether the same request, when repeated, changes the result or not. GET requests don't change things (idempotent), while POST requests can (not idempotent).
