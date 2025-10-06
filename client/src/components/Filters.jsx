import React, { useState, useEffect } from "react";

const Filters = ({ search, setSearch, location, setLocation, industry, setIndustry, companies }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  const uniqueLocations = [...new Set(companies.map(c => c.address.city))];
  const uniqueIndustries = [...new Set(companies.map(c => c.industry))];

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300); 

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  
  useEffect(() => {
  if (debouncedSearch.trim() === "" || 
      companies.some(c => c.name.toLowerCase() === debouncedSearch.toLowerCase())) {
    setSuggestions([]);
  } else {
    const filtered = companies
      .filter(c => c.name.toLowerCase().includes(debouncedSearch.toLowerCase()))
      .slice(0, 5);
    setSuggestions(filtered);
  }
}, [debouncedSearch, companies]);

  // Handle suggestion click
  const handleSuggestionClick = (name) => {
    setSearch(name);
    setSuggestions([]);
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8 relative">
      
      {/* Search Input */}
      <div className="w-full md:w-64 relative">
        <input
          type="text"
          placeholder="Search by company name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
        />

        {/* Suggestions Dropdown */}
        {suggestions.length > 0 && (
          <ul className="absolute z-10 w-full bg-white border border-gray-200 rounded-lg shadow-md mt-1 max-h-48 overflow-y-auto">
            {suggestions.map((c) => (
              <li
                key={c._id}
                onClick={() => handleSuggestionClick(c.name)}
                className="px-4 py-2 cursor-pointer hover:bg-indigo-100"
              >
                {c.name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Location Filter */}
      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="w-full md:w-48 px-4 py-2 rounded-lg border border-gray-300 shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
      >
        <option value="">All Locations</option>
        {uniqueLocations.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>

      {/* Industry Filter  */}
      <select
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
        className="w-full md:w-48 px-4 py-2 rounded-lg border border-gray-300 shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
      >
        <option value="">All Industries</option>
        {uniqueIndustries.map((ind) => (
          <option key={ind} value={ind}>{ind}</option>
        ))}
      </select>
    </div>
  );
};

export default Filters;
