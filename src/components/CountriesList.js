import React, { useEffect, useState } from "react";
import "../CountriesList.css";

const CountriesList = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const countriesPerPage = 16;
  const API_URL = "https://restcountries.com/v3.1/all?fields=name,flags";

  useEffect(() => {
    const fetchCountries = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
      setLoading(false);
    };

    fetchCountries();
  }, []);

  const totalPages = Math.ceil(countries.length / countriesPerPage);

  const startIndex = (currentPage - 1) * countriesPerPage;
  const endIndex = startIndex + countriesPerPage;
  const currentCountries = countries.slice(startIndex, endIndex);


  return (
    <div className="countries-list-container">
      <h1 className="title">Countries</h1>

      {loading ? (
        <p className="loading">Loading countries...</p>
      ) : (
        <div className="countries-grid">
          {currentCountries.map((country, index) => (
            <div key={index} className="country-card">
              <img src={country.flags.png} alt={country.name.common} />
              <p>{country.name.common}</p>
            </div>
            
          ))}
        </div>
      )}

      <div className="pagination">
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            className={`page-btn ${
              currentPage === index + 1 ? "active" : ""
            }`}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CountriesList;



