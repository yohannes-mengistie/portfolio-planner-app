interface ResultTableProps {
  allocation: { stocks: number; bonds: number; cash: number };
  initialCapital: number;
  totalReturn: number;
  goalStatus: string;
}

export default function ResultTable({
  allocation,
  initialCapital,
  totalReturn,
  goalStatus,
}: ResultTableProps) {
  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Investment Summary</h2>
      <table className="w-full text-left">
        <thead>
          <tr>
            <th className="border-b p-2">Asset</th>
            <th className="border-b p-2">Allocation</th>
            <th className="border-b p-2">Return</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border-b p-2">Stocks (EthioTelecom)</td>
            <td className="border-b p-2">${allocation.stocks.toFixed(2)}</td>
            <td className="border-b p-2">${(allocation.stocks * 0.2).toFixed(2)}</td>
          </tr>
          <tr>
            <td className="border-b p-2">Bonds (Ethiopian Gov)</td>
            <td className="border-b p-2">${allocation.bonds.toFixed(2)}</td>
            <td className="border-b p-2">${(allocation.bonds * 0.1).toFixed(2)}</td>
          </tr>
          <tr>
            <td className="border-b p-2">Cash (BIRR)</td>
            <td className="border-b p-2">${allocation.cash.toFixed(2)}</td>
            <td className="border-b p-2">${(allocation.cash * 0.07).toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
      <p className="mt-4">
        <strong>Total Projected Value:</strong> ${(initialCapital + totalReturn).toFixed(2)}
      </p>
      <p className={`mt-2 font-semibold ${goalStatus.includes('met') ? 'text-green-600' : 'text-red-600'}`}>
        {goalStatus}
      </p>
    </div>
  );
}