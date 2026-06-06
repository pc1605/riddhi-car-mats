import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { BRAND } from '../../data/brand';
import { buildInquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import './InquiryForm.css';

const fieldVariant: Variants = {
  hidden: { opacity: 0, x: -30 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, delay: i * 0.1, ease: 'easeOut' },
  }),
};

function validatePhone(phone: string) {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  message: string;
  [key: string]: string;
}

interface InquiryFormProps {
  carName?: string;
  productName?: string;
}

export default function InquiryForm({ carName, productName }: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState<FormState>({
    name: '', phone: '', email: '', message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!validatePhone(form.phone)) {
      setError('Please enter a valid phone number (at least 10 digits).');
      return;
    }

    const text = buildInquiryMessage({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email,
      message: form.message,
      productName,
      carName,
    });

    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const fields: Array<{
    name: keyof FormState;
    label: string;
    type: string;
    placeholder: string;
    required: boolean;
  }> = [
    { name: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe', required: true },
    { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true },
    { name: 'email', label: 'Email (Optional)', type: 'email', placeholder: 'john@example.com', required: false },
  ];

  return (
    <div className="inquiry-form" id="contact">
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            noValidate
          >
            <h3>Get a Quote</h3>
            <p className="subtitle">
              {productName || carName
                ? `Interested in ${productName || carName}? Send your details — we reply ${BRAND.responseTime}.`
                : `Fill in your details and we'll get back to you ${BRAND.responseTime}.`}
            </p>

            {error && (
              <p className="inquiry-error" role="alert">
                {error}
              </p>
            )}

            {fields.map((field, i) => (
              <motion.div
                key={field.name}
                className="form-group"
                custom={i}
                variants={fieldVariant}
              >
                <label className="form-label" htmlFor={`inquiry-${field.name}`}>
                  {field.label}
                </label>
                <input
                  id={`inquiry-${field.name}`}
                  className="form-input"
                  type={field.type}
                  name={field.name as string}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={handleChange}
                  required={field.required}
                  aria-required={field.required}
                  autoComplete={field.name === 'phone' ? 'tel' : (field.name as React.HTMLInputAutoCompleteAttribute)}
                />
              </motion.div>
            ))}

            <motion.div
              className="form-group"
              custom={3}
              variants={fieldVariant}
            >
              <label className="form-label" htmlFor="inquiry-message">
                Message (Optional)
              </label>
              <textarea
                id="inquiry-message"
                className="form-input"
                name="message"
                placeholder="Tell us about your requirements..."
                value={form.message}
                onChange={handleChange}
              />
            </motion.div>

            <motion.button
              type="submit"
              className="inquiry-submit"
              custom={4}
              variants={fieldVariant}
            >
              Send via WhatsApp
            </motion.button>
            <p className="inquiry-hint">
              You&apos;ll be redirected to WhatsApp with your details pre-filled.
            </p>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            className="inquiry-success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="30" />
              <path d="M20 33 L28 41 L44 24" />
            </svg>
            <h3>Thank You!</h3>
            <p>
              Complete your message in WhatsApp if it didn&apos;t open automatically.
              We&apos;ll reply {BRAND.responseTime}.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
