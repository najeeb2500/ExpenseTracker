import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { useNavigate } from 'react-router-dom';

function AllExpenses() {
  const [expenses, setExpenses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const response = await API.get('/expenses');
        setExpenses(response.data);
      } catch (error) {
        console.error('Error fetching expenses:', error);
      }
    };

    fetchExpenses();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          All Expenses
        </h1>

        <button
          onClick={() => navigate('/dashboard')}
          className="bg-gray-200 px-4 py-2 rounded-lg"
        >
          Back to Dashboard
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Date</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((expense) => (
              <tr key={expense._id} className="border-t">
                <td className="p-4">{expense.title}</td>
                <td className="p-4">{expense.category}</td>
                <td className="p-4">
                  ₹ {Number(expense.amount).toFixed(2)}
                </td>
                <td className="p-4">
                  {new Date(expense.date).toLocaleDateString()}
                </td>

                <td className="p-4 flex gap-2">
                  <button
                    onClick={() =>
                      navigate(`/edit-expense/${expense._id}`)
                    }
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={async () => {
                      if (!window.confirm('Delete this expense?')) return;

                      try {
                        await API.delete(`/expenses/${expense._id}`);

                        setExpenses((prev) =>
                          prev.filter((item) => item._id !== expense._id)
                        );
                      } catch (error) {
                        console.error(error);
                        alert('Delete failed');
                      }
                    }}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {expenses.length === 0 && (
          <p className="text-center p-6 text-gray-500">
            No expenses found.
          </p>
        )}
      </div>

    </div>
  );
}

export default AllExpenses;