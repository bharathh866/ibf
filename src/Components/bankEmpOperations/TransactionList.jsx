import React from 'react';
import { Table, Badge } from 'react-bootstrap';

// Sample props: an array of transaction objects similar to TransactionDetailsDto
const TransactionList = ({ transactions }) => {
  // Function to get badge variant and label based on transaction type
  const getBadgeProps = (type) => {
     if (!type || typeof type !== "string") {
    return { variant: 'secondary', label: 'Unknown' };
  }
    switch (type.toLowerCase()) {
      case 'credit':
        return { variant: 'success', label: 'Credit' }; // green badge
      case 'debit':
        return { variant: 'danger', label: 'Debit' }; // red badge
      case 'withdraw':
        return { variant: 'warning', label: 'Withdraw' }; // yellow badge
      case 'deposit':
        return { variant: 'info', label: 'Deposit' }; // blue badge
      default:
        return { variant: 'secondary', label: type };
    }
  };

  return (
    <div className="container mt-4">
      <h3>All Transactions</h3>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Full Name</th>
            <th>From Account Number</th>
            <th>To Account Number</th>
            <th>Transaction Type</th>
            <th>Amount</th>
            <th>Transaction Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tr) => {
            const badge = getBadgeProps(tr.transactionType);
            return (
              <tr key={tr.transactionId}>
                <td>{tr.transactionId}</td>
                <td>{tr.fullName}</td>
                <td>{tr.fromAccountNumber}</td>
                <td>{tr.toAccountNumber}</td>
                 <td>
                  <Badge pill bg={badge.variant}>
                    {badge.label}
                  </Badge>
                </td>
           
              
                <td>
                  {tr.transactionType?.toLowerCase() === 'debit' || tr.TransactionType?.toLowerCase() === 'withdraw' ? (
                    <span className="text-danger">- ₹{tr.amount.toFixed(2)}</span>
                  ) : (
                    <span className="text-success">+ ₹{tr.amount?.toFixed(2)}</span>
                  )}
                </td>
                     
                <td>{new Date(tr.transactionDate).toLocaleString()}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
};

export default TransactionList;
