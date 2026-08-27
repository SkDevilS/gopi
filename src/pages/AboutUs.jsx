import React from 'react';
import { Building2, Users, Target, MapPin } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <section style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>About Us</h1>
          <p style={{ fontSize: '1.2rem', color: '#CBD5E1', maxWidth: '600px', margin: '0 auto' }}>
            Delivering excellence since our inception. Learn more about Gopi Couriers and our mission.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '1rem' }}>Who We Are</h2>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                  Gopi Couriers is a leading logistics and courier service provider in India. Based in Janakpuri, New Delhi, we specialize in fast, secure, and reliable delivery services for both individuals and businesses.
                </p>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
                  With years of experience in the logistics industry, we understand the importance of your packages. Whether it's a crucial business document or a fragile gift, we treat every parcel with the utmost care and professionalism.
                </p>
              </div>
              <div style={{ background: 'var(--bg-color)', borderRadius: 'var(--radius-lg)', padding: '3rem', display: 'flex', justifyContent: 'center' }}>
                <Building2 size={120} color="var(--accent)" opacity={0.2} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
              <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
                <Target size={40} color="var(--accent)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Our Mission</h3>
                <p style={{ color: 'var(--text-muted)' }}>To provide seamless, affordable, and timely delivery solutions across the nation, bridging the gap between sender and receiver.</p>
              </div>
              
              <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
                <Users size={40} color="var(--accent)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Our Team</h3>
                <p style={{ color: 'var(--text-muted)' }}>A dedicated group of logistics professionals, drivers, and support staff committed to ensuring your satisfaction.</p>
              </div>
              
              <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
                <MapPin size={40} color="var(--accent)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Our Location</h3>
                <p style={{ color: 'var(--text-muted)' }}>Headquartered in the bustling heart of West Delhi at Janakpuri, ensuring excellent connectivity.</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
