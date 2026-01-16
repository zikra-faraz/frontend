import { createContext, useContext, useState, useEffect } from "react";
import { fetchDataFromApi } from "../utils/api";

export const DataContext = createContext();

export const YtDataContext = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("New");
  const [mobileMenu, setMobileMenu] = useState(false);
  useEffect(() => {
    console.log(selectedCategory);
    fetchSelectedCategoryData(selectedCategory);
  }, [selectedCategory]);

  const fetchSelectedCategoryData = (query) => {
    setLoading(true);
    fetchDataFromApi(`search?part=snippet,id&q=${query}`).then((data) => {
      console.log(data.items);
      setSearchResults(data.items);
      setLoading(false);
    });
  };
  return (
    <DataContext.Provider
      value={{
        loading,
        setLoading,
        searchResults,
        selectedCategory,
        setSelectedCategory,
        mobileMenu,
        setMobileMenu,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useDataContext = () => {
  return useContext(DataContext);
};
