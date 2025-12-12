import React from 'react';
import '../styles/MovieRow.css';

function MovieRow({ title, movies }) {
    return (
        <div className="row">
            <h2>{title}</h2>
            <div className="row__posters">
                {movies.map(movie => (
                    <img
                        key={movie.id}
                        className="row__poster"
                        src={movie.image}
                        alt={movie.title}
                    />
                ))}
            </div>
        </div>
    );
}

export default MovieRow;
