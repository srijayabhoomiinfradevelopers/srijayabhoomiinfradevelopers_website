import EnquiryForm from '../../Contact/EnquiryForm';

export default function EnquirySplitSection() {
  return (
    <section
      className="home-enquiry"
      aria-labelledby="home-enquiry-heading"
    >
      <div className="container">
        <div className="home-enquiry__grid">
          <div className="home-enquiry__copy">
            <p className="eyebrow">FINAL STEP</p>
            <h2 id="home-enquiry-heading" className="heading-display home-enquiry__title">
              Secure Your{' '}
              <em className="heading-italic-gold">Site Visit Today</em>
            </h2>
            <p className="home-enquiry__desc">
              Connect directly with Sri Jaya Bhoomi Infra and Developers for plot
              availability, layout plans, and guided site tours across Mancherial.
            </p>
          </div>

          <div className="home-enquiry__card">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
