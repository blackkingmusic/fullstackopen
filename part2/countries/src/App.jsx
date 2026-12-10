import { useEffect, useState } from 'react'
import axios from 'axios'
import Country from './Country'

const App = () => {
  const [countries, setCountries] = useState([])
  const [filter, setFilter] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then((response) => setCountries(response.data))
  }, [])

  const matches = countries.filter((country) =>
    country.name.common.toLowerCase().includes(filter.toLowerCase())
  )

  const showCountry = (country) => setSelected(country)

  return (
    <div>
      <div>
        find countries{' '}
        <input
          value={filter}
          onChange={(event) => {
            setFilter(event.target.value)
            setSelected(null)
          }}
        />
      </div>

      {filter === '' ? (
        <p>Type a country name to search</p>
      ) : matches.length > 10 ? (
        <p>Too many matches, specify another filter</p>
      ) : matches.length === 0 ? (
        <p>No matches</p>
      ) : matches.length === 1 ? (
        <Country country={matches[0]} />
      ) : (
        <div>
          {matches.map((country) => (
            <p key={country.name.common}>
              {country.name.common}{' '}
              <button onClick={() => showCountry(country)}>show</button>
            </p>
          ))}
          {selected && <Country country={selected} />}
        </div>
      )}
    </div>
  )
}

export default App
