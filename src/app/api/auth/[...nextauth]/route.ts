import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
    }
  }
}

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        // Simple hardcoded user for demo purposes
        // In a real app, you'd check against a database
        const hardcodedUser = {
          id: '1',
          username: 'admin',
          password: await bcrypt.hash('password123', 10)
        }

        if (credentials?.username === hardcodedUser.username) {
          const isValidPassword = await bcrypt.compare(credentials.password, hardcodedUser.password)
          
          if (isValidPassword) {
            return {
              id: hardcodedUser.id,
              name: hardcodedUser.username,
            }
          }
        }
        return null
      }
    })
  ],
  pages: {
    signIn: '/auth/signin',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
})

export { handler as GET, handler as POST }
