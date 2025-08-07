'use client'
import InvestorForm from "@/components/InvestorForm"
import { useRouter } from "next/navigation"
import { useState } from "react"

function InvestorSetup() {
    const router= useRouter();
    const[formData,setFormData] = useState({
        initialCapital:'',
        goalAmount:'',
        investorType:'active'
    });

    const handleSubmit = (data:{
        initialCapital:string;
        goalAmount:string;
        investorType:string;
    })=>{
        setFormData(data);
        router.push(`/portfolio-breakdown?initialCapital=${data.initialCapital}&goalAmount=${data.goalAmount}&investorType=${data.investorType}`);
    };

  return (
    <div className="mt-10">
        <h1 className="text-3xl font-bold mb-6 text-center">Investor Setup</h1>
        <InvestorForm onSubmit={handleSubmit}/>
    </div>
  )
}

export default InvestorSetup