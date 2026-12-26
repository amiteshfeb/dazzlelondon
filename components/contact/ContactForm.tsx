'use client';

import { useId, useState, type FormEvent } from 'react';
import { Button } from '@/components/common';
import { CONTACT_PAGE_DATA } from '@/data/contact';

export interface ContactFormProps {
  initialService?: string;
  initialLocation?: string;
}

interface FormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  postcode: string;
  service: string;
  location: string;
  details: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({
  initialService = '',
  initialLocation = '',
}: ContactFormProps) {
  const formId = useId();
  const [values, setValues] = useState<FormValues>({
    name: '',
    company: '',
    email: '',
    phone: '',
    postcode: '',
    service: initialService,
    location: initialLocation,
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [bannerError, setBannerError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const updateField = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (bannerError) {
      setBannerError('');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!values.company.trim()) nextErrors.company = 'Please enter your company name.';
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your work email.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!values.phone.trim()) nextErrors.phone = 'Please enter a contact phone number.';
    if (!values.service) nextErrors.service = 'Please select the service you need.';
    if (!values.location) nextErrors.location = 'Please select your primary area or hub.';
    if (!values.details.trim()) {
      nextErrors.details = 'Please tell us your approximate size, frequency, or brief notes.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      if (nextErrors.email && values.email.trim() && !EMAIL_REGEX.test(values.email.trim())) {
        setBannerError(CONTACT_PAGE_DATA.form.emailErrorMessage);
      } else {
        setBannerError(CONTACT_PAGE_DATA.form.validationErrorMessage);
      }
      return;
    }

    setErrors({});
    setBannerError('');
    setSubmitted(true);
  };

  return (
    <form
      className="contact-form-card"
      id="contact-quote-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <h2>{CONTACT_PAGE_DATA.form.title}</h2>
      <p className="contact-form-sub">{CONTACT_PAGE_DATA.form.subtitle}</p>

      <div className="contact-form-grid">
        <div className="contact-field-group">
          <label className="contact-label" htmlFor={`${formId}-name`}>
            Your Name <span className="contact-required">*</span>
          </label>
          <input
            id={`${formId}-name`}
            className="contact-field"
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Jane Doe"
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-err` : undefined}
            required
          />
          {errors.name && (
            <span id={`${formId}-name-err`} className="contact-field-error">
              {errors.name}
            </span>
          )}
        </div>

        <div className="contact-field-group">
          <label className="contact-label" htmlFor={`${formId}-company`}>
            Company <span className="contact-required">*</span>
          </label>
          <input
            id={`${formId}-company`}
            className="contact-field"
            type="text"
            name="company"
            autoComplete="organization"
            placeholder="Acme London Ltd"
            value={values.company}
            onChange={(e) => updateField('company', e.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? `${formId}-company-err` : undefined}
            required
          />
          {errors.company && (
            <span id={`${formId}-company-err`} className="contact-field-error">
              {errors.company}
            </span>
          )}
        </div>

        <div className="contact-field-group">
          <label className="contact-label" htmlFor={`${formId}-email`}>
            Work Email <span className="contact-required">*</span>
          </label>
          <input
            id={`${formId}-email`}
            className="contact-field"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@company.co.uk"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formId}-email-err` : undefined}
            required
          />
          {errors.email && (
            <span id={`${formId}-email-err`} className="contact-field-error">
              {errors.email}
            </span>
          )}
        </div>

        <div className="contact-field-group">
          <label className="contact-label" htmlFor={`${formId}-phone`}>
            Phone Number <span className="contact-required">*</span>
          </label>
          <input
            id={`${formId}-phone`}
            className="contact-field"
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="020 7946 0123"
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
            required
          />
          {errors.phone && (
            <span id={`${formId}-phone-err`} className="contact-field-error">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="contact-field-group">
          <label className="contact-label" htmlFor={`${formId}-service`}>
            Service Required <span className="contact-required">*</span>
          </label>
          <select
            id={`${formId}-service`}
            className="contact-field"
            name="service"
            value={values.service}
            onChange={(e) => updateField('service', e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? `${formId}-service-err` : undefined}
            required
          >
            <option value="">Select a service...</option>
            {CONTACT_PAGE_DATA.form.serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.service && (
            <span id={`${formId}-service-err`} className="contact-field-error">
              {errors.service}
            </span>
          )}
        </div>

        <div className="contact-field-group">
          <label className="contact-label" htmlFor={`${formId}-location`}>
            Location / Area <span className="contact-required">*</span>
          </label>
          <select
            id={`${formId}-location`}
            className="contact-field"
            name="location"
            value={values.location}
            onChange={(e) => updateField('location', e.target.value)}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? `${formId}-location-err` : undefined}
            required
          >
            <option value="">Select your area...</option>
            {CONTACT_PAGE_DATA.form.locationOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.location && (
            <span id={`${formId}-location-err`} className="contact-field-error">
              {errors.location}
            </span>
          )}
        </div>

        <div className="contact-field-group contact-field-group--full">
          <label className="contact-label" htmlFor={`${formId}-postcode`}>
            Postcode (optional)
          </label>
          <input
            id={`${formId}-postcode`}
            className="contact-field"
            type="text"
            name="postcode"
            autoComplete="postal-code"
            placeholder="e.g. EC2A 4RQ"
            value={values.postcode}
            onChange={(e) => updateField('postcode', e.target.value)}
          />
        </div>

        <div className="contact-field-group contact-field-group--full">
          <label className="contact-label" htmlFor={`${formId}-details`}>
            Premises Details &amp; Schedule <span className="contact-required">*</span>
          </label>
          <textarea
            id={`${formId}-details`}
            className="contact-field contact-textarea"
            name="details"
            placeholder="Approx. sq ft, visits per week, preferred cleaning hours, or multi-site notes..."
            value={values.details}
            onChange={(e) => updateField('details', e.target.value)}
            aria-invalid={Boolean(errors.details)}
            aria-describedby={errors.details ? `${formId}-details-err` : undefined}
            required
          />
          {errors.details && (
            <span id={`${formId}-details-err`} className="contact-field-error">
              {errors.details}
            </span>
          )}
        </div>
      </div>

      <Button type="submit" variant="primary" fullWidth showArrow>
        {CONTACT_PAGE_DATA.form.submitLabel}
      </Button>

      {bannerError && (
        <div className="contact-form-alert" role="alert">
          {bannerError}
        </div>
      )}

      {submitted && (
        <div className="contact-form-status" role="status" aria-live="polite">
          {CONTACT_PAGE_DATA.form.successMessage}
        </div>
      )}
    </form>
  );
}
