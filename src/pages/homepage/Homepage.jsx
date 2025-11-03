import React from 'react'
import CardMovie from '../../components/card/CardMovie'
import { useMoviesAPI } from '../../hooks/useMoviesAPI'
import { useOutletContext } from 'react-router'
import "./Homepage.css";

// Lista fixa de destaques para o carrossel
const destaques = [
  {
    Title: "Harry Potter",
    Poster: "https://m.media-amazon.com/images/I/71rNJQ2g-EL._AC_SL1000_.jpg",
    Year: "2001",
    Type: "Fantasy",
  },
  {
    Title: "Inception",
    Poster: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SL1500_.jpg",
    Year: "2010",
    Type: "Sci-Fi",
  },
  {
    Title: "Avengers: Endgame",
    Poster: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg",
    Year: "2019",
    Type: "Action",
  },
  {
    Title: "Interstellar",
    Poster: "https://m.media-amazon.com/images/I/71y9W2z6n8L._AC_SL1024_.jpg",
    Year: "2014",
    Type: "Sci-Fi",
  },
];

function Homepage() {
  const { busca } = useOutletContext();
  const { movieData, loading, error } = useMoviesAPI(busca);

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>{error}</p>;

  const filmeDestaque = movieData?.length ? movieData[0] : null;

  return (
    <div className="homepage">
      {/* Se tiver busca → mostra resultado; senão → carrossel */}
      {busca ? (
        filmeDestaque && (
          <div
            className="homepage-banner"
            style={{
              backgroundImage: `url(${filmeDestaque.Poster})`,
            }}
          >
            <div className="banner-overlay">
              <div className="banner-info">
                <h1>{filmeDestaque.Title}</h1>
                <p>
                  {filmeDestaque.Year} |{" "}
                  {filmeDestaque.Type?.toUpperCase() || "Movie"}
                </p>
                <div className="banner-buttons">
                  <button className="watch-btn">Watch now</button>
                  <button className="fav-btn">♡</button>
                </div>
              </div>
            </div>
          </div>
        )
      ) : (
        <div className="carousel-container">
          <div className="carousel">
            {destaques.map((filme, index) => (
              <div
                key={index}
                className="carousel-slide"
                style={{ backgroundImage: `url(${filme.Poster})` }}
              >
                <div className="banner-overlay">
                  <div className="banner-info">
                    <h1>{filme.Title}</h1>
                    <p>
                      {filme.Year} | {filme.Type}
                    </p>
                    <div className="banner-buttons">
                      <button className="watch-btn">Watch now</button>
                      <button className="fav-btn">♡</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="homepage-movies">
        <CardMovie />
      </div>
    </div>
  );
}

export default Homepage;
