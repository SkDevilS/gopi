import React from 'react';

const FAQ = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '4rem 0', backgroundColor: 'var(--bg-color)', minHeight: 'calc(100vh - 72px)' }}>
      <div className="container" style={{ maxWidth: '800px', backgroundColor: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '2rem', fontSize: '2.5rem' }}>Frequently Asked Questions</h1>
        
        <div style={{ color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>How can I track my package?</h3>
            <p style={{ color: 'var(--text-muted)' }}>You can track your package by entering your Tracking ID on our Tracking page.</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>What are your operating hours?</h3>
            <p style={{ color: 'var(--text-muted)' }}>Our support and delivery teams operate Monday to Saturday, from 9:00 AM to 8:00 PM.</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>Do you offer same-day delivery?</h3>
            <p style={{ color: 'var(--text-muted)' }}>Yes, same-day delivery is available for select local routes within major cities. Please contact support for availability.</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>How do I pay for my shipment?</h3>
            <p style={{ color: 'var(--text-muted)' }}>Once you initiate a booking, our support team will email you with a confirmation and an online payment link.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
