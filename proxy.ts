import { NextResponse, type NextRequest } from 'next/server'
import { gate } from './app-gate'
import { updateSession } from '@/lib/supabase/middleware'

/** Routes that need session checks or redirects. */
const SESSION_PATHS = /^\/(dashboard$|gardens(\/|$)|garden-areas(\/|$)|settings(\/|$)|auth\/callback$|admin\/access-requests(\/|$))/

/** Runs on every request, files included, so the lock in app-gate.ts covers the whole app. Local development stays open. */
export async function proxy(request: NextRequest) {
  if (process.env.NODE_ENV !== 'development') {
    const locked = await gate(request)
    if (locked) return locked
  }
  return SESSION_PATHS.test(request.nextUrl.pathname) ? updateSession(request) : NextResponse.next()
}
