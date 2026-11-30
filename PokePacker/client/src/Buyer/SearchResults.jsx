import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

function SearchResults() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q"); // READ URL
  const [results, setResults] = useState([]);
  const [itemID, setItemID] = useState("");

  // CALL WHEN PAGE LOADS
  useEffect(() => {
    async function getResults() {
      // GRAB SEARCH RESULTS FROM BACKEND
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/search?q=${query}`,
        );

        if (!response.ok) {
          setResults([]);
          return;
        }
        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error("Error: ", error);
      }
    }

    // CHECK VALID QUERY
    if (query) {
      getResults();
    }
  }, [query]);

  return (
    <div className="buyer-page">
      <h1> Results for: {query}</h1>
      <ul className="results-grid">
        {results.map((item) => (
          <li key={item.id}>
            <button className="result-card" onClick={() => navigate(`/item/${item.id}`)}>
              <img
                src={`${import.meta.env.VITE_API_URL}/media${item.image}`}
                style={{ maxWidth: "150px" }}
              />
            <strong>{item.listing_name}</strong>
            <span className="result-price">${item.price}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchResults;
