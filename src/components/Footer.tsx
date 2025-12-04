import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Image
              src="/logo.png"
              alt="Edagen Admission Hub"
              width={160}
              height={50}
              className="h-12 w-auto mb-4 invert"
            />
            <p className="text-sm">
              Your trusted partner in finding the perfect college and shaping your career.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/colleges" className="hover:text-primary-400 transition-colors">
                  Browse Colleges
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-primary-400 transition-colors">
                  Explore Courses
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary-400 transition-colors">
                  Articles
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-primary-400 transition-colors">
                  Compare Colleges
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/faq" className="hover:text-primary-400 transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-400 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary-400 transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <ul className="space-y-2 text-sm">
              <li>Email: info@edagen.com</li>
              <li>Phone: +91 1800-XXX-XXXX</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Edagen Admission Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

