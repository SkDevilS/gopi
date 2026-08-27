import React, { useState } from 'react';
import { Truck, MapPin, Package, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

const cities = [
  "New Delhi",
  "Mumbai",
  "Bangalore",
  "Chennai",
  "Kolkata",
  "Hyderabad",
  "Pune",
  "Ahmedabad",
  "Jaipur"
];

const Home = () => {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    weight: '',
    packageType: 'Document'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '6rem 0', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4rem', flexWrap: 'wrap' }}>
            <div className="hero-content" style={{ flex: '1 1 100%', minWidth: '280px', maxWidth: '600px' }}>
              <h1 style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.2, marginBottom: '1.5rem' }}>
                Fast, Secure, & <span style={{ color: 'var(--accent)' }}>Reliable</span> Delivery
              </h1>
              <p style={{ fontSize: '1.25rem', color: '#CBD5E1', marginBottom: '2.5rem' }}>
                Your trusted logistics partner in India. We deliver your packages safely and on time, every time.
              </p>
              <div className="flex gap-4" style={{ marginBottom: '2.5rem' }}>
                <a href="#book-courier" className="btn btn-primary">Book a Courier</a>
                <a href="/track" className="btn btn-secondary">Track Package</a>
              </div>
              
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', color: '#94A3B8', fontSize: '0.95rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ShieldCheck size={20} color="var(--success)" />
                  100% Safe & Secure
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={20} color="var(--success)" />
                  24/7 Support
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Truck size={20} color="var(--success)" />
                  Nationwide Delivery
                </div>
              </div>
            </div>
            <div className="hero-img-container" style={{ flex: '1 1 100%', minWidth: '280px', display: 'flex', justifyContent: 'center' }}>
              <img
                src="/hero-cartoon.png"
                alt="Fast and reliable courier delivery"
                style={{ width: '100%', maxWidth: '550px', height: 'auto', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '5rem 0', backgroundColor: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>Why Choose Us</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>Experience the best courier service with our dedicated features designed for your convenience.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'transform 0.3s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ background: 'rgba(249, 115, 22, 0.1)', color: 'var(--accent)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
                <Clock size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Express Delivery</h3>
              <p style={{ color: 'var(--text-muted)' }}>We guarantee fast and timely delivery across all major cities.</p>
            </div>

            <div style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'transform 0.3s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ background: 'rgba(249, 115, 22, 0.1)', color: 'var(--accent)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
                <ShieldCheck size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Secure Handling</h3>
              <p style={{ color: 'var(--text-muted)' }}>Your parcels are handled with the utmost care and security.</p>
            </div>

            <div style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'transform 0.3s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ background: 'rgba(249, 115, 22, 0.1)', color: 'var(--accent)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
                <MapPin size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Real-time Tracking</h3>
              <p style={{ color: 'var(--text-muted)' }}>Know exactly where your package is at any given time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--bg-color)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>How It Works</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>4 simple steps to get your package delivered safely.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', position: 'relative' }}>
            <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
              <div style={{ background: 'white', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>1</div>
              <h4 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>Book Online</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Fill our simple booking form with package details.</p>
            </div>
            <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
              <div style={{ background: 'white', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>2</div>
              <h4 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>We Pick Up</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Our courier picks up the package from your location.</p>
            </div>
            <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
              <div style={{ background: 'white', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>3</div>
              <h4 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>Track Package</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Monitor your shipment's progress in real-time.</p>
            </div>
            <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
              <div style={{ background: 'white', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>4</div>
              <h4 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>Fast Delivery</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Safe and timely delivery to the destination.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ backgroundColor: 'var(--primary)', padding: '4rem 0', color: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--accent)', marginBottom: '0.5rem' }}>50k+</div>
              <div style={{ color: '#CBD5E1', fontSize: '1.1rem' }}>Packages Delivered</div>
            </div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--accent)', marginBottom: '0.5rem' }}>120+</div>
              <div style={{ color: '#CBD5E1', fontSize: '1.1rem' }}>Cities Covered</div>
            </div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--accent)', marginBottom: '0.5rem' }}>99%</div>
              <div style={{ color: '#CBD5E1', fontSize: '1.1rem' }}>On-Time Rate</div>
            </div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--accent)', marginBottom: '0.5rem' }}>5k+</div>
              <div style={{ color: '#CBD5E1', fontSize: '1.1rem' }}>Happy Clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="book-courier" style={{ padding: '5rem 0', backgroundColor: 'var(--bg-color)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>Book a Courier</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Fill in the details below to book your shipment.</p>
          </div>

          {!isSubmitted ? (
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
              <form onSubmit={handleSubmit}>
                <div className="responsive-grid-2" style={{ display: 'grid', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div className="form-group">
                    <label htmlFor="origin">Pickup City</label>
                    <div style={{ position: 'relative' }}>
                      <MapPin size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <select
                        name="origin"
                        id="origin"
                        className="form-control"
                        style={{ width: '100%', paddingLeft: '2.5rem' }}
                        value={formData.origin}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>Select City</option>
                        {cities.map(city => <option key={`org-${city}`} value={city}>{city}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="destination">Destination City</label>
                    <div style={{ position: 'relative' }}>
                      <MapPin size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <select
                        name="destination"
                        id="destination"
                        className="form-control"
                        style={{ width: '100%', paddingLeft: '2.5rem' }}
                        value={formData.destination}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>Select City</option>
                        {cities.map(city => <option key={`dest-${city}`} value={city}>{city}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="responsive-grid-2" style={{ display: 'grid', gap: '1.5rem', marginBottom: '2rem' }}>
                  <div className="form-group">
                    <label htmlFor="packageType">Package Type</label>
                    <div style={{ position: 'relative' }}>
                      <Package size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <select
                        name="packageType"
                        id="packageType"
                        className="form-control"
                        style={{ width: '100%', paddingLeft: '2.5rem' }}
                        value={formData.packageType}
                        onChange={handleChange}
                        required
                      >
                        <option value="Document">Document</option>
                        <option value="Box">Box / Parcel</option>
                        <option value="Fragile">Fragile Items</option>
                        <option value="Heavy">Heavy Equipment</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="weight">Approx Weight (kg)</label>
                    <input
                      type="number"
                      name="weight"
                      id="weight"
                      min="0.1"
                      step="0.1"
                      placeholder="e.g. 2.5"
                      className="form-control"
                      value={formData.weight}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>
                  Continue to Booking
                </button>
              </form>
            </div>
          ) : (
            <div className="success-card animate-fade-in delay-100">
              <div style={{ background: 'rgba(34, 197, 94, 0.1)', color: 'var(--success)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <Package size={40} />
              </div>
              <h3>Booking Initiated!</h3>
              <p>
                To confirm your booking from <strong>{formData.origin}</strong> to <strong>{formData.destination}</strong> and complete the payment, please contact our support team.
              </p>

              <div style={{ background: 'var(--bg-color)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }}>
                <p style={{ margin: 0, fontWeight: 500, color: 'var(--primary)' }}>Support Email:</p>
                <a href={`mailto:support@gopicouriers.store?subject=Booking Confirmation: ${formData.origin} to ${formData.destination}&body=Hello Gopi Couriers team,%0D%0A%0D%0AI would like to confirm my booking.%0D%0A%0D%0AOrigin: ${formData.origin}%0D%0ADestination: ${formData.destination}%0D%0APackage Type: ${formData.packageType}%0D%0AWeight: ${formData.weight}kg%0D%0A%0D%0APlease let me know the payment details.`}
                  style={{ fontSize: '1.25rem', color: 'var(--accent)', fontWeight: 600, display: 'inline-block', marginTop: '0.5rem' }}>
                  support@gopicouriers.store
                </a>
              </div>

              <a
                href={`mailto:support@gopicouriers.store?subject=Booking Confirmation: ${formData.origin} to ${formData.destination}&body=Hello Gopi Couriers team,%0D%0A%0D%0AI would like to confirm my booking.%0D%0A%0D%0AOrigin: ${formData.origin}%0D%0ADestination: ${formData.destination}%0D%0APackage Type: ${formData.packageType}%0D%0AWeight: ${formData.weight}kg%0D%0A%0D%0APlease let me know the payment details.`}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Email Now to Confirm <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
              </a>

              <button
                onClick={() => setIsSubmitted(false)}
                className="btn"
                style={{ marginTop: '1rem', color: 'var(--text-muted)' }}
              >
                Book another package
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
