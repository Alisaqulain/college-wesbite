'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQSectionProps {
  collegeId: string
}

const defaultFAQs = [
  {
    question: 'What are the admission requirements?',
    answer: 'Admission requirements vary by course. Generally, you need to meet the minimum eligibility criteria, submit required documents, and appear for entrance exams if applicable. Please check the specific course page for detailed requirements.',
  },
  {
    question: 'What is the fee structure?',
    answer: 'Fee structure varies by course and program. Please refer to the Fees tab for detailed information about tuition fees, hostel fees, and other charges.',
  },
  {
    question: 'Are scholarships available?',
    answer: 'Yes, the college offers various scholarships based on merit, financial need, and other criteria. Please contact the admission office for more details.',
  },
  {
    question: 'What is the placement record?',
    answer: 'The college has a strong placement record with top companies visiting for campus recruitment. Placement statistics are updated annually and available on the official website.',
  },
  {
    question: 'Is hostel accommodation available?',
    answer: 'Yes, the college provides hostel facilities for both male and female students. Hostel fees and application process details are available in the admission section.',
  },
]

export default function FAQSection({ collegeId }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-3">
      {defaultFAQs.map((faq, idx) => (
        <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
          >
            <span className="font-medium text-gray-900">{faq.question}</span>
            <ChevronDown
              className={`w-5 h-5 text-gray-500 transition-transform ${
                openIndex === idx ? 'transform rotate-180' : ''
              }`}
            />
          </button>
          {openIndex === idx && (
            <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
              <p className="text-gray-700">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

