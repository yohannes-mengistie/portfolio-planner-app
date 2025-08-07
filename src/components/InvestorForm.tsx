'use client'

import { useState } from "react";
interface InvestorFormProps{
    onSubmit:(data:{
        initialCapital:string;
        goalAmount:string;
        investorType:string;
    })=>void;
}

function InvestorForm({onSubmit}:InvestorFormProps) {
    const [initialCapital,setInitialCapital] = useState('');
    const[goalAmount,setGoalAmount] =useState('');
    const[investorType,setInvestorType] = useState('active');
    const[errors,setErrors] = useState({initialCapital:'',goalAmount:''});
 const validateForm = () => {
    let isValid = true;
    const newErrors = { initialCapital: '', goalAmount: '' };

    if (!initialCapital || parseFloat(initialCapital) <= 0) {
      newErrors.initialCapital = 'Initial capital must be a positive number';
      isValid = false;
    }
    if (!goalAmount || parseFloat(goalAmount) <= 0) {
      newErrors.goalAmount = 'Goal amount must be a positive number';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({ initialCapital, goalAmount, investorType });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Initial Capital ($)</label>
        <input
          type="number"
          value={initialCapital}
          onChange={(e) => setInitialCapital(e.target.value)}
          className="mt-1 block w-full p-2 border rounded-md"
          placeholder="e.g., 100000"
        />
        {errors.initialCapital && (
          <p className="text-red-500 text-sm">{errors.initialCapital}</p>
        )}
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Goal Amount ($)</label>
        <input
          type="number"
          value={goalAmount}
          onChange={(e) => setGoalAmount(e.target.value)}
          className="mt-1 block w-full p-2 border rounded-md"
          placeholder="e.g., 120000"
        />
        {errors.goalAmount && <p className="text-red-500 text-sm">{errors.goalAmount}</p>}
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Investor Type</label>
        <select
          value={investorType}
          onChange={(e) => setInvestorType(e.target.value)}
          className="mt-1 block w-full p-2 border rounded-md"
        >
          <option value="active">Active Investor</option>
          <option value="passive">Passive Investor</option>
        </select>
      </div>
      <button
        type="submit"
        className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        Next
      </button>
    </form>
  );
}

export default InvestorForm