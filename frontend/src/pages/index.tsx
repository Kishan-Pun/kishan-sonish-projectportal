import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold mb-4">
        Welcome to Project Submission Portal
      </h1>
      <p className="text-gray-700 mb-6">
        Submit your projects easily and get them reviewed by supervisors.
      </p>
      <Link
        href="/login"
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        Go to Project Portal
      </Link>
    </div>
  );
}
