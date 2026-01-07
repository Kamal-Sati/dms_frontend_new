import React, { useEffect, useState } from 'react';
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

const DistributorList = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data.data || []);
    } catch (err) {
      console.error("Failed to load distributors:", err);
      alert("Failed to load distributor applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const viewUser = async (id) => {
    try {
      const res = await api.get(`/admin/users/${id}`);
      setSelectedUser(res.data.data);
    } catch (err) {
      alert("Failed to load user details");
    }
  };

  const handleAction = async (id, action) => {
    const actionText = action === 'approve' ? 'approve' : 'reject';
    const actionConfirm = action === 'approve' 
      ? 'Are you sure you want to approve this distributor? This will send login credentials to their email.'
      : 'Are you sure you want to reject this distributor? A rejection email will be sent.';
    
    if (!window.confirm(actionConfirm)) return;

    setActionLoading(true);
    try {
      await api.post(`/admin/users/${id}/${action}`);
      
      // Update local state immediately
      setUsers(prevUsers => 
        prevUsers.map(user => 
          user.id === id 
            ? { ...user, status: action === 'approve' ? 'approved' : 'rejected' }
            : user
        )
      );
      
      // Update selected user if open
      if (selectedUser?.id === id) {
        setSelectedUser(prev => ({
          ...prev,
          status: action === 'approve' ? 'approved' : 'rejected'
        }));
      }
      
      alert(`Distributor ${actionText}d successfully!`);
    } catch (err) {
      alert(`Failed to ${actionText} distributor: ${err.response?.data?.message || err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  // Filter counts based on status
  const pendingCount = users.filter(u => u.status === 'pending').length;
  const approvedCount = users.filter(u => u.status === 'approved').length;
  const rejectedCount = users.filter(u => u.status === 'rejected').length;

  return (
    <DashboardLayout>
      <div className="distributor-container">
        <div className="header-section">
          <h1>Distributor Applications</h1>
          <p>Review and manage distributor requests</p>
          
          <button 
            className="refresh-btn"
            onClick={fetchUsers}
            disabled={loading}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-number">{users.length}</div>
            <div className="stat-label">Total Applications</div>
          </div>
          <div className="stat-card pending">
            <div className="stat-number">{pendingCount}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card approved">
            <div className="stat-number">{approvedCount}</div>
            <div className="stat-label">Approved</div>
          </div>
          <div className="stat-card rejected">
            <div className="stat-number">{rejectedCount}</div>
            <div className="stat-label">Rejected</div>
          </div>
        </div>

        {loading ? (
          <div className="loading-section">
            <div className="spinner"></div>
            <p>Loading applications...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No Applications Found</h3>
            <p>There are no distributor applications at the moment.</p>
          </div>
        ) : (
          <div className="table-wrapper">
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
                {users.map((user) => (
                  <tr key={user.id} className={user.status === 'rejected' ? 'rejected-row' : ''}>
                    <td>
                      <div className="user-info">
                        <div className="user-name">{user.name}</div>
                        <div className="user-location">{user.city}</div>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>{user.mobile}</td>
                    <td>{user.company_name}</td>
                    <td>
                      <StatusBadge status={user.status} />
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => viewUser(user.id)}
                          className="btn-view"
                          title="View Details"
                        >
                          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          View
                        </button>
                        
                        {user.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleAction(user.id, "approve")}
                              className="btn-approve"
                              disabled={actionLoading}
                            >
                              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                              </svg>
                              Approve
                            </button>
                            <button
                              onClick={() => handleAction(user.id, "reject")}
                              className="btn-reject"
                              disabled={actionLoading}
                            >
                              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                              </svg>
                              Reject
                            </button>
                          </>
                        )}
                        
                        {user.status === 'approved' && (
                          <span className="status-text approved">Approved</span>
                        )}
                        
                        {user.status === 'rejected' && (
                          <span className="status-text rejected">Rejected</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedUser && (
          <DistributorModal 
            user={selectedUser} 
            onClose={() => setSelectedUser(null)}
            onAction={handleAction}
            loading={actionLoading}
          />
        )}

        {actionLoading && (
          <div className="loading-overlay">
            <div className="spinner"></div>
            <p>Processing request...</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

// Status Badge Component
const StatusBadge = ({ status }) => {
  const getStatusConfig = () => {
    switch(status) {
      case 'approved':
        return { label: 'Approved', className: 'badge-approved' };
      case 'rejected':
        return { label: 'Rejected', className: 'badge-rejected' };
      case 'pending':
      default:
        return { label: 'Pending', className: 'badge-pending' };
    }
  };

  const config = getStatusConfig();

  return (
    <span className={`status-badge ${config.className}`}>
      {config.label}
    </span>
  );
};

// Modal Component
const DistributorModal = ({ user, onClose, onAction, loading }) => {
  const BASE_URL = import.meta.env.VITE_API_URL;

  const getImageUrl = (path) => {
    if (!path) return null;
    return `${BASE_URL}/storage/${path}`;
  };

  const handleDownload = (url, filename) => {
    if (!url) return;
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!user) return null;

  return (
    <>
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className="modal">
        <div className="modal-header">
          <h2>Distributor Details</h2>
          <button className="close-btn" onClick={onClose}>
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="user-summary">
            <div className="avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="user-info">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <p>{user.mobile}</p>
            </div>
            <StatusBadge status={user.status} />
          </div>

          <div className="details-section">
            <h4>Business Information</h4>
            <div className="details-grid">
              <div className="detail-row">
                <label>Company Name:</label>
                <span>{user.company_name}</span>
              </div>
              <div className="detail-row">
                <label>Business Type:</label>
                <span className="capitalize">{user.business_type}</span>
              </div>
              <div className="detail-row">
                <label>Experience:</label>
                <span>{user.experience} years</span>
              </div>
              <div className="detail-row">
                <label>Turnover:</label>
                <span>₹{user.turnover} Lakh</span>
              </div>
              <div className="detail-row">
                <label>GST Number:</label>
                <span className="doc-number">{user.gst_number}</span>
              </div>
              <div className="detail-row">
                <label>PAN Number:</label>
                <span className="doc-number">{user.pan_number}</span>
              </div>
              {user.aadhaar_number && (
                <div className="detail-row">
                  <label>Aadhaar Number:</label>
                  <span>{user.aadhaar_number}</span>
                </div>
              )}
              <div className="detail-row full-width">
                <label>Address:</label>
                <span>
                  {user.address1}{user.address2 ? `, ${user.address2}` : ''}, 
                  {user.city}, {user.state} - {user.pincode}
                </span>
              </div>
            </div>
          </div>

          <div className="documents-section">
            <h4>Documents</h4>
            <div className="documents-grid">
              <DocumentCard 
                title="GST Certificate" 
                url={getImageUrl(user.gst_certificate_path)}
                onDownload={() => handleDownload(getImageUrl(user.gst_certificate_path), 'gst_certificate.jpg')}
              />
              <DocumentCard 
                title="PAN Card" 
                url={getImageUrl(user.pan_card_path)}
                onDownload={() => handleDownload(getImageUrl(user.pan_card_path), 'pan_card.jpg')}
              />
              {user.aadhaar_path && (
                <DocumentCard 
                  title="Aadhaar Card" 
                  url={getImageUrl(user.aadhaar_path)}
                  onDownload={() => handleDownload(getImageUrl(user.aadhaar_path), 'aadhaar_card.jpg')}
                />
              )}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          {user.status === 'pending' && (
            <div className="action-buttons">
              <button
                onClick={() => onAction(user.id, 'approve')}
                className="btn-primary approve"
                disabled={loading}
              >
                Approve Distributor
              </button>
              <button
                onClick={() => onAction(user.id, 'reject')}
                className="btn-secondary reject"
                disabled={loading}
              >
                Reject Application
              </button>
            </div>
          )}
          <button className="btn-close" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </>
  );
};

// Document Card Component
const DocumentCard = ({ title, url, onDownload }) => {
  return (
    <div className="document-card">
      <div className="document-preview">
        {url ? (
          <img 
            src={url} 
            alt={title}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://via.placeholder.com/400x300/f3f4f6/6b7280?text=${title}`;
            }}
          />
        ) : (
          <div className="document-placeholder">
            <svg width="32" height="32" fill="none" stroke="#9ca3af" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>No Document</span>
          </div>
        )}
      </div>
      <div className="document-footer">
        <span className="document-title">{title}</span>
        {url && (
          <button onClick={onDownload} className="btn-download">
            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download
          </button>
        )}
      </div>
    </div>
  );
};

export default DistributorList;