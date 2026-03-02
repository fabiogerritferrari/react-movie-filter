import { useState, useEffect } from 'react'

const arrayFilm = [
  { title: 'Inception', genre: 'Fantascienza' },
  { title: 'Il Padrino', genre: 'Thriller' },
  { title: 'Titanic', genre: 'Romantico' },
  { title: 'Batman', genre: 'Azione' },
  { title: 'Interstellar', genre: 'Fantascienza' },
  { title: 'Pulp Fiction', genre: 'Thriller' },
]

function App() {
  const [film, setFilm] = useState(arrayFilm);

  const [filteredFilm, setFilteredFilm] = useState(film);

  const [genreFilter, setGenreFilter] = useState('');
  const [titleFilter, setTitleFilter] = useState('')

  useEffect(() => {
    const filterGenre = film.filter((singleFilm) => singleFilm.genre.includes(genreFilter))
    setFilteredFilm(filterGenre)
  }, [genreFilter]);

  useEffect(() => {
    setFilteredFilm(film.filter((singleFilm) => singleFilm.title.toLowerCase().includes(titleFilter.toLowerCase())))
  }, [titleFilter])


  return (
    <>
      <header className='container'>
        <h1 className='text-center my-5'>Film</h1>
      </header>
      <main className='container'>
        <div className="input-group input-group mb-3">
          <span className="input-group-text">Filtra per titolo</span>
          <input type="text" className="form-control" onChange={(e) => setTitleFilter(e.target.value)} />
        </div>
        <select className="form-select" onChange={(e) => setGenreFilter(e.target.value)} >
          <option value={''}>Selezione il genere</option>
          {film.map((singleFilm, index) => {
            return (
              <option key={index} value={singleFilm.genre}>{singleFilm.genre}</option>
            )
          })}
        </select>
        <ul className='list-group  mt-5'>
          {filteredFilm.map((singleFilm, index) => {
            return (
              <li key={index} className='list-group-item'>
                {singleFilm.title}
              </li>
            )
          })}
        </ul>
      </main>
    </>
  )
}

export default App
