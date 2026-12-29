import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Phone,
  Send,
} from 'lucide-react';
import {
  OWNER_INFO,
  PROJECT_TYPES,
  type InquiryProjectTypeKey,
  type Lang,
} from '../data/projects';
import { SITE_COPY } from '../data/translations';
import {
  buildWhatsAppUrl,
  formatInquiryMessage,
  validateInquiryForm,
  type InquiryFormData,
  type InquiryFormErrors,
} from '../utils/portfolio';
import { WhatsAppIcon } from './WhatsAppIcon';

const INITIAL_FORM: InquiryFormData = {
  name: '',
  phone: '',
  projectType: '',
  details: '',
};

interface PreparedMessage {
  text: string;
  url: string;
}

interface ContactSectionProps {
  lang: Lang;
  preselectedRequest: {
    key: InquiryProjectTypeKey;
    seq: number;
  } | null;
}

export function ContactSection({
  lang,
  preselectedRequest,
}: ContactSectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [preparedMessage, setPreparedMessage] = useState<PreparedMessage | null>(
    null
  );

  const copy = SITE_COPY[lang].contact;
  const isRtl = lang === 'ar';

  useEffect(() => {
    if (!preselectedRequest) return;
    setFormData((prev) => ({
      ...prev,
      projectType: preselectedRequest.key,
    }));
    setErrors((prev) => ({ ...prev, projectType: undefined }));
    setPreparedMessage(null);
  }, [preselectedRequest]);

  // Clear stale error messages if user toggles language mid-interaction
  useEffect(() => {
    setErrors({});
    setPreparedMessage((prev) => {
      if (!prev) return null;
      const text = formatInquiryMessage(formData, lang);
      return { text, url: buildWhatsAppUrl(OWNER_INFO.phoneDigits, text) };
    });
  }, [lang]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_INFO.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      const input = document.createElement('input');
      input.value = OWNER_INFO.phoneDisplay;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2500);
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage.text);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = preparedMessage.text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    }
  };

  const handleFieldChange = (
    field: keyof InquiryFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedMessage) {
      setPreparedMessage(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiryForm(formData, lang);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setPreparedMessage(null);
      return;
    }

    setErrors({});
    const text = formatInquiryMessage(formData, lang);
    const url = buildWhatsAppUrl(OWNER_INFO.phoneDigits, text);
    setPreparedMessage({ text, url });
  };

  return (
    <section
      id="contact"
      className="bg-[#090D16] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-blue-400 sm:text-sm">
            {copy.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {copy.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Direct Contact Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-white">
                {copy.directTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {copy.directDesc}
              </p>

              {/* Phone Number Box */}
              <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                <p className="text-xs text-slate-400">{copy.phoneLabel}</p>
                <p
                  dir="ltr"
                  className={`mt-1.5 font-display text-2xl font-bold tracking-wide text-white tabular-nums ${
                    isRtl ? 'text-right' : 'text-left'
                  }`}
                >
                  {OWNER_INFO.phoneDisplay}
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={OWNER_INFO.directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{copy.openWhatsApp}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {copiedPhone ? (
                    <>
                      <Check
                        className="h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-300">
                        {copy.copiedNumber}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{copy.copyNumber}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3.5 border-t border-slate-800 pt-5 text-xs leading-relaxed text-slate-400">
              <img
                src={OWNER_INFO.heroImage}
                alt={isRtl ? OWNER_INFO.shortName : OWNER_INFO.shortNameEn}
                referrerPolicy="no-referrer"
                className="h-12 w-12 shrink-0 rounded-full border border-slate-700 object-cover object-[center_18%]"
              />
              <div>
                <p className="font-semibold text-slate-200">
                  {isRtl ? OWNER_INFO.fullName : OWNER_INFO.fullNameEn}
                </p>
                <p className="mt-0.5">{copy.directSummary}</p>
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-white">
              {copy.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              {copy.formSubtitlePrefix}
              <span dir="ltr" className="text-slate-300 tabular-nums">
                {OWNER_INFO.phoneDisplay}
              </span>
              {copy.formSubtitleSuffix}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    {copy.nameLabel}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder={copy.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`min-h-[46px] w-full rounded-lg border bg-slate-950/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${
                      errors.name ? 'border-rose-500' : 'border-slate-700'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="error-name"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    {copy.phoneInputLabel}
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={formData.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder={copy.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={`min-h-[46px] w-full rounded-lg border bg-slate-950/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${
                      isRtl ? 'text-right' : 'text-left'
                    } ${errors.phone ? 'border-rose-500' : 'border-slate-700'}`}
                  />
                  {errors.phone && (
                    <p
                      id="error-phone"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-type"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  {copy.typeLabel}
                </label>
                <div className="relative">
                  <select
                    id="inquiry-type"
                    required
                    value={formData.projectType}
                    onChange={(e) =>
                      handleFieldChange('projectType', e.target.value)
                    }
                    aria-invalid={Boolean(errors.projectType)}
                    className={`min-h-[46px] w-full appearance-none rounded-lg border bg-slate-950/90 py-2.5 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${
                      isRtl ? 'pr-4 pl-10' : 'pl-4 pr-10'
                    } ${formData.projectType ? 'text-white' : 'text-slate-500'} ${
                      errors.projectType ? 'border-rose-500' : 'border-slate-700'
                    }`}
                  >
                    <option value="" disabled className="bg-slate-950 text-slate-500">
                      {copy.typePlaceholderOption}
                    </option>
                    {PROJECT_TYPES.map((type) => (
                      <option
                        key={type.key}
                        value={type.key}
                        className="bg-slate-950 text-white"
                      >
                        {isRtl ? type.ar : type.en}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 ${
                      isRtl ? 'left-3.5' : 'right-3.5'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                {errors.projectType && (
                  <p
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-rose-400"
                  >
                    {errors.projectType}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inquiry-details"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  {copy.detailsLabel}
                </label>
                <textarea
                  id="inquiry-details"
                  rows={4}
                  required
                  value={formData.details}
                  onChange={(e) => handleFieldChange('details', e.target.value)}
                  placeholder={copy.detailsPlaceholder}
                  aria-invalid={Boolean(errors.details)}
                  aria-describedby={errors.details ? 'error-details' : undefined}
                  className={`w-full resize-y rounded-lg border bg-slate-950/90 px-4 py-3 text-sm leading-relaxed text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${
                    errors.details ? 'border-rose-500' : 'border-slate-700'
                  }`}
                />
                {errors.details && (
                  <p
                    id="error-details"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-rose-400"
                  >
                    {errors.details}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.submitBtn}</span>
              </button>
            </form>

            {/* Prepared WhatsApp Message Preview */}
            {preparedMessage && (
              <div
                data-testid="whatsapp-ready-panel"
                className="mt-6 rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-5"
              >
                <p className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{copy.readyHeading}</span>
                </p>

                <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-slate-800 bg-slate-950/90 p-3.5 font-sans text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {preparedMessage.text}
                </pre>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={preparedMessage.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="send-whatsapp-link"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 whitespace-nowrap"
                  >
                    <span>{copy.sendViaWhatsApp}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-800 whitespace-nowrap"
                  >
                    {copiedMessage ? (
                      <>
                        <Check
                          className="h-4 w-4 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{copy.copiedMessage}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>{copy.copyMessage}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
