import { useState, useEffect, useCallback } from "react";
import { searchAddress } from "@/services/geocodingService";

export default function SearchBar({ onResultSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const debouncedSearch = useCallback(
    async (searchQuery) => {
      if (!searchQuery.trim()) {
        setResults([]);
        return;
      }
      
      setLoading(true);
      try {
        const res = await searchAddress(searchQuery);
        // Sort results alphabetically by display_name
        const sortedResults = res.sort((a, b) => 
          a.display_name.localeCompare(b.display_name)
        );
        setResults(sortedResults);
      } catch (error) {
        console.error("Search error:", error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      debouncedSearch(query);
    }, 300); // 300ms delay

    return () => clearTimeout(timeoutId);
  }, [query, debouncedSearch]);

  return (
    <div className="absolute top-6 left-1/2 -translate-x-1/2 z-1200 w-full max-w-md">
      <div className="flex shadow rounded-xl overflow-hidden bg-white/80 backdrop-blur">
        <input
          type="text"
          className="w-full px-4 py-3 bg-transparent outline-none"
          placeholder="Search for address, place or city..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <div className="px-4 py-3 bg-blue-500 text-white font-bold shrink-0">
          {loading ? "Searching..." : "Type to search"}
        </div>
      </div>
      {results.length > 0 && (
        <div className="bg-white border rounded-xl shadow mt-1">
          {results.map((r, idx) => (
            <button key={idx}
              className="block w-full text-left px-4 py-2 hover:bg-blue-50"
              onClick={()=>{
                onResultSelect({lat:parseFloat(r.lat),lng:parseFloat(r.lon),label:r.display_name});
                setResults([]);
                setQuery('');
              }}>
              {r.display_name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
