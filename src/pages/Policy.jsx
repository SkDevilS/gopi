import React from 'react';

const Policy = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '4rem 0', backgroundColor: 'var(--bg-color)', minHeight: 'calc(100vh - 72px)' }}>
      <div className="container" style={{ maxWidth: '800px', backgroundColor: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '2rem', fontSize: '2.5rem' }}>Refund and Shipping Policy</h1>
        
        <div style={{ color: 'var(--text-main)', lineHeight: '1.8', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '1rem' }}>Shipping Policy</h2>
          <p>Our standard delivery times vary depending on the destination. Local deliveries usually take 1-2 business days, while inter-state deliveries may take 3-5 business days. Once a package is dispatched, you will receive a tracking ID to monitor its progress.</p>
          
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '1rem' }}>Refund Policy</h2>
          <p>We strive to deliver your packages on time. However, if a delay occurs due to operational issues on our end, you may be eligible for a partial refund.</p>
          <ul style={{ listStyleType: 'disc', paddingLeft: '2rem', color: 'var(--text-muted)' }}>
            <li>Refunds are not applicable for delays caused by extreme weather, natural disasters, or incorrect address details provided by the sender.</li>
            <li>If a package is lost in transit, you are entitled to a refund based on the declared value of the goods (up to a maximum liability limit) if insurance was purchased.</li>
            <li>Cancellation of a booking prior to dispatch will incur a 10% processing fee.</li>
          </ul>

          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '1rem' }}>How to Request a Refund</h2>
          <p>To request a refund, please email our support team with your Tracking ID and the reason for the request. Refund processing typically takes 7-10 business days.</p>
        </div>
      </div>
    </div>
  );
};

export default Policy;
