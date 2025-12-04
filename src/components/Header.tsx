'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { Menu, X, Search, User } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const { data: session } = useSession()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="w-full shadow-sm bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Edagen Admission Hub"
            width={160}
            height={50}
            priority
            className="h-12 w-auto"
          />
        </Link>

        <nav className="hidden md:flex gap-6 text-sm font-medium items-center">
          <Link href="/colleges" className="hover:text-primary-600 transition-colors">
            Colleges
          </Link>
          <Link href="/courses" className="hover:text-primary-600 transition-colors">
            Courses
          </Link>
          <Link href="/blog" className="hover:text-primary-600 transition-colors">
            Articles
          </Link>
          <Link href="/compare" className="hover:text-primary-600 transition-colors">
            Compare
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          {session ? (
            <>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
              >
                <User className="w-4 h-4" />
                Dashboard
              </Link>
              {(session.user as any)?.role === 'admin' && (
                <Link
                  href="/admin"
                  className="px-4 py-2 text-sm font-medium text-white bg-secondary-600 rounded-lg hover:bg-secondary-700 transition-colors"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={() => signOut()}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/auth/login"
              className="px-4 py-2 rounded bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors"
            >
              Login
            </Link>
          )}
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <nav className="flex flex-col p-4 gap-4">
            <Link
              href="/colleges"
              className="text-sm font-medium hover:text-primary-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Colleges
            </Link>
            <Link
              href="/courses"
              className="text-sm font-medium hover:text-primary-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Courses
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium hover:text-primary-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Articles
            </Link>
            <Link
              href="/compare"
              className="text-sm font-medium hover:text-primary-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Compare
            </Link>
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium hover:text-primary-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                {(session.user as any)?.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="text-sm font-medium hover:text-primary-600"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Admin
                  </Link>
                )}
                <button
                  onClick={() => {
                    signOut()
                    setMobileMenuOpen(false)
                  }}
                  className="text-sm font-medium text-left hover:text-primary-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/auth/login"
                className="text-sm font-medium hover:text-primary-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}

