'use client';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

interface PortfolioChartProps {
  allocation: { stocks: number; bonds: number; cash: number };
}

export default function PortfolioChart({ allocation }: PortfolioChartProps) {
  const data = {
    labels: ['Stocks (EthioTelecom)', 'Bonds (Ethiopian Gov)', 'Cash (BIRR)'],
    datasets: [
      {
        data: [allocation.stocks, allocation.bonds, allocation.cash],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
        hoverBackgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
      },
    ],
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Portfolio Allocation</h2>
      <Pie data={data} />
    </div>
  );
}