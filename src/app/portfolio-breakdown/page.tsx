"use client";
import { useSearchParams } from "next/navigation";
import PortfolioChart from "@/components/PortfolioChart";
import { calculatePortfolio } from "@/lib/calculatePortfolio";
import Link from "next/link";

export default function PortfolioBreakdown() {
  const searchParams = useSearchParams();
  const initialCapital = parseFloat(searchParams.get("initialCapital") || "0");
  const goalAmount = parseFloat(searchParams.get("goalAmount") || "0");
  const investorType = searchParams.get("investorType") || "active";

  const allocation = calculatePortfolio(initialCapital, investorType);

  return (
    <div className="mt-10">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Portfolio Breakdown
      </h1>
      <PortfolioChart allocation={allocation} />
      <div className="mt-6 text-center">
        <Link
          href={`/result-summary?initialCapital=${initialCapital}&goalAmount=${goalAmount}&investorType=${investorType}`}
        >
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            View Results
          </button>
        </Link>
      </div>
    </div>
  );
}
