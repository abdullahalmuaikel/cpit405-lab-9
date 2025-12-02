const About = () => {
  return (
    <div className="container">
      <h1 className="title">About</h1>
      <p className="about-text">
        Recipe Finder is a React application that allows users to search for recipes 
        and view recipe details including ingredients, instructions, and images.
      </p>
      <p className="about-text">
        This app uses the Spoonacular API to fetch recipe data.
      </p>
      <p className="about-text">
        <strong>Features:</strong>
      </p>
      <ul className="feature-list">
        <li>Search for recipes by keyword</li>
        <li>View recipe details with ingredients and instructions</li>
        <li>Beautiful recipe images</li>
      </ul>
    </div>
  );
};

export default About;
