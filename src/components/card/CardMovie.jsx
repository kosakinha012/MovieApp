import React, { useState } from 'react';
import { useMoviesAPI } from '../../hooks/useMoviesAPI';
import { useMovieDetails } from '../../hooks/useMoviesDetails';
import './CardMovie.css';
import { useOutletContext } from 'react-router';

import { addFavorite, removeFavorite } from '../../redux/slices/favoriteSlice';
import { useDispatch, useSelector } from 'react-redux';

function CardMovie({ movies }) {
  const { busca } = useOutletContext();
  const [filmeSelecionado, setFilmeSelecionado] = useState(null);
  const { movieData, loading } = useMoviesAPI(busca);
  const { details, loading: loadingDetails } = useMovieDetails(filmeSelecionado?.imdbID);

  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);

  const isFavorite = (id) => favorites.some(f => f.imdbID === id);

  const toggleFavorite = (filme) => {
    if (isFavorite(filme.imdbID)) {
      dispatch(removeFavorite(filme.imdbID));
    } else {
      dispatch(addFavorite(filme));
    }
  };

  return (
    <div>
      {(!movies && loading) && <p>Carregando...</p>}

      {(movieData || movieData)?.length > 0 ? (
        <div className="cards">
          {(movies || movieData).map((filme) => (
            <div
              key={filme.imdbID}
              className="card-movie"
              onClick={() => setFilmeSelecionado(filme)}
            >
              <div className="main">
                {filme.Poster !== "N/A" && (
                  <img src={filme.Poster} alt={filme.Title} />
                )}
                <div
                  className="favorite"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(filme);
                  }}
                >
                  <span style={{ color: isFavorite(filme.imdbID) ? 'purple' : 'gray' }}>💜</span>
                </div>
              </div>

              <div className="footer">
                <p className="titulo">{filme.Title}</p>
                <p className="descricao">{filme.Year}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        !loading && <p>Nenhum filme encontrado</p>
      )}

      {filmeSelecionado && (
        <div className="modal-overlay" onClick={() => setFilmeSelecionado(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {loadingDetails ? (
              <p>Carregando detalhes...</p>
            ) : details ? (
              <div className="modal-body">
                <img src={details.Poster} alt={details.Title} className="modal-img" />
                <div className="modal-info">
                  <h2>{details.Title}</h2>
                  <div className="modal-meta">
                    <span>{details.Year}</span> • <span>{details.Genre}</span> • <span>{details.Runtime}</span>
                  </div>
                  <div className="modal-rating">⭐ {details.imdbRating}/10</div>
                  <p className="modal-plot">{details.Plot}</p>
                  <div className="modal-buttons">
                    <button className="watch-btn">Watch now</button>
                    <button
                      className="fav-btn"
                      onClick={() => toggleFavorite(details)}
                    >
                      💜
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <p>Detalhes não disponíveis</p>
            )}
            <button className="close-btn" onClick={() => setFilmeSelecionado(null)}>×</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CardMovie;