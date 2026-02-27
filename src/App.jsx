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
  const [filter, setfilter] = useState('');

  useEffect(() => {
    const filterGenre = film.filter((singleFilm) => singleFilm.genre.includes(filter))
    setFilteredFilm(filterGenre)
  }, [filter]);

  return (
    <>
      <header className='container'>
        <h1 className='text-center my-5'>Film</h1>
      </header>
      <main className='container'>
        <select className="form-select" onChange={(e) => setfilter(e.target.value)} >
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
