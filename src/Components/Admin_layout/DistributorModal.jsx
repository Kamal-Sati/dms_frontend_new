import React from 'react';
import '../../assets/admin.css';

const DistributorModal = ({ user, onClose, loading }) => {
  if (!user) return null;

  const BASE_URL = import.meta.env.VITE_API_URL;

  const getImageUrl = (path) => {
    if (!path) return null;
    return `${BASE_URL}/storage/${path}`;
  };

  const handleDownload = (url, filename) => {
    if (!url) return;
    
    fetch(url)
      .then(response => response.blob())
      .then(blob => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch(err => console.error('Download failed:', err));
  };

  return (
    <>
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className="modal-container">
        <div className="modal-content">
          <div className="modal-header">
            <h2>Distributor Details</h2>
            <button className="close-btn" onClick={onClose}>
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="modal-body">
            <div className="user-profile-section">
              <div className="profile-icon">
                {user.name?.charAt(0)}
              </div>
              <div>
                <h3>{user.name}</h3>
                <p className="user-email">{user.email}</p>
              </div>
              <span className={`status-badge ${user.is_it_verified ? 'status-approved' : 'status-pending'}`}>
                {user.is_it_verified ? 'Approved' : 'Pending'}
              </span>
            </div>

            <div className="details-grid">
              <div className="detail-item">
                <label>Mobile</label>
                <p>{user.mobile}</p>
              </div>
              <div className="detail-item">
                <label>Company</label>
                <p>{user.company_name}</p>
              </div>
              <div className="detail-item">
                <label>Business Type</label>
                <p className="capitalize">{user.business_type}</p>
              </div>
              <div className="detail-item">
                <label>Experience</label>
                <p>{user.experience} years</p>
              </div>
              <div className="detail-item">
                <label>Turnover</label>
                <p>₹{user.turnover} Lakh</p>
              </div>
              <div className="detail-item">
                <label>GST No</label>
                <p className="gst-number">{user.gst_number}</p>
              </div>
              <div className="detail-item">
                <label>PAN No</label>
                <p>{user.pan_number}</p>
              </div>
              {user.aadhaar_number && (
                <div className="detail-item">
                  <label>Aadhaar No</label>
                  <p>{user.aadhaar_number}</p>
                </div>
              )}
              <div className="detail-item full-width">
                <label>Address</label>
                <p>{user.address1}{user.address2 && `, ${user.address2}`}, {user.city}, {user.state} - {user.pincode}</p>
              </div>
            </div>

            <div className="documents-section">
              <h3>Uploaded Documents</h3>
              <div className="documents-grid">
                {user.gst_certificate_path && (
                  <div className="document-card">
                    <div className="document-preview">
                      <img 
                        src={getImageUrl(user.gst_certificate_path)} 
                        alt="GST Certificate"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/300x200?text=GST+Certificate';
                        }}
                      />
                    </div>
                    <div className="document-actions">
                      <span>GST Certificate</span>
                    
                    </div>
                  </div>
                )}

                {user.pan_card_path && (
                  <div className="document-card">
                    <div className="document-preview">
                      <img 
                        src={getImageUrl(user.pan_card_path)} 
                        alt="PAN Card"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/300x200?text=PAN+Card';
                        }}
                      />
                    </div>
                    <div className="document-actions">
                      <span>PAN Card</span>
                      
                    </div>
                  </div>
                )}

                {user.aadhaar_path && (
                  <div className="document-card">
                    <div className="document-preview">
                      <img 
                        src={getImageUrl(user.aadhaar_path)} 
                        alt="Aadhaar Card"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/300x200?text=Aadhaar+Card';
                        }}
                      />
                    </div>
                    <div className="document-actions">
                      <span>Aadhaar Card</span>
                    
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button className="close-modal-btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DistributorModal;