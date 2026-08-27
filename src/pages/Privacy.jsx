import React from 'react';

const Privacy = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '4rem 0', backgroundColor: 'var(--bg-color)', minHeight: 'calc(100vh - 72px)' }}>
      <div className="container" style={{ maxWidth: '800px', backgroundColor: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '2rem', fontSize: '2.5rem' }}>Privacy Policy</h1>
        
        <div style={{ color: 'var(--text-main)', lineHeight: '1.8', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <p>At Gopi Couriers, we take your privacy seriously. This policy describes how we collect, use, and protect your personal information.</p>
          
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '1rem' }}>Information Collection</h2>
          <p>We collect information such as your name, contact details, and pickup/delivery addresses when you book a shipment with us.</p>
          
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '1rem' }}>Use of Information</h2>
          <p>Your information is used solely for the purpose of fulfilling your delivery request, customer support, and providing tracking updates.</p>
          
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '1rem' }}>Data Security</h2>
          <p>We implement strict security measures to prevent unauthorized access to your personal information. We do not sell or share your data with third-party marketers.</p>
          
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '1rem' }}>Contact Us</h2>
          <p>If you have questions regarding our privacy practices, please contact us at support@gopicouriers.store.</p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
