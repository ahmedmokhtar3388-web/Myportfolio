import {
  PROJECT_TYPES,
  type InquiryProjectTypeKey,
  type Lang,
  type ProjectCategoryKey,
  type ProjectItem,
} from '../data/projects';

export interface InquiryFormData {
  name: string;
  phone: string;
  projectType: InquiryProjectTypeKey | '';
  details: string;
}

export interface InquiryFormErrors {
  name?: string;
  phone?: string;
  projectType?: string;
  details?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: InquiryFormErrors;
}

export function filterProjects(
  projects: ProjectItem[],
  categoryKey: ProjectCategoryKey
): ProjectItem[] {
  if (categoryKey === 'all') {
    return projects;
  }
  return projects.filter((project) => project.categoryKey === categoryKey);
}

export function normalizePhoneDigits(rawPhone: string): string {
  return rawPhone.replace(/[^\d]/g, '');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanPhone = normalizePhoneDigits(phoneDigits);
  const trimmed = message.trim();
  if (!trimmed) {
    return `https://wa.me/${cleanPhone}`;
  }
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(trimmed)}`;
}

export function getProjectTypeLabel(
  key: InquiryProjectTypeKey | '',
  lang: Lang
): string {
  if (!key) return '';
  const match = PROJECT_TYPES.find((item) => item.key === key);
  if (!match) return '';
  return lang === 'ar' ? match.ar : match.en;
}

export function formatInquiryMessage(
  data: InquiryFormData,
  lang: Lang = 'ar'
): string {
  const name = data.name.trim();
  const phone = data.phone.trim();
  const projectTypeLabel = getProjectTypeLabel(data.projectType, lang);
  const details = data.details.trim();

  if (lang === 'en') {
    const lines = [
      'Hello Eng. Ahmed,',
      `Name: ${name}`,
      `WhatsApp Number: ${phone}`,
      `Project Type: ${projectTypeLabel}`,
    ];
    if (details) {
      lines.push(`Brief Details: ${details}`);
    }
    return lines.join('\n');
  }

  const lines = [
    'مرحباً مهندس أحمد،',
    `الاسم: ${name}`,
    `رقم الواتساب: ${phone}`,
    `نوع المشروع المطلوب: ${projectTypeLabel}`,
  ];

  if (details) {
    lines.push(`تفاصيل مختصرة: ${details}`);
  }

  return lines.join('\n');
}

export function validateInquiryForm(
  data: InquiryFormData,
  lang: Lang = 'ar'
): ValidationResult {
  const errors: InquiryFormErrors = {};

  if (data.name.trim().length < 2) {
    errors.name =
      lang === 'en'
        ? 'Please enter your full name or company name.'
        : 'يرجى إدخال الاسم الكامل أو اسم الشركة.';
  }

  const digits = normalizePhoneDigits(data.phone);
  if (digits.length < 8 || digits.length > 15) {
    errors.phone =
      lang === 'en'
        ? 'Please enter a valid WhatsApp number.'
        : 'يرجى إدخال رقم واتساب صحيح مع رمز الدولة إن أمكن.';
  }

  if (!data.projectType) {
    errors.projectType =
      lang === 'en'
        ? 'Please select the required project type.'
        : 'يرجى اختيار نوع المشروع المطلوب.';
  }

  if (data.details.trim().length < 10) {
    errors.details =
      lang === 'en'
        ? 'Please write at least 10 characters describing your project.'
        : 'يرجى كتابة نبذة مختصرة لا تقل عن 10 أحرف حول المشروع.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
