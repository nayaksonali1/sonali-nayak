import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import MovieRow from './components/MovieRow'
import Footer from './components/Footer'
import { movies } from './data/movies'

function App() {
    // Group movies by category
    const categories = [...new Set(movies.map(movie => movie.category))];

    return (
        <div className="app">
            <Header />
            <Hero featuredMovie={movies[0]} />
            <div className="rows-container">
                {categories.map((category) => (
                    <MovieRow
                        key={category}
                        title={category}
                        movies={movies.filter(m => m.category === category)}
                    />
                ))}
            </div>
            <Footer />
        </div>
    )
}

export default App
