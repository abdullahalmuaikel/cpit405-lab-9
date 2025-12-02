import { useState, useEffect } from "react";
import { useParams } from "react-router";

const Recipe = () => {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const id = params.id;

  const API_KEY = "c57bfb7e1e1a408f8670d4b32f296ae8";

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await fetch(
          `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`
        );
        const data = await response.json();
        setRecipe(data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch recipe:", err);
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="container">
        <p>Loading...</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container">
        <p>Recipe not found</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="recipe-detail-title">{recipe.title}</h1>

      <div className="recipe-detail">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-detail-image"
        />

        <div
          className="recipe-summary"
          dangerouslySetInnerHTML={{ __html: recipe.summary }}
        />

        <div className="recipe-section">
          <h2>Ingredients</h2>
          <ul className="ingredients-list">
            {recipe.extendedIngredients &&
              recipe.extendedIngredients.map((ingredient, index) => (
                <li key={index}>{ingredient.original}</li>
              ))}
          </ul>
        </div>

        <div className="recipe-section">
          <h2>Instructions</h2>
          {recipe.analyzedInstructions && recipe.analyzedInstructions[0] ? (
            <ol className="instructions-list">
              {recipe.analyzedInstructions[0].steps.map((step) => (
                <li key={step.number}>{step.step}</li>
              ))}
            </ol>
          ) : (
            <p dangerouslySetInnerHTML={{ __html: recipe.instructions }} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Recipe;
