import React, { useEffect, useState } from "react";
import Recipe from "./components/Recipe";
import "./Recipe.css";

// Edamam API credentials are read from the .env file (see .env.example)
const APP_ID = process.env.REACT_APP_EDAMAM_APP_ID;
const APP_KEY = process.env.REACT_APP_EDAMAM_APP_KEY;

const App = () => {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // The Edamam API needs a search term, so wait until the user searches
    if (!query) {
      return;
    }

    const getRecipes = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(
          `https://api.edamam.com/api/recipes/v2?type=public&q=${encodeURIComponent(
            query
          )}&app_id=${APP_ID}&app_key=${APP_KEY}`
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        setRecipes(data.hits || []);
      } catch (err) {
        setRecipes([]);
        setError("Could not load recipes. Please check your API keys and try again.");
      } finally {
        setLoading(false);
      }
    };

    getRecipes();
  }, [query]);

  const getSearch = (e) => {
    e.preventDefault();
    const term = search.trim();
    if (!term) {
      return;
    }
    setQuery(term);
    setSearch("");
  };

  return (
    <>
      <form onSubmit={getSearch}>
        <div className="MainDiv">
          <input
            type="text"
            value={search}
            placeholder="Search recipe..."
            onChange={(e) => setSearch(e.target.value)}
            className="MainInput"
          />
          <button type="submit" className="MainBtn">
            Search
          </button>
        </div>
      </form>

      {loading && <p style={{ textAlign: "center" }}>Loading recipes...</p>}
      {!loading && error && <p style={{ textAlign: "center" }}>{error}</p>}
      {!loading && !error && query && recipes.length === 0 && (
        <p style={{ textAlign: "center" }}>No recipes found for "{query}".</p>
      )}

      {!loading &&
        recipes.map((recipe, index) => (
          <Recipe
            key={index}
            title={recipe.recipe.label}
            image={recipe.recipe.image}
            ingredients={recipe.recipe.ingredients}
            healthLabels={recipe.recipe.healthLabels}
            cuisineType={recipe.recipe.cuisineType}
          />
        ))}
    </>
  );
};

export default App;
