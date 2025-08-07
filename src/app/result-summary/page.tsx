'use client';
import { useSearchParams } from 'next/navigation';
import ResultTable from '@/components/ResultTable';
import { calculatePortfolio } from '@/lib/calculatePortfolio';
import Link from 'next/link';

export default function ResultSummary() {
  const searchParams = useSearchParams();
  const initialCapital = parseFloat(searchParams.get('initialCapital') || '0');
  const goalAmount = parseFloat(searchParams.get('goalAmount') || '0');
  const investorType = searchParams.get('investorType') || 'active';

  const allocation = calculatePortfolio(initialCapital, investorType);
  const totalReturn =
    allocation.stocks * 0.2 + allocation.bonds * 0.1 + allocation.cash * 0.07;
  const totalValue = initialCapital + totalReturn;
  const goalStatus = totalValue >= goalAmount ? 'Goal met' : `Goal missed by $${(goalAmount - totalValue).toFixed(2)}`;

  return (
    <div className='mt-10'>
      <h1 className="text-3xl font-bold mb-6 text-center">Result Summary</h1>
      <ResultTable
        allocation={allocation}
        initialCapital={initialCapital}
        totalReturn={totalReturn}
        goalStatus={goalStatus}
      />
      <div className="mt-6 text-center">
        <Link href="/investor-setup">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Start Over
          </button>
        </Link>
      </div>
    </div>
  );
}