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
// import React from 'react';
// import Preloader from '../componrnts/Preloader.js';
// import MovieList from '../componrnts/MovieList.js';

// class Main extends React.Component {
//     state = { 
//         movies: [],
//         search: '', 
//         loading: false
//     }

//     componentDidMount() {
//         this.fetchMovies();
//     }

//     fetchMovies = () => {
//         const { search } = this.state;
//         if (!search) return;

//         this.setState({ loading: true });

//         fetch(`https://www.omdbapi.com/?apikey=b3c7bb94&s=${encodeURIComponent(search)}`)
//             .then(response => response.json())
//             .then(data => this.setState({ movies: data.Search || [], loading: false }))
//             .catch(() => this.setState({ movies: [], loading: false }));
//     }

//     handleInputChange = (e) => {
//         this.setState({ search: e.target.value });
//     }

//     handleSearch = () => {
//         this.fetchMovies();
//     }

//     handleKeyPress = (e) => {
//         if (e.key === 'Enter') {
//             this.fetchMovies();
//         }
//     }

//     render() {
//         const { movies, search, loading } = this.state;

//         return (
//             <div className='main'>
//                 <div className='wrap'>
//                     {}
//                     <div className="search-bar">
//                         <input 
//                             type="text" 
//                             value={search} 
//                             onChange={this.handleInputChange} 
//                             onKeyPress={this.handleKeyPress} 
//                             placeholder="Введите название фильма..." 
//                         />
//                         <button onClick={this.handleSearch}>Поиск</button>
//                     </div>

//                     {}
//                     {loading ? <Preloader /> : (movies.length ? <MovieList movies={movies} /> : <p>Фильмы не найдены</p>)}
//                 </div>
//             </div>
//         );
//     }
// }

// export default Main;
import React from 'react';
import Pagination from '../componrnts/pagination/Pagination.js';
import MovieList from '../componrnts/MovieList.js';
import Preloader from '../componrnts/Preloader.js';

class Main extends React.Component {
    state = { 
        movies: [],
        search: '', 
        loading: false,
        page: 1,
        totalResults: 0,
        totalPages: 0
    }

    componentDidMount() {
        // раньше ты вызывал fetchMovies() тут, но если search пустой — запрос не пойдёт.
        // Оставляем вызов отключённым, чтобы не делать пустые запросы.
    }

    fetchMovies = async (page = this.state.page) => {
        const { search } = this.state;
        if (!search) return;

        this.setState({ loading: true });

        try {
            const res = await fetch(
                `https://www.omdbapi.com/?apikey=b3c7bb94&s=${encodeURIComponent(search)}&page=${page}`
            );
            const data = await res.json();

            const movies = data.Search || [];
            const totalResults = parseInt(data.totalResults, 10) || 0;
            const totalPages = totalResults ? Math.ceil(totalResults / 10) : 0;

            this.setState({
                movies,
                totalResults,
                totalPages,
                loading: false,
                page
            });
        } catch (err) {
            console.error(err);
            this.setState({ movies: [], loading: false });
        }
    }

    handleInputChange = (e) => {
        this.setState({ search: e.target.value });
    }

    handleSearch = () => {
        if (!this.state.search) return;
        // при новом поиске — возвращаемся на первую страницу
        this.setState({ page: 1 }, () => this.fetchMovies(1));
    }

    handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            if (!this.state.search) return;
            this.setState({ page: 1 }, () => this.fetchMovies(1));
        }
    }

    handlePageChange = (newPage) => {
        if (newPage === this.state.page) return;
        this.setState({ page: newPage }, () => this.fetchMovies(newPage));
    }

    render() {
        const { movies, search, loading, page, totalPages } = this.state;

        return (
            <div className='main'>
                <div className='wrap'>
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

                    {loading ? (
                        <Preloader />
                    ) : (
                        <>
                            {movies.length ? (
                                <>
                                    <MovieList movies={movies} />
                                    {/* пагинация */}
                                    <Pagination
                                        currentPage={page}
                                        totalPages={totalPages}
                                        onPageChange={this.handlePageChange}
                                    />
                                </>
                            ) : (
                                <p>Фильмы не найдены</p>
                            )}
                        </>
                    )}
                </div>
            </div>
        );
    }
}

export default Main;

