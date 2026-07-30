import { useState } from 'react';

const EMPTY_FORM = {
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: '',
  specialRequests: ''
};

export default function Contact({ info }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitState, setSubmitState] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitState('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      setSubmitState('success');
      setForm(EMPTY_FORM);
      setTimeout(() => setSubmitState('idle'), 5000);
    } catch (err) {
      setSubmitState('error');
      setErrorMessage(err.message);
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <h2 className="section-title">Visit Us</h2>
      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-item">
            <h4>Address</h4>
            <p>{info.address}</p>
          </div>
          <div className="contact-item">
            <h4>Hours</h4>
            <p>{info.hours}</p>
          </div>
          <div className="contact-item">
            <h4>Phone</h4>
            <p>{info.phone}</p>
          </div>
          <div className="contact-item">
            <h4>Rating</h4>
            <p>★ {info.rating} on Google</p>
          </div>
        </div>

        <div className="contact-form">
          <h3>Book a Table</h3>

          {submitState === 'success' && (
            <div className="alert alert-success">
              Reservation confirmed! We'll contact you shortly.
            </div>
          )}
          {submitState === 'error' && (
            <div className="alert alert-error">{errorMessage}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date *</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  min={today}
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="time">Time *</label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="guests">Number of Guests *</label>
              <select
                id="guests"
                name="guests"
                value={form.guests}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4">4 People</option>
                <option value="5">5 People</option>
                <option value="6">6+ People</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="specialRequests">Special Requests</label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                rows="3"
                value={form.specialRequests}
                onChange={handleChange}
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%' }}
              disabled={submitState === 'submitting'}
            >
              {submitState === 'submitting' ? 'Confirming…' : 'Confirm Reservation'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
