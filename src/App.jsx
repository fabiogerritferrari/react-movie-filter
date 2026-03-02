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
  const [formData, setFormData] = useState({
    title: '',
    genre: ''
  })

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

  const handleFormData = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  const addFilm = (e) => {
    e.preventDefault();
    setFilm([...film, formData])
    setFilteredFilm([...filteredFilm, formData])
    setFormData({
      title: '',
      genre: ''
    })
  }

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
        <h2 className='mt-5'>Aggiungi un nuovo film</h2>
        <form onSubmit={addFilm} className='mt-3'>
          <div className="input-group input-group mb-3">
            <span className="input-group-text">Titolo</span>
            <input type="text" className="form-control"
              name='title'
              value={formData.title}
              onChange={handleFormData} />
          </div>
          <select className="form-select mb-3"
            name='genre'
            value={formData.genre}
            onChange={handleFormData} >
            <option value={''}>Selezione il genere</option>
            {film.map((singleFilm, index) => {
              return (
                <option key={index} value={singleFilm.genre}>{singleFilm.genre}</option>
              )
            })}
          </select>
          <button type='submit' className='btn btn-primary' > Aggiungi film</button>
        </form>
      </main>
    </>
  )
}

export default App
