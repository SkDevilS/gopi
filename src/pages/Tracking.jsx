import React, { useState } from 'react';
import { Search, Package, MapPin, CheckCircle, Truck, User, FileText, Download } from 'lucide-react';

const Tracking = () => {
  const [trackingId, setTrackingId] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!trackingId.trim()) return;
    
    setIsSearching(true);
    setTrackingResult(null);
    setError('');

    try {
      // Use environment variable for API URL, fallback to localhost for development
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_URL}/api/track`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tracking_id: trackingId })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to track package');
      }
      
      setTrackingResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSearching(false);
    }
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="animate-fade-in">
      <section style={{ backgroundColor: 'var(--bg-color)', padding: '4rem 0', minHeight: 'calc(100vh - 350px)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>Track Your Package</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              Enter your tracking number below to see the current status of your shipment.
            </p>
          </div>

          <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', marginBottom: '2rem' }} className="no-print">
            <form onSubmit={handleTrack} style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  placeholder="Enter Tracking ID (e.g. PA8992928B6BAE6A5)" 
                  className="form-control"
                  style={{ width: '100%', paddingLeft: '3rem', fontSize: '1.1rem' }}
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={isSearching} style={{ padding: '0 2rem' }}>
                {isSearching ? 'Tracking...' : 'Track'}
              </button>
            </form>
            {error && <p style={{ color: 'red', marginTop: '1rem', textAlign: 'center' }}>{error}</p>}
          </div>

          {trackingResult && (
            <div className="animate-fade-in printable-receipt" id="receipt" style={{ background: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', overflow: 'hidden' }}>
              
              <div className="print-header" style={{ padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid #E2E8F0', background: 'white' }}>
                <img src="/gopi.png" alt="Gopi Couriers Logo" style={{ height: '60px', marginRight: '1rem' }} />
                <h2 style={{ fontSize: '1.8rem', color: 'var(--primary)', margin: 0, fontWeight: 800 }}>Gopi Couriers Receipt</h2>
              </div>
              
              <div className="print-info-bar" style={{ background: 'var(--primary)', color: 'white', padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <p style={{ color: '#94A3B8', marginBottom: '0.25rem', fontSize: '0.9rem' }}>TRACKING NUMBER / ORDER ID</p>
                  <h3 style={{ fontSize: '1.5rem', fontFamily: 'monospace' }}>{trackingResult.tracking_id}</h3>
                  <p style={{ color: '#94A3B8', marginTop: '0.25rem', fontSize: '0.85rem' }}>UTR: {trackingResult.utr}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ color: '#94A3B8', marginBottom: '0.25rem', fontSize: '0.9rem' }}>STATUS</p>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(249, 115, 22, 0.2)', color: 'var(--accent)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', fontWeight: 600 }}>
                    <Truck size={18} /> {trackingResult.status}
                  </div>
                </div>
              </div>

              <div className="print-body" style={{ padding: '2rem' }}>
                
                {/* Customer Details */}
                <div className="print-customer" style={{ background: 'var(--bg-color)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                  <div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>CUSTOMER NAME</p>
                    <p style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={16} color="var(--accent)" /> {trackingResult.customer_name}</p>
                  </div>
                  <div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>PHONE / EMAIL</p>
                    <p style={{ fontWeight: 600 }}>{trackingResult.customer_phone}</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{trackingResult.customer_email}</p>
                  </div>
                  <div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>BOOKING DATE</p>
                    <p style={{ fontWeight: 600 }}>{trackingResult.booking_date}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>Amount Paid: ₹{trackingResult.amount}</p>
                  </div>
                </div>

                <div className="print-locations" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '1.5rem', gap: '2rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>From</p>
                    <p style={{ fontWeight: 600, fontSize: '1.1rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <MapPin size={18} style={{ color: 'var(--accent)', marginTop: '2px', flexShrink: 0 }}/> 
                      <span>{trackingResult.origin.full_address}</span>
                    </p>
                  </div>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>To (Destination)</p>
                    <p style={{ fontWeight: 600, fontSize: '1.1rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <MapPin size={18} style={{ color: 'var(--accent)', marginTop: '2px', flexShrink: 0 }}/> 
                      <span>{trackingResult.destination.full_address}</span>
                    </p>
                  </div>
                </div>

                <h4 className="print-h4" style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--primary)' }}>Tracking History</h4>
                
                <div className="print-timeline-container" style={{ position: 'relative', marginBottom: '2rem' }}>
                  <div style={{ position: 'absolute', left: '11px', top: '10px', bottom: '10px', width: '2px', background: '#E2E8F0' }}></div>
                  
                  {trackingResult.timeline.map((item, index) => (
                    <div key={index} className="print-timeline-item" style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', position: 'relative', opacity: item.completed ? 1 : 0.5 }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: item.completed ? 'var(--accent)' : '#E2E8F0', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, flexShrink: 0 }}>
                        {item.completed && <CheckCircle size={14} />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <h5 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', color: item.completed ? 'var(--primary)' : 'var(--text-muted)' }}>{item.status}</h5>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                          {item.location} • {item.date} {item.time !== '-' && `at ${item.time}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="no-print" style={{ textAlign: 'center', borderTop: '1px solid #E2E8F0', paddingTop: '1.5rem' }}>
                  <button onClick={handleDownload} className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Download size={18} /> Download Receipt
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      </section>

      {/* Print styles */}
      <style>{`
        @page { margin: 5mm; }
        @media print {
          body * {
            visibility: hidden;
          }
          .printable-receipt, .printable-receipt * {
            visibility: visible;
          }
          .printable-receipt {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            box-shadow: none !important;
            border: none !important;
          }
          .no-print {
            display: none !important;
          }
          /* COMPACT STYLES TO FIT ON ONE PAGE */
          .print-header { padding: 1rem !important; }
          .print-header img { height: 40px !important; }
          .print-header h2 { font-size: 1.4rem !important; }
          
          .print-info-bar { padding: 1rem !important; }
          .print-info-bar h3 { font-size: 1.1rem !important; }
          
          .print-body { padding: 1rem !important; }
          
          .print-customer { padding: 1rem !important; margin-bottom: 1rem !important; gap: 0.5rem !important; }
          
          .print-locations { margin-bottom: 1rem !important; padding-bottom: 1rem !important; gap: 0.5rem !important; }
          .print-locations p { font-size: 0.85rem !important; }
          .print-locations span { font-size: 0.95rem !important; }
          
          .print-h4 { margin-bottom: 0.5rem !important; font-size: 1.1rem !important; }
          
          .print-timeline-container { margin-bottom: 0 !important; }
          .print-timeline-item { margin-bottom: 0.75rem !important; gap: 1rem !important; }
          .print-timeline-item h5 { font-size: 0.95rem !important; margin-bottom: 0 !important; }
          .print-timeline-item p { font-size: 0.8rem !important; }
        }
      `}</style>
    </div>
  );
};

export default Tracking;
