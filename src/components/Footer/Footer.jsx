import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.nome}>Wiki<span>Países</span></p>
          <p className={styles.sub}> 2026 WikiPaíses</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
