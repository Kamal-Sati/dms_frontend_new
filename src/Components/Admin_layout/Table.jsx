import React from 'react';
import './Table.css';

const Table = ({ data, onView, onApprove, onReject, loading }) => {
  if (!data || data.length === 0) {
    return (
      <div className="no-data-container">
        <div className="no-data-content">
          <svg className="no-data-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3>No Distributor Requests</h3>
          <p>There are no pending distributor applications at the moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="distributor-table-container">
      <table className="distributor-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Company</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((user) => (
            <tr key={user.id}>
              <td>
                <div className="user-info">
                  <div className="user-name">{user.name}</div>
                  <div className="user-city">{user.city}</div>
                </div>
              </td>
              <td>{user.email}</td>
              <td>{user.mobile}</td>
              <td>{user.company_name}</td>
              <td>
                <span className={`status-badge ${user.is_it_verified ? 'status-approved' : 'status-pending'}`}>
                  {user.is_it_verified ? 'Approved' : 'Pending'}
                </span>
              </td>
              <td>
                <div className="table-actions">
                  <button
                    onClick={() => onView(user.id)}
                    className="action-btn view-btn"
                    disabled={loading}
                  >
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    View
                  </button>
                  {!user.is_it_verified && (
                    <>
                      <button
                        onClick={() => onApprove(user.id)}
                        className="action-btn approve-btn"
                        disabled={loading}
                      >
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        Approve
                      </button>
                      <button
                        onClick={() => onReject(user.id)}
                        className="action-btn reject-btn"
                        disabled={loading}
                      >
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;