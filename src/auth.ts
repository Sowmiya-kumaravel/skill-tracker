import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

export const SESSION_COOKIE = 'buddy_session'
export const SESSION_DAYS = 30

const digest = (value: string) => createHash('sha256').update(value).digest()

// Sessions are signed with the app password, so changing APP_PASSWORD signs everyone out.
export function createAuth(password: string | undefined) {
  if (!password) return null
  const sign = (value: string) => createHmac('sha256', password).update(`buddy-session:${value}`).digest('base64url')
  return {
    checkPassword: (attempt: unknown) => typeof attempt === 'string' && timingSafeEqual(digest(attempt), digest(password)),
    issue(now: Date) {
      const expires = String(now.getTime() + SESSION_DAYS * 24 * 60 * 60 * 1000)
      return `${expires}.${sign(expires)}`
    },
    isValid(token: string | undefined, now: Date) {
      const [expires = '', signature] = (token ?? '').split('.')
      if (!/^\d+$/.test(expires) || !signature || Number(expires) < now.getTime()) return false
      return timingSafeEqual(digest(signature), digest(sign(expires)))
    },
  }
}

export function readCookie(header: string | undefined, name: string) {
  for (const part of (header ?? '').split(';')) {
    const [key, ...value] = part.trim().split('=')
    if (key === name) return value.join('=')
  }
  return undefined
}
