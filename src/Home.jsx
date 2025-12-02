import { useState } from "react";
import { Link } from "react-router";

const Home = () => {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");

  const API_KEY = "c57bfb7e1e1a408f8670d4b32f296ae8";

  async function handleSearch() {
    if (!query) {
      setError("Please enter a search term");
      return;
    }

    setError("");

    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?query=${query}&apiKey=${API_KEY}`
      );
      const data = await response.json();
      setRecipes(data.results);
    } catch (err) {
      setError("Failed to fetch recipes");
      console.error(err);
    }
  }

  function handleChange(e) {
    setQuery(e.target.value);
  }

  return (
    <div className="container">
      <h1 className="title">Recipe Finder</h1>

      <div className="search-box">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search for recipes (e.g., pasta)"
          className="input"
        />
        <button onClick={handleSearch} className="button">
          Search
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="recipes-grid">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="recipe-image"
            />
            <h3 className="recipe-title">{recipe.title}</h3>
            <Link to={`/recipe/${recipe.id}`} className="view-link">
              View Recipe
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
