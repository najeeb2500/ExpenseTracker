
import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../api/axios';
import { Link, useNavigate } from 'react-router-dom';

function Dashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [total, setTotal] = useState(0);
  const [monthlyTotal, setMonthlyTotal] = useState(0);
  const [categoryData, setCategoryData] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Dashboard Data
  const loadDashboardData = async () => {
    try {
      const [totalRes, monthlyRes, categoryRes, expensesRes] =
        await Promise.all([
          API.get('/expenses/summary/total'),
          API.get('/expenses/summary/monthly'),
          API.get('/expenses/summary/category'),
          API.get('/expenses')
        ]);

      setTotal(totalRes.data.total);
      setMonthlyTotal(monthlyRes.data.total);
      setCategoryData(categoryRes.data);
      setExpenses(expensesRes.data);

    } catch (error) {
      console.error('Dashboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  // Format Amount
  const formatAmount = (amount) =>
    Number(amount).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  // Delete Expense
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this expense?'
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/expenses/${id}`);

      alert('Expense deleted successfully!');

      // Refresh all Dashboard data
      await loadDashboardData();

    } catch (error) {
      console.error('Error deleting expense:', error);
      alert('Failed to delete expense. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
              Welcome back, {user?.name}!
            </p>
          </div>

          <Link
            to="/add-expense"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition font-medium text-center"
          >
            + Add Expense
          </Link>

        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">Total Expenses</p>

            <h2 className="text-3xl font-bold text-gray-800 mt-3">
              ₹ {formatAmount(total)}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">This Month</p>

            <h2 className="text-3xl font-bold text-blue-600 mt-3">
              ₹ {formatAmount(monthlyTotal)}
            </h2>
          </div>

        </div>

        {/* Category Breakdown */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">

          <h2 className="text-xl font-semibold text-gray-800 mb-5">
            Category-wise Expenses
          </h2>

          {categoryData.length === 0 ? (
            <p className="text-gray-500">
              No category data available.
            </p>
          ) : (
            <div className="space-y-4">

              {categoryData.map((category) => {
                const percentage = total > 0
                  ? (Number(category.total) / total) * 100
                  : 0;

                return (
                  <div key={category._id}>

                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 font-medium">
                        {category._id}
                      </span>

                      <span className="text-gray-600">
                        ₹ {formatAmount(category.total)}
                      </span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                  </div>
                );
              })}

            </div>
          )}

        </div>

        {/* Recent Expenses */}
        <div className="bg-white p-6 rounded-xl shadow-sm">

          <h2 className="text-xl font-semibold text-gray-800 mb-5">
            Recent Expenses
          </h2>

          {expenses.length === 0 ? (
            <p className="text-gray-500 py-5 text-center">
              No expenses found. Add your first expense!
            </p>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full min-w-[650px] text-left">

                <thead>
                  <tr className="border-b text-gray-500 text-sm uppercase">
                    <th className="py-3">Title</th>
                    <th className="py-3">Category</th>
                    <th className="py-3">Date</th>
                    <th className="py-3 text-right">Amount</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {expenses.slice(0, 5).map((expense) => (

                    <tr
                      key={expense._id}
                      className="border-b last:border-0 text-gray-700"
                    >

                      <td className="py-4 font-medium">
                        {expense.title}
                      </td>

                      <td className="py-4">
                        {expense.category}
                      </td>

                      <td className="py-4">
                        {new Date(expense.date).toLocaleDateString()}
                      </td>

                      <td className="py-4 text-right font-semibold">
                        ₹ {formatAmount(expense.amount)}
                      </td>

                      <td className="py-4">
                        <div className="flex justify-end gap-2">

                          <button
                            onClick={() =>
                              navigate(`/edit-expense/${expense._id}`)
                            }
                            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(expense._id)}
                            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>

            </div>
          )}

          {/* See All Expenses */}
          <div className="text-center mt-6 border-t pt-5">

            <Link
              to="/expenses"
              className="text-blue-600 font-semibold hover:text-blue-800 transition"
            >
              See All Expenses →
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;
