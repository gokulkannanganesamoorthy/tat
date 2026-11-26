import { useState, useRef } from 'react';
import './EnquirySection.css';

const ENQUIRY_OPTIONS = [
  'Test Campaign Shoot',
  'A Brand Campaign',
  'Content & Production',
  'Long-term Brand Growth Partnership',
  "Not sure yet. Let's talk!",
];

const INITIAL_ERRORS = {
  brandName: '',
  handle: '',
  name: '',
  email: '',
};

const EnquirySection = ({
  preselectedOption = 'Test Campaign Shoot',
  onOptionChange,
}) => {
  const [formData, setFormData] = useState({
    brandName: '',
    handle: '',
    name: '',
    email: '',
    lookingFor: preselectedOption,
    notes: '',
  });
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const formRef = useRef(null);

  const selectedLookingFor = onOptionChange ? preselectedOption : formData.lookingFor;

  const validateField = (fieldName, value) => {
    const trimmed = value.trim();
    if (fieldName === 'brandName' && !trimmed) {
      return 'Please enter your brand or business name.';
    }
    if (fieldName === 'handle' && !trimmed) {
      return 'Please share your website URL or Instagram handle.';
    }
    if (fieldName === 'name' && !trimmed) {
      return 'Please enter your name.';
    }
    if (fieldName === 'email') {
      if (!trimmed) {
        return 'Please enter your email address.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Enter an email address in the format you@example.com.';
      }
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'lookingFor' && onOptionChange) {
      onOptionChange(value);
    }
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {
      brandName: validateField('brandName', formData.brandName),
      handle: validateField('handle', formData.handle),
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
    };

    setTouched({
      brandName: true,
      handle: true,
      name: true,
      email: true,
    });
    setErrors(nextErrors);

    const firstInvalidKey = Object.keys(nextErrors).find((k) => nextErrors[k]);
    if (firstInvalidKey) {
      const invalidEl = formRef.current?.querySelector(`[name="${firstInvalidKey}"]`);
      invalidEl?.focus();
      setStatusMessage('Please fix the highlighted fields before submitting.');
      return;
    }

    setStatus('submitting');
    setStatusMessage('Sending your campaign enquiry...');

    const submitData = {
      access_key: '792e0ff2-8cde-48b2-83ab-28fc51156139',
      subject: `New Enquiry: ${selectedLookingFor} — ${formData.brandName}`,
      name: formData.name,
      email: formData.email,
      message: [
        `Brand / Business: ${formData.brandName}`,
        `Website / Instagram: ${formData.handle}`,
        `Looking For: ${selectedLookingFor}`,
        `Notes: ${formData.notes || 'None provided'}`,
      ].join('\n'),
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setStatusMessage(
          'Enquiry received. We will review your brand and reach out shortly.'
        );
        setFormData({
          brandName: '',
          handle: '',
          name: '',
          email: '',
          lookingFor: 'Test Campaign Shoot',
          notes: '',
        });
        setTouched({});
        setErrors(INITIAL_ERRORS);
      } else {
        setStatus('error');
        setStatusMessage('Failed to send your enquiry. Please try again.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Network error while sending. Please try again.');
    }
  };

  return (
    <section className="enq-section" id="enquiry">
      <div className="enq-container">
        <div className="enq-intro">
          <p className="enq-eyebrow">07 // START A CONVERSATION</p>
          <h2 id="enquiry-heading" className="enq-headline">
            Have a Brand?{' '}
            <span className="enq-headline-serif">We&apos;ve Got Ideas.</span>
          </h2>
          <p className="enq-subheadline">
            Tell us a little about your brand. Let&apos;s see what we can create
            together.
          </p>

          <div className="enq-promise-box">
            <p className="enq-promise-title">What happens after you submit:</p>
            <ul className="enq-promise-list">
              <li>We hop on a genuine discovery call — no generic pitch decks.</li>
              <li>We study your competitors, content frequency, and market gaps.</li>
              <li>We propose a tailored campaign or Test Campaign Shoot scope.</li>
            </ul>
          </div>
        </div>

        <div className="enq-form-card">
          <div className="visually-hidden" role="status" aria-live="polite">
            {statusMessage}
          </div>

          {status === 'success' ? (
            <div className="enq-success">
              <p className="enq-eyebrow">ENQUIRY RECEIVED</p>
              <h3 className="enq-success-title">
                We&apos;re Already Thinking About Your Brand.
              </h3>
              <p className="enq-success-body">
                Our team will review your brand details and get back to you
                shortly to schedule your discovery conversation.
              </p>
              <button
                type="button"
                className="enq-reset-btn interactive"
                onClick={() => {
                  setStatus('idle');
                  setStatusMessage('');
                }}
              >
                [ SEND ANOTHER ENQUIRY ]
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              className="enq-form"
              aria-labelledby="enquiry-heading"
              method="POST"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="enq-field">
                <label htmlFor="enq-brand" className="enq-label">
                  Brand / Business Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="enq-brand"
                  name="brandName"
                  type="text"
                  required
                  autoComplete="organization"
                  placeholder="What's your brand called?"
                  value={formData.brandName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.brandName ? 'true' : 'false'}
                  aria-describedby={errors.brandName ? 'enq-brand-error' : undefined}
                  className={`enq-input ${errors.brandName ? 'is-invalid' : ''}`}
                />
                {errors.brandName && (
                  <p id="enq-brand-error" className="enq-error">
                    <span role="img" aria-label="Error">
                      !
                    </span>{' '}
                    {errors.brandName}
                  </p>
                )}
              </div>

              <div className="enq-field">
                <label htmlFor="enq-handle" className="enq-label">
                  Website / Instagram Handle <span aria-hidden="true">*</span>
                </label>
                <input
                  id="enq-handle"
                  name="handle"
                  type="text"
                  required
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="Where can we find you?"
                  value={formData.handle}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.handle ? 'true' : 'false'}
                  aria-describedby={errors.handle ? 'enq-handle-error' : undefined}
                  className={`enq-input ${errors.handle ? 'is-invalid' : ''}`}
                />
                {errors.handle && (
                  <p id="enq-handle-error" className="enq-error">
                    <span role="img" aria-label="Error">
                      !
                    </span>{' '}
                    {errors.handle}
                  </p>
                )}
              </div>

              <div className="enq-row">
                <div className="enq-field">
                  <label htmlFor="enq-name" className="enq-label">
                    Your Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enq-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'enq-name-error' : undefined}
                    className={`enq-input ${errors.name ? 'is-invalid' : ''}`}
                  />
                  {errors.name && (
                    <p id="enq-name-error" className="enq-error">
                      <span role="img" aria-label="Error">
                        !
                      </span>{' '}
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="enq-field">
                  <label htmlFor="enq-email" className="enq-label">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enq-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="Your email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'enq-email-error' : undefined}
                    className={`enq-input ${errors.email ? 'is-invalid' : ''}`}
                  />
                  {errors.email && (
                    <p id="enq-email-error" className="enq-error">
                      <span role="img" aria-label="Error">
                        !
                      </span>{' '}
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <fieldset className="enq-fieldset">
                <legend className="enq-label">What are you looking for?</legend>
                <div className="enq-radio-group">
                  {ENQUIRY_OPTIONS.map((option) => {
                    const id = `enq-opt-${option.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                    const checked = selectedLookingFor === option;
                    return (
                      <div key={option} className="enq-radio-item">
                        <input
                          type="radio"
                          id={id}
                          name="lookingFor"
                          value={option}
                          checked={checked}
                          onChange={handleChange}
                          className="enq-radio-input"
                        />
                        <label htmlFor={id} className="enq-radio-label interactive">
                          {option}
                        </label>
                      </div>
                    );
                  })}
                </div>
              </fieldset>

              <div className="enq-field">
                <label htmlFor="enq-notes" className="enq-label">
                  Anything you&apos;d like us to know?
                </label>
                <textarea
                  id="enq-notes"
                  name="notes"
                  rows={4}
                  placeholder="Tell us about your product, goals or the idea you've been thinking about..."
                  value={formData.notes}
                  onChange={handleChange}
                  className="enq-textarea"
                />
              </div>

              {status === 'error' && (
                <p className="enq-error" role="alert">
                  {statusMessage}
                </p>
              )}

              <button
                type="submit"
                className="enq-submit-btn interactive"
                disabled={status === 'submitting'}
                data-cursor="SUBMIT"
              >
                {status === 'submitting'
                  ? 'SENDING ENQUIRY...'
                  : 'ENQUIRE ABOUT YOUR CAMPAIGN'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default EnquirySection;
