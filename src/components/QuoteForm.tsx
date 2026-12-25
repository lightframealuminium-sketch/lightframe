import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { COMPANY, SERVICES } from '../data/company';

interface QuoteFormProps {
  selectedService: string;
}

interface FormValues {
  name: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function QuoteForm({ selectedService }: QuoteFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    service: selectedService || SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(false);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = values.phone.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!values.service.trim()) {
      nextErrors.service = 'Please select the service you need.';
    }
    if (values.message.trim().length < 8) {
      nextErrors.message = 'Please describe your project, sizes, or Harare suburb.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const buildQuoteSummary = () => {
    return [
      `Hello Lightframe Aluminium, I would like a quotation.`,
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Service Needed: ${values.service}`,
      `Details: ${values.message.trim()}`,
    ].join('\n');
  };

  const whatsappHref = `${COMPANY.whatsappUrl}?text=${encodeURIComponent(buildQuoteSummary())}`;
  const mailtoHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Quotation Request - ${values.service}`
  )}&body=${encodeURIComponent(buildQuoteSummary())}`;

  if (submitted) {
    return (
      <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#0b0b0c] text-[#f2c21a]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold text-[#0b0b0c]">
              Quote Request Ready to Send
            </h3>
            <p className="text-sm leading-relaxed text-neutral-600">
              Thank you, {values.name.trim()}. Send your details directly via WhatsApp for the
              fastest phone quotation, or send via email to our Graniteside workshop.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-700 space-y-1.5">
          <p>
            <span className="font-medium text-[#0b0b0c]">Service:</span> {values.service}
          </p>
          <p>
            <span className="font-medium text-[#0b0b0c]">Phone:</span> {values.phone}
          </p>
          <p className="break-words">
            <span className="font-medium text-[#0b0b0c]">Message:</span> {values.message}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#f2c21a] px-5 py-2.5 text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-[#e0b212] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>

          <a
            href={mailtoHref}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#0b0b0c] bg-white px-5 py-2.5 text-sm font-medium text-[#0b0b0c] transition-colors hover:bg-neutral-50 whitespace-nowrap"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Send via Email</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setValues((prev) => ({ ...prev, name: '', phone: '', message: '' }));
            }}
            className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-neutral-600 hover:text-[#0b0b0c] cursor-pointer"
          >
            Edit or Start New Quote
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 space-y-5"
    >
      <div className="border-b border-neutral-100 pb-4">
        <h3 className="text-xl font-bold tracking-tight text-[#0b0b0c]">
          Get a Free Quote
        </h3>
        <p className="mt-1 text-sm text-neutral-600">
          Share your measurements or requirements for a free phone or WhatsApp estimate.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="quote-name" className="block text-sm font-medium text-[#0b0b0c]">
            Name
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            className="w-full min-h-[44px] rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#0b0b0c] placeholder:text-neutral-400 focus:border-[#0b0b0c] focus:outline-none focus:ring-1 focus:ring-[#0b0b0c]"
          />
          {errors.name && (
            <p className="text-xs text-red-600" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="quote-phone" className="block text-sm font-medium text-[#0b0b0c]">
            Phone
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+263 7..."
            value={values.phone}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            className="w-full min-h-[44px] rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#0b0b0c] placeholder:text-neutral-400 focus:border-[#0b0b0c] focus:outline-none focus:ring-1 focus:ring-[#0b0b0c]"
          />
          {errors.phone && (
            <p className="text-xs text-red-600" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="quote-service" className="block text-sm font-medium text-[#0b0b0c]">
          Service Needed
        </label>
        <select
          id="quote-service"
          name="service"
          value={values.service}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, service: e.target.value }));
            if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
          }}
          aria-invalid={Boolean(errors.service)}
          className="w-full min-h-[44px] rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#0b0b0c] focus:border-[#0b0b0c] focus:outline-none focus:ring-1 focus:ring-[#0b0b0c]"
        >
          {SERVICES.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="Multiple Services / Full House">Multiple Services / Full House</option>
          <option value="Site Visit Request (Harare)">Site Visit Request (Harare)</option>
        </select>
        {errors.service && (
          <p className="text-xs text-red-600" role="alert">
            {errors.service}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="quote-message" className="block text-sm font-medium text-[#0b0b0c]">
          Message
        </label>
        <textarea
          id="quote-message"
          name="message"
          rows={4}
          placeholder="Share approximate sizes (width x height), number of units, preferred finish, or your location in Harare..."
          value={values.message}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, message: e.target.value }));
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          aria-invalid={Boolean(errors.message)}
          className="w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#0b0b0c] placeholder:text-neutral-400 focus:border-[#0b0b0c] focus:outline-none focus:ring-1 focus:ring-[#0b0b0c]"
        />
        {errors.message && (
          <p className="text-xs text-red-600" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#f2c21a] px-6 py-2.5 text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-[#e0b212] whitespace-nowrap cursor-pointer"
        >
          Get a Free Quote
        </button>
        <span className="text-xs text-neutral-500">
          Phone &amp; WhatsApp quotes are free
        </span>
      </div>
    </form>
  );
}
