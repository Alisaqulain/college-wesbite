// Backend code commented out for frontend-only mode
import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
// import bcrypt from 'bcryptjs'
// import connectDB from './mongodb'
// import User from '@/models/User'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        // Backend authentication commented out - using mock for frontend-only mode
        // if (!credentials?.email || !credentials?.password) {
        //   throw new Error('Please enter email and password')
        // }

        // await connectDB()

        // const user = await User.findOne({ email: credentials.email })

        // if (!user || !user.password) {
        //   throw new Error('Invalid email or password')
        // }

        // const isPasswordValid = await bcrypt.compare(credentials.password, user.password)
        
        // Mock authentication for frontend-only mode
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please enter email and password')
        }
        
        // Accept any credentials in frontend-only mode
        return {
          id: '1',
          email: credentials.email,
          name: 'Demo User',
          role: 'user',
        }

        // if (!isPasswordValid) {
        //   throw new Error('Invalid email or password')
        // }

        // return {
        //   id: user._id.toString(),
        //   email: user.email,
        //   name: user.name,
        //   role: user.role,
        //   image: user.image,
        // }
      },
    }),
    // GoogleProvider({
    //   clientId: process.env.GOOGLE_CLIENT_ID || '',
    //   clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    // }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      // Backend code commented out for frontend-only mode
      // if (account?.provider === 'google') {
      //   await connectDB()

      //   const existingUser = await User.findOne({ email: user.email })

      //   if (!existingUser) {
      //     await User.create({
      //       name: user.name,
      //       email: user.email,
      //       image: user.image,
      //       role: 'user',
      //     })
      //   }
      // }
      return true
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.role = (user as any).role || 'user'
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        ;(session.user as any).role = token.role
        ;(session.user as any).id = token.id
      }
      return session
    },
  },
  pages: {
    signIn: '/auth/login',
    signOut: '/auth/login',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
}

