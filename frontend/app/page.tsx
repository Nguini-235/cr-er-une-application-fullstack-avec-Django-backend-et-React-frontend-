"use client";


import { useState } from "react";
import Image from "next/image";
// ⚠️ si tu as une instance axios configurée
import api from "@/lib/api"; 

type Transaction = {
  id: string;
  amount: number;
  text: string;
  created_at: string; // j’ai corrigé "creat_at" en "created_at"
};

export default function Home() {
  const [transactions, setTransaction] = useState<Transaction[]>([]);

  const getTransactions = async () => {
    try {
      const res = await api.get<Transaction[]>("/transactions");
      setTransaction(res.data);
    } catch (error) {
      console.error("Erreur lors du fetch des transactions:", error);
    }
  };

  return (
    <div className="p-4">
      <button className="btn btn-sm" onClick={getTransactions}>
        Charger transactions
      </button>

      <ul className="mt-4">
        {transactions.map((t) => (
          <li key={t.id}>
            {t.text} - {t.amount} €
          </li>
        ))}
      </ul>
    </div>
  );
}
