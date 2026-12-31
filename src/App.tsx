import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { MOVIE_URL, reviews, scenes, todayChoices } from './content/story'
import type { Celebration, ReviewChoice, SceneId, TodayChoice } from './content/story'

type StoryState = {
  scene: SceneId
  reviewChoice: ReviewChoice | null
  movieRevealed: boolean
  todayChoice: TodayChoice | null
  celebration: Celebration | null
}

const initialState: StoryState = { scene: 'cover', reviewChoice: null, movieRevealed: false, todayChoice: null, celebration: null }

function Fish() {
  return <span className="fish" aria-hidden="true"><img src={`${import.meta.env.BASE_URL}images/paper-fish.svg`} alt="" onError={event => { event.currentTarget.hidden = true }} /></span>
}

function Fireworks({ replayKey }: { replayKey: number }) {
  return <span className="fireworks" key={replayKey} aria-hidden="true">
    {Array.from({ length: 4 }, (_, i) => <span className={`burst burst-${i + 1}`} key={i}>{Array.from({ length: 8 }, (_, j) => <i key={j} style={{ '--ray': j } as CSSProperties} />)}</span>)}
  </span>
}

const artwork: Record<SceneId, string> = {
  cover: '01-cover.svg', review: '02-editor.svg', movie: '03-movie.svg',
  reflection: '04-reflection.svg', faith: '05-faith.svg', 'new-year': '06-new-year.svg',
  today: '07-today.svg', ending: '08-ending.svg',
}

