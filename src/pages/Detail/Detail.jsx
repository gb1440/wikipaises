import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getCountryByCode } from '../../services/api'
import InfoBlock from '../../components/InfoBlock/InfoBlock'
import styles from './Detail.module.css'

function formatarNumero(num) {
  return num?.toLocaleString('pt-BR') || 'N/A'
}

function getDescricao(pais) {
  const nome = pais.name?.common
  const capital = pais.capital?.[0] || 'sua capital'
  const regiao = pais.region || 'sua região'
  const populacao = formatarNumero(pais.population)

  const descricoes = {
    Brazil: `O Brasil é o maior país da América do Sul e o quinto maior do mundo em área territorial. Com uma população de ${populacao} habitantes, é notável por sua enorme biodiversidade, sua cultura vibrante e sua presença marcante no cenário global.`,
    Germany: `A Alemanha é uma potência econômica e cultural localizada na Europa Central. Com capital em Berlim e população de ${populacao} habitantes, é conhecida por sua engenharia de precisão, sua história rica e seu papel central na União Europeia.`,
    Japan: `O Japão é um arquipélago insular no Pacífico Ocidental, famoso por sua fusão entre modernidade e tradição. Com ${populacao} habitantes, é líder em tecnologia e inovação, mantendo ao mesmo tempo seus valores culturais milenares.`,
    France: `A França, com capital em Paris, é uma das nações mais influentes do mundo em arte, gastronomia, moda e diplomacia. Com população de ${populacao} habitantes, possui uma história profunda que moldou a civilização ocidental.`,
    'United States': `Os Estados Unidos são a maior economia do mundo, com capital em Washington D.C. Com ${populacao} habitantes, exercem papel central na política, tecnologia e cultura global.`,
    China: `A China é a nação mais populosa do planeta, com ${populacao} habitantes. Berço de uma das civilizações mais antigas do mundo, hoje é uma superpotência econômica e tecnológica em ascensão.`,
    India: `A Índia é um país de enorme diversidade cultural, linguística e geográfica. Com ${populacao} habitantes, é a democracia mais populosa do mundo e uma das maiores economias emergentes.`,
    Argentina: `A Argentina é um país rico em paisagens, desde as Pampas até a Patagônia. Com capital em Buenos Aires e ${populacao} habitantes, possui uma cultura marcante influenciada pela imigração europeia e sua paixão pelo futebol.`,
    Portugal: `Portugal, localizado na Península Ibérica, foi um dos maiores impérios coloniais da história. Com ${populacao} habitantes, sua língua e cultura se espalham por todo o mundo, especialmente no Brasil.`,
    Italy: `A Itália, berço do Renascimento, é um país com ${populacao} habitantes e patrimônio histórico e artístico inigualável. Sua gastronomia, moda e arquitetura são referência mundial.`,
    Spain: `A Espanha, país ibérico com ${populacao} habitantes, é conhecida por sua arquitetura esplêndida, festivais vibrantes e contribuições imensuráveis à arte e à literatura universal.`,
    Mexico: `O México é um país de grande riqueza cultural pré-colombiana e colonial. Com ${populacao} habitantes e capital no Cidade do México, é um dos países mais visitados da América.`,
    Colombia: `A Colômbia, localizada no norte da América do Sul, possui ${populacao} habitantes e é marcada por sua biodiversidade, diversidade cultural e crescimento econômico acelerado.`,
    Canada: `O Canadá é o segundo maior país do mundo em área territorial, com ${populacao} habitantes. Conhecido por sua política de multiculturalismo e pela beleza de suas paisagens naturais.`,
    Australia: `A Austrália é um continente-país no hemisfério sul, com ${populacao} habitantes. Conhecida por sua fauna única, praias paradisíacas e estilo de vida ao ar livre.`,
    Egypt: `O Egito é um país de civilização milenar às margens do rio Nilo. Com ${populacao} habitantes, suas pirâmides e templos são patrimônio da humanidade e atração mundial.`,
    'South Africa': `A África do Sul é um país diverso e democrático no extremo sul do continente africano. Com ${populacao} habitantes e 11 línguas oficiais, é um dos mais ricos e complexos da África.`,
    Nigeria: `A Nigéria é a nação mais populosa da África, com ${populacao} habitantes. Possui uma rica herança cultural, uma cena musical globalmente influente e uma das maiores economias do continente.`,
  }

  if (descricoes[nome]) return descricoes[nome]

  return `${nome} é uma nação soberana localizada na região de ${regiao}. Com capital em ${capital} e uma população de ${populacao} habitantes, possui uma história e cultura únicas que a tornam parte essencial do mosaico global.`
}

function Detail() {
  const { code } = useParams()
  const navigate = useNavigate()
  const [pais, setPais] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    async function buscarPais() {
      setCarregando(true)
      setErro(null)
      try {
        const dados = await getCountryByCode(code)
        setPais(dados)
      } catch (e) {
        setErro('País não encontrado.')
      } finally {
        setCarregando(false)
      }
    }
    buscarPais()
  }, [code])

  if (carregando) return <div className={styles.carregando}>Carregando...</div>
  if (erro || !pais) return <div className={styles.erro}>{erro || 'País não encontrado.'}</div>

  const nomeComum = pais.name?.common || 'N/A'
  const nomeOficial = pais.name?.official || nomeComum
  const capital = pais.capital?.[0] || 'N/A'
  const regiao = pais.region || 'N/A'
  const subregiao = pais.subregion || 'N/A'
  const populacao = formatarNumero(pais.population)
  const area = formatarNumero(pais.area) + ' km²'
  const bandeira = pais.flags?.png || ''
  const continente = pais.continents?.[0] || regiao

  const moedas = pais.currencies
    ? Object.values(pais.currencies).map((m) => `${m.name} (${m.symbol || '?'})`).join(', ')
    : 'N/A'

  const idiomas = pais.languages
    ? Object.values(pais.languages).join(', ')
    : 'N/A'

  const fusosHorarios = pais.timezones?.join(', ') || 'N/A'
  const codTel = pais.idd?.root
    ? `${pais.idd.root}${pais.idd.suffixes?.[0] || ''}`
    : 'N/A'

  return (
    <div className={styles.pagina}>
      <button className={styles.btnVoltar} onClick={() => navigate(-1)}>
        ← Voltar à lista
      </button>

      <div className={styles.conteudo}>
        <img
          src={bandeira}
          alt={`Bandeira de ${nomeComum}`}
          className={styles.bandeira}
        />

        <div className={styles.direita}>
          <div className={styles.cabecalho}>
            <div>
              <h1 className={styles.nomeOficial}>{nomeOficial}</h1>
              <p className={styles.nomeComum}>{nomeComum === nomeOficial ? '' : `Conhecido como: ${nomeComum}`}</p>
            </div>
            <span className={styles.badge}>{continente}</span>
          </div>

          <div className={styles.grade}>
            <InfoBlock icone="" label="Capital" valor={capital} />
            <InfoBlock icone="" label="Região" valor={regiao} />
            <InfoBlock icone="" label="População" valor={populacao} />
            <InfoBlock icone="" label="Área Total" valor={area} />
            <InfoBlock icone="" label="Moeda" valor={moedas} />
            <InfoBlock icone="" label="Idioma(s)" valor={idiomas} />
            <InfoBlock icone="" label="Fuso Horário" valor={fusosHorarios} />
            <InfoBlock icone="" label="Código tel." valor={codTel} />
          </div>

          <div className={styles.descricao}>
            <p className={styles.descricaoTitulo}>Sobre o país</p>
            <p className={styles.descricaoTexto}>{getDescricao(pais)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Detail
