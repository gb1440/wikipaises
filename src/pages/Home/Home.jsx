import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Card from '../../components/Card/Card'
import { getAllCountries, getCountriesByRegion, getCountriesByName } from '../../services/api'
import styles from './Home.module.css'

const PAISES_POR_PAGINA = 8

function Home() {
  const [paises, setPaises] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [busca, setBusca] = useState('')
  const [paginaAtual, setPaginaAtual] = useState(1)
  const [erro, setErro] = useState(null)

  const location = useLocation()
  const navigate = useNavigate()
  const params = new URLSearchParams(location.search)
  const regiaoFiltrada = params.get('region') || ''

  // Busca países quando muda a região
  useEffect(() => {
    async function buscarPaises() {
      setCarregando(true)
      setErro(null)
      setPaginaAtual(1)
      setBusca('')
      try {
        let dados
        if (regiaoFiltrada) {
          dados = await getCountriesByRegion(regiaoFiltrada)
        } else {
          dados = await getAllCountries()
        }
        // ordena por população decrescente
        dados.sort((a, b) => b.population - a.population)
        setPaises(dados)
      } catch (e) {
        setErro('Erro ao carregar os países. Tente novamente.')
      } finally {
        setCarregando(false)
      }
    }
    buscarPaises()
  }, [regiaoFiltrada])

  // Filtra pelo nome digitado
  const paisesFiltrados = busca.trim()
    ? paises.filter((p) =>
      p.name?.common?.toLowerCase().includes(busca.toLowerCase())
    )
    : paises

  const totalPaginas = Math.ceil(paisesFiltrados.length / PAISES_POR_PAGINA)
  const inicio = (paginaAtual - 1) * PAISES_POR_PAGINA
  const paginaAtualPaises = paisesFiltrados.slice(inicio, inicio + PAISES_POR_PAGINA)

  function handleBusca(e) {
    setBusca(e.target.value)
    setPaginaAtual(1)
  }

  function handleFiltroRegiao(e) {
    const valor = e.target.value
    if (valor) {
      navigate(`/?region=${valor}`)
    } else {
      navigate('/')
    }
  }

  return (
    <div className={styles.pagina}>
      <h1 className={styles.titulo}>Explore o Atlas</h1>

      <div className={styles.controles}>
        <div className={styles.busca}>
          <input
            type="text"
            placeholder="Pesquise por nação, capital ou história..."
            value={busca}
            onChange={handleBusca}
          />
        </div>

        <select
          className={styles.select}
          value={regiaoFiltrada}
          onChange={handleFiltroRegiao}
        >
          <option value="">Todos os Continentes</option>
          <option value="Americas">Américas</option>
          <option value="Europe">Europa</option>
          <option value="Asia">Ásia</option>
          <option value="Africa">África</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      {carregando && <div className={styles.carregando}>Carregando países...</div>}

      {erro && <div className={styles.mensagem}>{erro}</div>}

      {!carregando && !erro && (
        <>
          <div className={styles.grid}>
            {paginaAtualPaises.length > 0 ? (
              paginaAtualPaises.map((pais) => (
                <Card key={pais.cca3} pais={pais} />
              ))
            ) : (
              <div className={styles.mensagem}>Nenhum país encontrado.</div>
            )}
          </div>

          {totalPaginas > 1 && (
            <div className={styles.paginacao}>
              <button
                className={styles.btnPag}
                onClick={() => setPaginaAtual((p) => p - 1)}
                disabled={paginaAtual === 1}
              >
                Anterior
              </button>

              <span className={styles.infoPag}>
                Página {paginaAtual} de {totalPaginas}
              </span>

              <button
                className={styles.btnPag}
                onClick={() => setPaginaAtual((p) => p + 1)}
                disabled={paginaAtual === totalPaginas}
              >
                Próximo
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Home