function App() {
  const [story, setStory] = useState<StoryState>(initialState)
  const [fireworksKey, setFireworksKey] = useState(0)
  const [stackMoving, setStackMoving] = useState(false)
  const [movieOpening, setMovieOpening] = useState(false)
  const [failedArt, setFailedArt] = useState<SceneId | null>(null)
  const stackTimer = useRef<number | null>(null)
  const movieTimer = useRef<number | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const index = scenes.indexOf(story.scene)

  useEffect(() => {
    try { sessionStorage.removeItem('capitulo-2027') } catch { /* O presente também funciona sem armazenamento. */ }
  }, [])

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [story.scene])

  useEffect(() => {
    if (story.scene === 'movie' && story.movieRevealed) heading.current?.focus({ preventScroll: true })
  }, [story.movieRevealed, story.scene])

  useEffect(() => () => {
    if (stackTimer.current !== null) window.clearTimeout(stackTimer.current)
    if (movieTimer.current !== null) window.clearTimeout(movieTimer.current)
  }, [])

  useEffect(() => {
    const next = artwork[scenes[index + 1]]
    if (next) {
      const image = new Image()
      image.src = `${import.meta.env.BASE_URL}images/${next}`
    }
  }, [index])

  function go(offset: number) {
    if (stackTimer.current !== null) window.clearTimeout(stackTimer.current)
    stackTimer.current = null
    setStackMoving(false)
    if (movieTimer.current !== null) window.clearTimeout(movieTimer.current)
    movieTimer.current = null
    setMovieOpening(false)
    const scene = scenes[index + offset]
    if (scene) setStory(current => ({ ...current, scene }))
  }

  function turnToday() {
    if (stackMoving) return
    setStackMoving(true)
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    stackTimer.current = window.setTimeout(() => {
      stackTimer.current = null
      setStackMoving(false)
      setStory(current => current.scene === 'new-year' ? { ...current, scene: 'today' } : current)
    }, reduced ? 180 : 1000)
  }

  function update(patch: Partial<StoryState>) {
    setStory(current => ({ ...current, ...patch }))
  }

  function openMovie() {
    if (movieTimer.current !== null || story.movieRevealed) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      update({ movieRevealed: true })
      return
    }
    setMovieOpening(true)
    movieTimer.current = window.setTimeout(() => {
      movieTimer.current = null
      setMovieOpening(false)
      setStory(current => current.scene === 'movie' ? { ...current, movieRevealed: true } : current)
    }, 460)
  }

  function celebrate() {
    setFireworksKey(key => key + 1)
    update({ celebration: 'fireworks' })
  }

  const titles: Record<SceneId, string> = {
    cover: '2026, um capítulo com um fim meio paia',
    review: 'Antes de encerrar 2026...',
    movie: story.movieRevealed ? 'Josee, o Tigre e o Peixe' : 'Sua compensação chegou!',
    reflection: 'Falando sério por um instante...',
    faith: 'Que vocês não percam a fé.',
    'new-year': 'Chegaram as 365 páginas de 2027.',
    today: 'Uma página de cada vez.',
    ending: 'Feliz 2027!',
  }

  return (
    <main className={`story scene-${story.scene} ${story.scene === 'ending' && story.celebration === 'quiet' ? 'is-quiet' : ''}`}>
      <nav className="topbar" aria-label="Navegação da história">
        {index > 0 ? <button className="back" onClick={() => go(-1)}>← Voltar</button> : <span />}
        <span className="progress" aria-label={`Página ${index + 1} de ${scenes.length}`}>
          {scenes.map((scene, i) => <span key={scene} className={i === index ? 'dot current' : 'dot'} aria-hidden="true" />)}
        </span>
      </nav>

      <div className={`scene-art ${stackMoving ? 'stack-moving' : ''} ${story.movieRevealed || movieOpening ? 'revealed' : ''}`}>
        <img className="scene-image" src={`${import.meta.env.BASE_URL}images/${artwork[story.scene]}`} alt="" fetchPriority={story.scene === 'cover' ? 'high' : 'auto'} hidden={failedArt === story.scene} onError={() => setFailedArt(story.scene)} />
        <div className="art-fallback" aria-hidden="true"><span className="fallback-sky" /><span className="fallback-object" /><span className="fallback-detail" /><Fish /></div>
        {story.scene === 'ending' && story.celebration === 'fireworks' && <Fireworks replayKey={fireworksKey} />}
        {story.scene === 'cover' && <button className="book-hit" onClick={() => go(1)} aria-label="Abrir o livro" />}
        {story.scene === 'movie' && <div className="envelope-art"><span className="ticket-window"><span className="ticket"><img src={`${import.meta.env.BASE_URL}images/filme.png`} alt="Cartaz de Josee, o Tigre e o Peixe, com duas pessoas em uma praça." width="666" height="1000" aria-hidden={!story.movieRevealed} onError={event => { event.currentTarget.hidden = true }} /></span></span><span className="envelope-front" aria-hidden="true" /><span className="envelope-flap" aria-hidden="true" /><Fish /></div>}
        {story.scene === 'new-year' && <div className="stack-art" aria-hidden="true">
          <div className="stack-book" />
          {Array.from({ length: 10 }, (_, i) => <span className="stack-sheet" style={{ '--sheet': i } as CSSProperties} key={i} />)}
          <span className="stack-label">365 páginas</span><Fish />
          <span className="today-sheet">Hoje</span>
        </div>}
      </div>

      <section className="content" aria-labelledby="scene-title" key={story.scene}>
        <h1 id="scene-title" ref={heading} tabIndex={-1}>{titles[story.scene]}</h1>
        {story.scene === 'cover' && <>
          <p>Depois de 12 meses, fica a impressão de que ninguém revisou o roteiro desse capítulo da sua vida.</p>
          <p>Mas hoje, já que chegamos à última página, preparei uma coisinha para você melhorar pelo menos essa última página.</p>
          <button className="primary" onClick={() => go(1)}>Abrir o livro</button>
        </>}
        {story.scene === 'review' && <>
          <p>Deixe uma avaliação sincera deste capítulo.</p>
          <div className="choices" aria-label="Avaliação">
            {reviews.slice(0, 3).map(item => <button key={item.id} className="choice" aria-pressed={story.reviewChoice === item.id} onClick={() => update({ reviewChoice: item.id })}>{item.label}</button>)}
          </div>
          <button className="text-button" aria-pressed={story.reviewChoice === 'skip'} onClick={() => update({ reviewChoice: 'skip' })}>{reviews[3].label}</button>
          <div aria-live="polite">
            {story.reviewChoice && <div className="response"><strong>AVALIAÇÃO REGISTRADA</strong><p>{reviews.find(item => item.id === story.reviewChoice)?.response}</p></div>}
          </div>
          {story.reviewChoice && <button className="primary" onClick={() => go(1)}>Ver a pequena surpresa</button>}
        </>}
        {story.scene === 'movie' && (story.movieRevealed ? <>
          <p>É um filme de anime que eu acho que combina com a mensagem que quero passar aqui. Uma história sobre sonhos, dificuldades e a coragem de continuar.</p>
          <p>É uma pena que o link que encontrei só esteja legendado, mas acho que vale o esforço da leitura. É uma daquelas obras que aquecem o coração.</p>
          <p>Fica de recomendação para quando você tiver vontade de assistir alguma coisa.</p>
          <a className="secondary link-button" href={MOVIE_URL} target="_blank" rel="noopener noreferrer">Abrir o filme</a>
          <small>Legendado em português · link externo</small>
          <button className="primary" onClick={() => go(1)}>Continuar a história</button>
        </> : <>
          <p>Em nome do departamento de roteiro, oferecemos uma pequena pausa na realidade.</p>
          <button className="primary" aria-disabled={movieOpening} onClick={openMovie}>Abrir a compensação</button>
          <button className="text-button" aria-disabled={movieOpening} onClick={openMovie}>Ver a recomendação</button>
        </>)}
        {story.scene === 'reflection' && <>
          <p>Sei que este ano não foi fácil para você e sua família.</p>
          <p>Há coisas que acontecem na vida que não escolheríamos viver. É normal que algumas páginas sejam difíceis até mesmo de lembrar.</p>
          <p>Mas espero que, com o tempo, vocês possam olhar para 2026 como uma fase difícil que viveram e que, aos poucos, conseguiram superar. Que esse capítulo não determine como será o restante da história.</p>
          <button className="primary" onClick={() => go(1)}>Virar a página</button>
        </>}
        {story.scene === 'faith' && <>
          <p>Desejo que, mesmo nos momentos em que for difícil compreender o que está acontecendo, você e sua família continuem confiando em Deus.</p>
          <p>Que Ele lhes dê força, serenidade e união para, com o tempo e o esforço de vocês, reconstruírem aquilo que as dificuldades deste ano abalaram.</p>
          <p>Vocês não precisam ter todas as respostas agora.</p>
          <button className="primary" onClick={() => go(1)}>Continuar</button>
        </>}
        {story.scene === 'new-year' && <>
          <p>Uma nova parte da sua história, inteiramente por escrever.</p>
          <p>Parece bastante coisa para decidir de uma vez, né?</p>
          <div className="stack-message" aria-live="polite">{stackMoving && 'Pronto. As outras podem esperar.'}</div>
          <button className="primary" disabled={stackMoving} onClick={turnToday}>Só uma de cada vez, por favor.</button>
        </>}
        {story.scene === 'today' && <>
          <p>A vida não tem um roteirista, e muita coisa acontece fora do nosso controle. Ainda assim, quando o hoje chega, as escolhas que estiverem ao nosso alcance também fazem parte da construção da nossa história.</p>
          <p>Você não precisa decidir agora como viver os próximos 365 dias. E, mesmo no dia de hoje, não precisa se cobrar por fazer mais do que consegue.</p>
          <p>Há dias para avançar, dias para aprender e dias em que descansar é suficiente.</p>
          <p className="prompt">Se pudesse escolher só uma coisinha para agora, o que seria?</p>
          <div className="choices" aria-label="Uma escolha para agora">
            {todayChoices.map(item => <button key={item.id} className="choice" aria-pressed={story.todayChoice === item.id} onClick={() => update({ todayChoice: item.id })}>{item.label}</button>)}
          </div>
          <div aria-live="polite">{story.todayChoice && <p className="note">{todayChoices.find(item => item.id === story.todayChoice)?.response}</p>}</div>
          <button className="primary" onClick={() => go(1)}>Ir para a última página</button>
        </>}
        {story.scene === 'ending' && <>
          <p>Vi que você vai passar a virada no hospital e resolvi fazer esse sitezinho para tentar deixar seu dia um pouco mais leve.</p>
          <p>Espero de coração que este próximo capítulo seja mais tranquilo para você e sua família.</p>
          <p>Que Deus abençoe vocês. Feliz Ano-Novo e melhoras!</p>
          <p>- Dimas</p>
          <p className="closing">O próximo capítulo ainda está por escrever. Por enquanto, basta uma página de cada vez.</p>
          <div className="choices">
            <button className="choice" aria-pressed={story.celebration === 'fireworks'} onClick={celebrate}><span>Quero uns fogos!</span></button>
            <button className="choice quiet-button" aria-pressed={story.celebration === 'quiet'} onClick={() => update({ celebration: 'quiet' })}><span>Hoje prefiro sossego.</span>{story.celebration === 'quiet' && <span className="quiet-dawn" aria-hidden="true"><span /></span>}</button>
          </div>
          <div aria-live="polite">
            {story.celebration === 'quiet' && <p className="note">Que hoje seja um dia tranquilo, dentro do possível.</p>}
            {story.celebration === 'fireworks' && <div className="celebration"><button className="text-button" onClick={celebrate}><span>Mais uma vez</span></button></div>}
          </div>
          <button className="text-button restart" onClick={() => setStory(initialState)}>Ler novamente</button>
        </>}
      </section>
    </main>
  )
}

export default App
