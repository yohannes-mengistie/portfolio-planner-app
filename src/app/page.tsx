import Link from 'next/link';

export default function Home() {
  return (
    <div className="text-center mt-20 mb-50">
      <h1 className="text-4xl font-bold mb-4">Welcome to Portfolio Planner</h1>
      <p className="text-lg mb-6">Plan your investments and achieve your financial goals.</p>
      <Link href="/investor-setup">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Start Planning
        </button>
      </Link>
    </div>
  );
}