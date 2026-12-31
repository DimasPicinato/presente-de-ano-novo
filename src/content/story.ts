export const scenes = ['cover', 'review', 'movie', 'reflection', 'faith', 'new-year', 'today', 'ending'] as const
export type SceneId = typeof scenes[number]
export type ReviewChoice = 'paia' | 'script' | 'manager' | 'skip'
export type TodayChoice = 'rest' | 'distraction' | 'no-decision'
export type Celebration = 'fireworks' | 'quiet'

// Substitua por outra fonte autorizada, se necessário.
export const MOVIE_URL = 'https://www.bilibili.tv/en/video/4793243572376064'

export const reviews: { id: ReviewChoice; label: string; response: string }[] = [
  { id: 'paia', label: 'Meio paia, para ser gentil.', response: 'Avaliação anotada, com uma estrelinha de solidariedade. Tem coisa que acontece sem estar nas nossas mãos.' },
  { id: 'script', label: 'Teve reviravolta demais.', response: 'A vida não tem roteirista, e nem tudo está sob nosso controle. Ainda assim, há pequenas escolhas possíveis a cada dia.' },
  { id: 'manager', label: 'Preciso de uma pausa desse capítulo.', response: 'Pausa concedida, sem formulário. Que a fé em Deus acompanhe você, inclusive nos dias difíceis.' },
  { id: 'skip', label: 'Prefiro nem avaliar', response: 'Sem comentários também é uma resposta. Você não precisa explicar nem decidir nada agora.' },
]

export const todayChoices: { id: TodayChoice; label: string; response: string }[] = [
  { id: 'rest', label: 'Descansar um pouco', response: 'Então que você consiga um pouquinho de tranquilidade.' },
  { id: 'distraction', label: 'Me distrair com alguma coisa', response: 'Que seja um momento leve, do seu jeito. O filme fica como sugestão, se quiser.' },
  { id: 'no-decision', label: 'Não decidir nada agora', response: 'Também está tudo bem. As páginas seguintes podem esperar.' },
]
