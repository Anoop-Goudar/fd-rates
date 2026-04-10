import React, { useState } from 'react';

const FDRatesTable = () => {
  const [rates, setRates] = useState([
    { id: 1, minAmount: 10000, maxAmount: 100000, minTenure: 7, maxTenure: 29, tenureUnit: 'days', rate: 3.5 },
    { id: 2, minAmount: 10000, maxAmount: 100000, minTenure: 30, maxTenure: 90, tenureUnit: 'days', rate: 3.75 },
    { id: 3, minAmount: 10000, maxAmount: 100000, minTenure: 91, maxTenure: 180, tenureUnit: 'days', rate: 4.0 },
    { id: 4, minAmount: 100001, maxAmount: 500000, minTenure: 7, maxTenure: 29, tenureUnit: 'days', rate: 4.0 },
    { id: 5, minAmount: 100001, maxAmount: 500000, minTenure: 30, maxTenure: 90, tenureUnit: 'days', rate: 4.25 },
    { id: 6, minAmount: 100001, maxAmount: 500000, minTenure: 91, maxTenure: 180, tenureUnit: 'days', rate: 4.5 },
    { id: 7, minAmount: 10000, maxAmount: 100000, minTenure: 1, maxTenure: 6, tenureUnit: 'months', rate: 4.5 },
    { id: 8, minAmount: 10000, maxAmount: 100000, minTenure: 7, maxTenure: 12, tenureUnit: 'months', rate: 5.0 },
    { id: 9, minAmount: 100001, maxAmount: 500000, minTenure: 1, maxTenure: 6, tenureUnit: 'months', rate: 5.0 },
    { id: 10, minAmount: 100001, maxAmount: 500000, minTenure: 7, maxTenure: 12, tenureUnit: 'months', rate: 5.5 },
    { id: 11, minAmount: 10000, maxAmount: 100000, minTenure: 1, maxTenure: 3, tenureUnit: 'years', rate: 5.5 },
    { id: 12, minAmount: 100001, maxAmount: 500000, minTenure: 1, maxTenure: 3, tenureUnit: 'years', rate: 6.0 },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'minAmount', order: 'asc' });
  const [filterTenureMin, setFilterTenureMin] = useState('');
  const [filterTenureUnit, setFilterTenureUnit] = useState('');

  const [formData, setFormData] = useState({
    minAmount: '',
    maxAmount: '',
    minTenure: '',
    maxTenure: '',
    tenureUnit: 'months',
    rate: '',
  });

  const [formErrors, setFormErrors] = useState({});

  const formatAmount = (num) => {
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)}Cr`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(2)}L`;
    return `₹${num.toLocaleString()}`;
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.minAmount) {
      errors.minAmount = 'Minimum amount is required';
    } else if (isNaN(formData.minAmount) || parseFloat(formData.minAmount) <= 0) {
      errors.minAmount = 'Enter a valid amount';
    }

    if (!formData.maxAmount) {
      errors.maxAmount = 'Maximum amount is required';
    } else if (isNaN(formData.maxAmount) || parseFloat(formData.maxAmount) <= 0) {
      errors.maxAmount = 'Enter a valid amount';
    }

    if (parseFloat(formData.minAmount) >= parseFloat(formData.maxAmount)) {
      errors.maxAmount = 'Max amount must be greater than min amount';
    }

    if (!formData.minTenure) {
      errors.minTenure = 'Min tenure is required';
    } else if (isNaN(formData.minTenure) || parseFloat(formData.minTenure) <= 0) {
      errors.minTenure = 'Enter a valid tenure';
    }

    if (!formData.maxTenure) {
      errors.maxTenure = 'Max tenure is required';
    } else if (isNaN(formData.maxTenure) || parseFloat(formData.maxTenure) <= 0) {
      errors.maxTenure = 'Enter a valid tenure';
    }

    if (parseFloat(formData.minTenure) >= parseFloat(formData.maxTenure)) {
      errors.maxTenure = 'Max tenure must be greater than min tenure';
    }

    if (!formData.rate) {
      errors.rate = 'Interest rate is required';
    } else if (isNaN(formData.rate) || parseFloat(formData.rate) < 0 || parseFloat(formData.rate) > 100) {
      errors.rate = 'Rate must be between 0 and 100';
    }

    const duplicate = rates.some(
      (r) =>
        r.id !== editingId &&
        parseFloat(r.minAmount) === parseFloat(formData.minAmount) &&
        parseFloat(r.maxAmount) === parseFloat(formData.maxAmount) &&
        parseFloat(r.minTenure) === parseFloat(formData.minTenure) &&
        parseFloat(r.maxTenure) === parseFloat(formData.maxTenure) &&
        r.tenureUnit === formData.tenureUnit
    );

    if (duplicate) {
      errors.minTenure = 'This rate entry already exists';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    const newRate = {
      minAmount: parseFloat(formData.minAmount),
      maxAmount: parseFloat(formData.maxAmount),
      minTenure: parseFloat(formData.minTenure),
      maxTenure: parseFloat(formData.maxTenure),
      tenureUnit: formData.tenureUnit,
      rate: parseFloat(formData.rate),
    };

    if (editingId) {
      setRates(rates.map((r) => (r.id === editingId ? { ...r, ...newRate } : r)));
    } else {
      const newId = Math.max(...rates.map((r) => r.id), 0) + 1;
      setRates([...rates, { id: newId, ...newRate }]);
    }

    resetForm();
  };

  const handleEdit = (rate) => {
    setEditingId(rate.id);
    setFormData({
      minAmount: rate.minAmount,
      maxAmount: rate.maxAmount,
      minTenure: rate.minTenure,
      maxTenure: rate.maxTenure,
      tenureUnit: rate.tenureUnit,
      rate: rate.rate,
    });
    setShowForm(true);
    setFormErrors({});
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this rate?')) {
      setRates(rates.filter((r) => r.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      minAmount: '',
      maxAmount: '',
      minTenure: '',
      maxTenure: '',
      tenureUnit: 'months',
      rate: '',
    });
    setFormErrors({});
    setEditingId(null);
    setShowForm(false);
  };

  const uniqueTenureUnits = [...new Set(rates.map((r) => r.tenureUnit))].sort();

  let filteredRates = rates;
  if (filterTenureUnit) {
    filteredRates = rates.filter((r) => r.tenureUnit === filterTenureUnit);
  }

  if (filterTenureMin) {
    const minDays = parseFloat(filterTenureMin);
    filteredRates = filteredRates.filter((r) => r.maxTenure >= minDays && r.minTenure <= minDays);
  }

  const sortedRates = [...filteredRates].sort((a, b) => {
    let aVal = a[sortConfig.key];
    let bVal = b[sortConfig.key];

    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortConfig.order === 'asc' ? aVal - bVal : bVal - aVal;
    }

    if (typeof aVal === 'string' && typeof bVal === 'string') {
      const comparison = aVal.localeCompare(bVal);
      return sortConfig.order === 'asc' ? comparison : -comparison;
    }

    return 0;
  });

  const handleSort = (key) => {
    if (sortConfig.key === key) {
      setSortConfig({
        key,
        order: sortConfig.order === 'asc' ? 'desc' : 'asc',
      });
    } else {
      setSortConfig({ key, order: 'asc' });
    }
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return ' ⇅';
    return sortConfig.order === 'asc' ? ' ↑' : ' ↓';
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ margin: '0 0 20px 0', fontSize: '28px', fontWeight: 'bold', color: '#222' }}>
        FD Interest Rates
      </h1>

      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#666' }}>
            Tenure Unit
          </label>
          <select
            value={filterTenureUnit}
            onChange={(e) => setFilterTenureUnit(e.target.value)}
            style={{
              padding: '8px 12px',
              fontSize: '14px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer',
              backgroundColor: 'white',
            }}
          >
            <option value="">All Units</option>
            {uniqueTenureUnits.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#666' }}>
            Min Tenure
          </label>
          <input
            type="number"
            value={filterTenureMin}
            onChange={(e) => setFilterTenureMin(e.target.value)}
            placeholder="Filter by tenure"
            style={{
              padding: '8px 12px',
              fontSize: '14px',
              border: '1px solid #ddd',
              borderRadius: '4px',
            }}
          />
        </div>

        <button
          onClick={() => {
            setEditingId(null);
            setFormData({
              minAmount: '',
              maxAmount: '',
              minTenure: '',
              maxTenure: '',
              tenureUnit: 'months',
              rate: '',
            });
            setFormErrors({});
            setShowForm(true);
          }}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
          }}
        >
          + Add New Rate
        </button>
      </div>

      <div style={{ overflowX: 'auto', border: '1px solid #ddd', borderRadius: '4px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '1px solid #ddd' }}>
              <th
                onClick={() => handleSort('minAmount')}
                style={{
                  padding: '14px',
                  textAlign: 'left',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  userSelect: 'none',
                  backgroundColor: sortConfig.key === 'minAmount' ? '#e9ecef' : '#f5f5f5',
                }}
              >
                Amount Range {getSortIcon('minAmount')}
              </th>
              <th
                onClick={() => handleSort('minTenure')}
                style={{
                  padding: '14px',
                  textAlign: 'left',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  userSelect: 'none',
                  backgroundColor: sortConfig.key === 'minTenure' ? '#e9ecef' : '#f5f5f5',
                }}
              >
                Tenure Range {getSortIcon('minTenure')}
              </th>
              <th
                onClick={() => handleSort('rate')}
                style={{
                  padding: '14px',
                  textAlign: 'right',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  userSelect: 'none',
                  backgroundColor: sortConfig.key === 'rate' ? '#e9ecef' : '#f5f5f5',
                }}
              >
                Interest Rate {getSortIcon('rate')}
              </th>
              <th
                style={{
                  padding: '14px',
                  textAlign: 'center',
                  fontSize: '14px',
                  fontWeight: '600',
                }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedRates.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  style={{
                    padding: '40px',
                    textAlign: 'center',
                    color: '#999',
                    fontSize: '14px',
                  }}
                >
                  No rates found
                </td>
              </tr>
            ) : (
              sortedRates.map((rate) => (
                <tr key={rate.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '12px 14px', fontSize: '14px', color: '#333' }}>
                    {formatAmount(rate.minAmount)} – {formatAmount(rate.maxAmount)}
                  </td>
                  <td style={{ padding: '12px 14px', fontSize: '14px', color: '#333' }}>
                    {rate.minTenure} – {rate.maxTenure} {rate.tenureUnit}
                  </td>
                  <td style={{ padding: '12px 14px', fontSize: '14px', textAlign: 'right', fontWeight: '500', color: '#333' }}>
                    {rate.rate.toFixed(2)}%
                  </td>
                  <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                    <button
                      onClick={() => handleEdit(rate)}
                      style={{
                        padding: '5px 12px',
                        marginRight: '6px',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '500',
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(rate.id)}
                      style={{
                        padding: '5px 12px',
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '500',
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '6px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              maxWidth: '480px',
              width: '90%',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            <h2 style={{ margin: '0 0 20px 0', fontSize: '20px', fontWeight: 'bold', color: '#222' }}>
              {editingId ? 'Edit FD Rate' : 'Add New FD Rate'}
            </h2>

            <div style={{ marginBottom: '15px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: '500',
                  marginBottom: '5px',
                  color: formErrors.minAmount ? '#dc3545' : '#333',
                }}
              >
                Minimum Amount
              </label>
              <input
                type="number"
                value={formData.minAmount}
                onChange={(e) => setFormData({ ...formData, minAmount: e.target.value })}
                placeholder="Enter minimum amount"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  fontSize: '14px',
                  border: formErrors.minAmount ? '1px solid #dc3545' : '1px solid #ddd',
                  borderRadius: '4px',
                  boxSizing: 'border-box',
                }}
              />
              {formErrors.minAmount && (
                <div style={{ fontSize: '12px', color: '#dc3545', marginTop: '4px' }}>
                  {formErrors.minAmount}
                </div>
              )}
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: '500',
                  marginBottom: '5px',
                  color: formErrors.maxAmount ? '#dc3545' : '#333',
                }}
              >
                Maximum Amount
              </label>
              <input
                type="number"
                value={formData.maxAmount}
                onChange={(e) => setFormData({ ...formData, maxAmount: e.target.value })}
                placeholder="Enter maximum amount"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  fontSize: '14px',
                  border: formErrors.maxAmount ? '1px solid #dc3545' : '1px solid #ddd',
                  borderRadius: '4px',
                  boxSizing: 'border-box',
                }}
              />
              {formErrors.maxAmount && (
                <div style={{ fontSize: '12px', color: '#dc3545', marginTop: '4px' }}>
                  {formErrors.maxAmount}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
              <div style={{ flex: 1 }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: '500',
                    marginBottom: '5px',
                    color: formErrors.minTenure ? '#dc3545' : '#333',
                  }}
                >
                  Minimum Tenure
                </label>
                <input
                  type="number"
                  value={formData.minTenure}
                  onChange={(e) => setFormData({ ...formData, minTenure: e.target.value })}
                  placeholder="e.g., 7"
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    fontSize: '14px',
                    border: formErrors.minTenure ? '1px solid #dc3545' : '1px solid #ddd',
                    borderRadius: '4px',
                    boxSizing: 'border-box',
                  }}
                />
                {formErrors.minTenure && (
                  <div style={{ fontSize: '12px', color: '#dc3545', marginTop: '4px' }}>
                    {formErrors.minTenure}
                  </div>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: '500',
                    marginBottom: '5px',
                    color: formErrors.maxTenure ? '#dc3545' : '#333',
                  }}
                >
                  Maximum Tenure
                </label>
                <input
                  type="number"
                  value={formData.maxTenure}
                  onChange={(e) => setFormData({ ...formData, maxTenure: e.target.value })}
                  placeholder="e.g., 30"
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    fontSize: '14px',
                    border: formErrors.maxTenure ? '1px solid #dc3545' : '1px solid #ddd',
                    borderRadius: '4px',
                    boxSizing: 'border-box',
                  }}
                />
                {formErrors.maxTenure && (
                  <div style={{ fontSize: '12px', color: '#dc3545', marginTop: '4px' }}>
                    {formErrors.maxTenure}
                  </div>
                )}
              </div>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '5px', color: '#333' }}>
                Tenure Unit
              </label>
              <select
                value={formData.tenureUnit}
                onChange={(e) => setFormData({ ...formData, tenureUnit: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  fontSize: '14px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  backgroundColor: 'white',
                }}
              >
                <option value="days">Days</option>
                <option value="months">Months</option>
                <option value="years">Years</option>
              </select>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: '500',
                  marginBottom: '5px',
                  color: formErrors.rate ? '#dc3545' : '#333',
                }}
              >
                Interest Rate (%)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.rate}
                onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
                placeholder="e.g., 5.50"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  fontSize: '14px',
                  border: formErrors.rate ? '1px solid #dc3545' : '1px solid #ddd',
                  borderRadius: '4px',
                  boxSizing: 'border-box',
                }}
              />
              {formErrors.rate && (
                <div style={{ fontSize: '12px', color: '#dc3545', marginTop: '4px' }}>
                  {formErrors.rate}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={handleSave}
                style={{
                  flex: 1,
                  padding: '10px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                }}
              >
                Save
              </button>
              <button
                onClick={resetForm}
                style={{
                  flex: 1,
                  padding: '10px',
                  backgroundColor: '#e9ecef',
                  color: '#333',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FDRatesTable;
