import React, { useState } from 'react';

const PaymentForm: React.FC = () => {
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [bankDetails, setBankDetails] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const paymentData = {
      method: paymentMethod,
      details: paymentMethod === 'mpesa' ? phoneNumber : bankDetails,
    };
    console.log('Payment Data:', paymentData);
    // Add actual payment processing logic here
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-4 border rounded">
      <h2 className="text-xl font-bold mb-4">Payment Form</h2>
      <div className="mb-4">
        <label className="block mb-2">Payment Method:</label>
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="w-full p-2 border rounded text-black"
        >
          <option value="mpesa">MPesa</option>
          <option value="bank">Bank</option>
        </select>
      </div>
      {paymentMethod === 'mpesa' ? (
        <div className="mb-4">
          <label className="block mb-2 ">Phone Number:</label>
          <input
            type="text"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="w-full p-2 border rounded text-black"
          />
        </div>
      ) : (
        <div className="mb-4">
          <label className="block mb-2">Bank Details:</label>
          <input
            type="text"
            value={bankDetails}
            onChange={(e) => setBankDetails(e.target.value)}
            className="w-full p-2 border rounded text-black"
          />
        </div>
      )}
      <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
        Confirm Payment
      </button>
    </form>
  );
};

export default PaymentForm;