import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import {getSessionCookie} from 'better-auth/cookies'
 
// This function can be marked `async` if using `await` inside
const protectedRoutes=['/profile','/post/create','/post/edit']
export async function proxy(request: NextRequest) {
  const pathName=request.nextUrl.pathname;
  const session= getSessionCookie(request);

  const isProtectedRoute=protectedRoutes.some(route=>pathName.startsWith(route))
  if(isProtectedRoute && !session){
    //redirect to login
    return NextResponse.redirect(new URL('/auth',request.url))
  }
  //if path name is auth and user is already logged in
  if(pathName==='/auth' && session){
    return NextResponse.redirect(new URL('/',request.url))
  }

  return NextResponse.next()
}
 
// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    '/profile/:path*',      // Matches /profile and /profile/anything
    '/post/create/:path*',
    '/post/edit/:path*',
    '/auth',
  ],
}