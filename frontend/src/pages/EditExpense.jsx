import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api/axios';

function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    date: ''
  });

  const [loading, setLoading] = useState(true);

  // Fetch existing expense
  useEffect(() => {
    const fetchExpense = async () => {
      try {
        const response = await API.get('/expenses');

        const expense = response.data.find(
          (item) => item._id === id
        );

        if (!expense) {
          alert('Expense not found');
          navigate('/dashboard');
          return;
        }

        setFormData({
          title: expense.title,
          amount: expense.amount,
          category: expense.category,
          date: new Date(expense.date).toISOString().split('T')[0]
        });

      } catch (error) {
        console.error('Error fetching expense:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchExpense();
  }, [id, navigate]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Update expense
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/expenses/${id}`, {
        ...formData,
        amount: Number(formData.amount)
      });

      alert('Expense updated successfully!');
      navigate('/dashboard');

    } catch (error) {
      console.error('Update error:', error);
      alert('Failed to update expense');
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-8 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-6">
        Edit Expense
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Expense Title"
          required
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="Amount"
          min="0.01"
          step="0.01"
          required
          className="w-full border p-3 rounded-lg"
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded-lg"
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Bills">Bills</option>
          <option value="Health">Health</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded-lg"
        />

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
          >
            Update Expense
          </button>

          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="bg-gray-200 px-5 py-3 rounded-lg hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
}

export default EditExpense;