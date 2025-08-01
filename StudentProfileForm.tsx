"use client"

import Link from "next/link"

export default function StudentProfileForm() {
  const studentFormUrl = "https://forms.gle/LLUBHQhMTASjT8F26"
  const embeddableStudentFormUrl = `${studentFormUrl}?embedded=true`

  return (
    <section className="py-16 px-4 bg-gray-100">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">Submit Your Student Profile</h2>
        <p className="text-lg text-gray-600 mb-8 text-center">
          Please fill out the form below to submit your student profile. Your information will be securely collected in
          our system.
        </p>
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-8">
          <iframe
            src={embeddableStudentFormUrl}
            width="100%"
            height="1000"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            title="Student Profile Submission Form"
            className="rounded-lg"
          >
            Loading...
          </iframe>
        </div>
        <Link
          href="/"
          className="mt-8 inline-block bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-300"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}
