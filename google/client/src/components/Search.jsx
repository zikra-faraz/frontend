import React from "react";
import { useState, useEffect } from "react";
import { useDebounce } from "react-hooks";
import { useSearchData } from "./context/DataContext";
import { Links } from "react-router-dom";

function Search() {
  const { setSearchTerm } = useSearchData();
  return <div>Search</div>;
}

export default Search;
