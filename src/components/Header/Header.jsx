import { Link, useNavigate, useLocation } from 'react-router-dom'
import styles from './Header.module.css'

const regioes = ['Americas', 'Europe', 'Asia', 'Africa', 'Oceania']

function Header() {
  const navigate = useNavigate()
  const location = useLocation()

  function handleRegiao(regiao) {
    navigate(`/?region=${regiao}`)
  }

  // descobre qual filtro está ativo pela URL
  const params = new URLSearchParams(location.search)
  const regiaoAtiva = params.get('region')

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          Wiki<span>Países</span>
        </Link>

        <nav className={styles.nav}>
          {regioes.map((r) => (
            <button
              key={r}
              className={`${styles.navLink} ${regiaoAtiva === r ? styles.ativo : ''}`}
              onClick={() => handleRegiao(r)}
            >
              {r}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
