import React, { useState, useEffect } from "react";
import Card from "../Components/Card";

const News = () => {
  const [search, setSearch] = useState("India");
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "24e76f6e41f64d92986da3620dc12217";

  // Fetch News Function
  const getData = async (query = search) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&apiKey=${API_KEY}`
      );
      const jsonData = await response.json();

      if (jsonData.articles) {
        setNewsData(jsonData.articles);
      } else {
        setError("No articles found!");
        setNewsData([]);
      }
    } catch (err) {
      setError("Failed to fetch news. Please try again later.");
    }
    setLoading(false);
  };

  // Fetch on initial load
  useEffect(() => {
    getData();
  }, []);

  // Handle Search Input
  const handleInput = (e) => {
    setSearch(e.target.value);
  };

  // Handle Category Click
  const handleCategory = (category) => {
    setSearch(category);
    getData(category);
  };

  return (
    <div>
      <nav>
        <div>
          <h1>Trendy News</h1>
        </div>
        <ul>
          <a href="#">All News</a>
          <a href="#">Trending News</a>
        </ul>

        <div className="SearchBar">
          <input
            type="text"
            placeholder="Search News"
            value={search}
            onChange={handleInput}
          />
          <button onClick={() => getData(search)}>Search</button>
        </div>
      </nav>

      <div>
        <p className="p">Stay Updated With TrendyNews</p>
      </div>

      <div className="CategoryBtn">
        {[
          "Sports",
          "Politics",
          "Crime",
          "Weather",
          "Entertainment",
          "Health",
        ].map((category) => (
          <button key={category} onClick={() => handleCategory(category)}>
            {category}
          </button>
        ))}
      </div>

      <div>
        {loading && <p>Loading news...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && !error && <Card data={newsData} />}
      </div>
    </div>
  );
};

export default News;
