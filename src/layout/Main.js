// import React from 'react';
// import Preloader from '../componrnts/Preloader.js';
// import MovieList from '../componrnts/MovieList.js';
// import './Main.css';

// class Main extends React.Component
// {
//     state = { movies:[] }
//     componentDidMount()
//     {
//         fetch('https://omdbapi.com/?apikey=b3c7bb94&s=Terminator')
//         .then(response => response.json())
//         .then(data => this.setState({movies:data.Search}))
//     }
//     render()
//     {
//         return(
//             <div className='main'>
//                 <div className='wrap'>
//                     {
//                         this.state.movies.length ? <MovieList movies={this.state.movies} /> : <Preloader />
//                     }
//                 </div>
//             </div>
//         )
//     }
// }
// export default Main;
import React from 'react';
import Preloader from '../componrnts/Preloader.js';
import MovieList from '../componrnts/MovieList.js';

class Main extends React.Component {
    state = { 
        movies: [],
        search: '', 
        loading: false
    }

    componentDidMount() {
        this.fetchMovies();
    }

    fetchMovies = () => {
        const { search } = this.state;
        if (!search) return;

        this.setState({ loading: true });

        fetch(`https://www.omdbapi.com/?apikey=b3c7bb94&s=${encodeURIComponent(search)}`)
            .then(response => response.json())
            .then(data => this.setState({ movies: data.Search || [], loading: false }))
            .catch(() => this.setState({ movies: [], loading: false }));
    }

    handleInputChange = (e) => {
        this.setState({ search: e.target.value });
    }

    handleSearch = () => {
        this.fetchMovies();
    }

    handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            this.fetchMovies();
        }
    }

    render() {
        const { movies, search, loading } = this.state;

        return (
            <div className='main'>
                <div className='wrap'>
                    {}
                    <div className="search-bar">
                        <input 
                            type="text" 
                            value={search} 
                            onChange={this.handleInputChange} 
                            onKeyPress={this.handleKeyPress} 
                            placeholder="Введите название фильма..." 
                        />
                        <button onClick={this.handleSearch}>Поиск</button>
                    </div>

                    {}
                    {loading ? <Preloader /> : (movies.length ? <MovieList movies={movies} /> : <p>Фильмы не найдены</p>)}
                </div>
            </div>
        );
    }
}

export default Main;
