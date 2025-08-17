import React, { useEffect, useState } from 'react';
import TransactionList from './TransactionList';

const TransactionPage = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    async function fetchTransactions() {
 // or wherever you store the token
    
      const response = await fetch('http://localhost:5123/api/BankEmp/admin/all-transactions', {
        headers: {
          'Content-Type': 'application/json',
     Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log(data);
        setTransactions(data);
      } else {
        // Handle error: unauthorized or other
        console.error('Failed to fetch transactions:', response.status);
        // Optionally handle logging out user or redirect to login
      }
    }
    fetchTransactions();
  }, []);

  return (
    <div>
      <TransactionList transactions={transactions} />
    </div>
  );
};

export default TransactionPage;
