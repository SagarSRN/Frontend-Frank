import React from 'react';

const BOQTable = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-12 text-center">
        <p className="text-gray-500">No components found</p>
      </div>
    );
  }

  const grandTotal = data.reduce((sum, cat) => sum + parseFloat(cat.total || 0), 0);

  return (
    <div className="space-y-6">
      {data.map((category, catIndex) => (
        <div key={catIndex} className="bg-white rounded-lg shadow overflow-hidden">
          {/* Category Header */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4">
            <h3 className="text-xl font-bold text-white">
              {category.category_name}
            </h3>
          </div>

          {/* Components Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Item
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Specification
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rate
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {category.components && category.components.map((comp, compIndex) => (
                  <tr key={compIndex} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {comp.description}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {comp.material_spec || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                      {parseFloat(comp.quantity).toFixed(2)} {comp.unit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                      ₹{parseFloat(comp.rate).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 text-right">
                      ₹{parseFloat(comp.amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
                
                {/* Category Subtotal */}
                <tr className="bg-purple-50 font-semibold">
                  <td colSpan="4" className="px-6 py-3 text-right text-sm text-gray-900">
                    {category.category_name} Subtotal:
                  </td>
                  <td className="px-6 py-3 text-right text-sm text-purple-900">
                    ₹{parseFloat(category.total).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {/* Grand Total */}
      <div className="bg-gradient-to-r from-purple-700 to-purple-800 rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-white">Grand Total:</span>
          <span className="text-3xl font-bold text-white">
            ₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BOQTable;