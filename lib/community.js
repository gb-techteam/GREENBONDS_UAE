export const COMMUNITY_NUMBERS = [
  '919961339296',
  '918129053738',
  '918891833738',
  '919249551670',
  '919633531215',
]

export const COMMUNITY_MESSAGE = 'How can i join greenbonds free traders community?'

const COUNTER_URL =
  'https://abacus.jasoncameron.dev/hit/greenbonds-international-uae/community-join'

export function communityUrl(index) {
  const number = COMMUNITY_NUMBERS[index % COMMUNITY_NUMBERS.length]
  const text = encodeURIComponent(COMMUNITY_MESSAGE)
  return `https://wa.me/${number}?text=${text}`
}

export async function nextCommunityIndex() {
  const response = await fetch(COUNTER_URL, { cache: 'no-store' })
  if (!response.ok) throw new Error('Counter request failed')
  const data = await response.json()
  const value = Number(data.value)
  if (!Number.isFinite(value) || value < 1) throw new Error('Counter value missing')
  return (value - 1) % COMMUNITY_NUMBERS.length
}
