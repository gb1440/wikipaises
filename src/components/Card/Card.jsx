import { Link } from 'react-router-dom'
import styles from './Card.module.css'

function formatarPopulacao(num) {
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + 'B HABITANTES'
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M HABITANTES'
  if (num >= 1_000) return (num / 1_000).toFixed(1) + ' mil HABITANTES'
  return num + ' HABITANTES'
}

function getBadgeClass(regiao) {
  const mapa = {
    'Americas': 'americas',
    'Europe': 'europe',
    'Asia': 'asia',
    'Africa': 'africa',
    'Oceania': 'oceania',
    'Antarctic': 'antártica'
  }
  return mapa[regiao] || 'americas'
}

function Card({ pais }) {
  const nome = pais.name?.common || 'Desconhecido'
  const bandeira = pais.flags?.png || ''
  const capital = pais.capital?.[0] || 'N/A'
  const regiao = pais.region || 'N/A'
  const populacao = pais.population || 0
  const codigo = pais.cca3

  return (
    <Link to={`/country/${codigo}`} className={styles.card}>
      <img
        src={bandeira}
        alt={`Bandeira de ${nome}`}
        className={styles.bandeira}
        loading="lazy"
      />
      <div className={styles.info}>
        <div className={styles.cabecalho}>
          <h3 className={styles.nome}>{nome}</h3>
          <span className={`${styles.badge} ${styles[getBadgeClass(regiao)]}`}>
            {regiao}
          </span>
        </div>

        <div className={styles.linha}>
          <span>{capital}</span>
        </div>

        <p className={styles.populacao}>
          {formatarPopulacao(populacao)}
        </p>
      </div>
    </Link>
  )
}

export default Card
