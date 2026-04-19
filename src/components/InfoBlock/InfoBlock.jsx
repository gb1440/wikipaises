import styles from './InfoBlock.module.css'

function InfoBlock({ icone, label, valor }) {
  return (
    <div className={styles.bloco}>
      {icone && <div className={styles.icone}>{icone}</div>}
      <div className={styles.texto}>
        <span className={styles.label}>{label}</span>
        <span className={styles.valor}>{valor}</span>
      </div>
    </div>
  )
}

export default InfoBlock
