import React from 'react';

const Terms = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '4rem 0', backgroundColor: 'var(--bg-color)', minHeight: 'calc(100vh - 72px)' }}>
      <div className="container" style={{ maxWidth: '800px', backgroundColor: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '2rem', fontSize: '2.5rem' }}>Terms and Conditions</h1>
        
        <div style={{ color: 'var(--text-main)', lineHeight: '1.8', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <p>Welcome to Gopi Couriers. By using our services, you agree to comply with and be bound by the following terms and conditions.</p>
          
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '1rem' }}>1. Service Agreement</h2>
          <p>We agree to provide courier and logistics services as requested by the customer, subject to these terms. The customer agrees to provide accurate and complete information regarding the shipment.</p>
          
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '1rem' }}>2. Prohibited Items</h2>
          <p>Customers must not send hazardous materials, illegal substances, perishable goods, or items that are restricted by law. Gopi Couriers reserves the right to refuse any shipment.</p>
          
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '1rem' }}>3. Liability</h2>
          <p>While we take the utmost care, Gopi Couriers is not liable for damages caused by improper packaging by the sender, acts of God, or circumstances beyond our control. Insurance is recommended for valuable items.</p>
          
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '1rem' }}>4. Modifications</h2>
          <p>We reserve the right to modify these terms at any time. Changes will be posted on this page.</p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
