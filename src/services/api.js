import axios from 'axios'

const api = axios.create({
  baseURL: 'https://restcountries.com/v3.1',
})

export async function getAllCountries() {
  const response = await api.get('/all?fields=name,flags,capital,region,population,cca3,continents')
  return response.data
}

export async function getCountriesByRegion(region) {
  const response = await api.get(`/region/${region}?fields=name,flags,capital,region,population,cca3,continents`)
  return response.data
}

export async function getCountryByCode(code) {
  const response = await api.get(`/alpha/${code}`)
  return response.data[0]
}

export async function getCountriesByName(name) {
  const response = await api.get(`/name/${name}?fields=name,flags,capital,region,population,cca3,continents`)
  return response.data
}
