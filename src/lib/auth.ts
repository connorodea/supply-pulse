import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

declare module "next-auth" {
  interface User {
    role?: string
    organizationId?: string
  }

  interface Session {
    user: {
      id: string
      email: string
      name: string
      role: string
      organizationId: string
    }
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    id: string
    role: string
    organizationId: string
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Mock user check — replace with real DB lookup once connected
        const email = credentials?.email as string | undefined
        const password = credentials?.password as string | undefined

        if (!email || !password) return null

        if (email === "connor@upscaledinc.com" && password === "demo123") {
          return {
            id: "user_1",
            email: "connor@upscaledinc.com",
            name: "Connor O'Dea",
            role: "ADMIN",
            organizationId: "org_1",
          }
        }

        return null
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id as string
        token.role = user.role ?? "USER"
        token.organizationId = user.organizationId ?? ""
      }
      return token
    },
    async session({ session, token }) {
      session.user.id = token.id
      session.user.role = token.role
      session.user.organizationId = token.organizationId
      return session
    },
    async authorized({ auth, request }) {
      const { pathname } = request.nextUrl

      // Public routes — allow without auth
      const publicPaths = ["/", "/login", "/signup"]
      const isPublicPath = publicPaths.includes(pathname)
      const isAuthApi = pathname.startsWith("/api/auth")

      if (isPublicPath || isAuthApi) return true

      // Protected routes — require auth
      if (pathname.startsWith("/dashboard")) {
        if (!auth) return false
      }

      return true
    },
  },
})
