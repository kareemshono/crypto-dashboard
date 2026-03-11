export const FAVORITES_KEY = "favorite_markets"
export const RECENT_KEY = "recent_markets"

export function getLocal(key: string) {
  if (typeof window === "undefined") return []
  return JSON.parse(localStorage.getItem(key) || "[]")
}

export function setLocal(key: string, value: any) {
  localStorage.setItem(key, JSON.stringify(value))
}