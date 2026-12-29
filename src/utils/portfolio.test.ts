import test from 'node:test';
import assert from 'node:assert/strict';
import { projectsData, OWNER_INFO } from '../data/projects';
import {
  filterProjects,
  buildWhatsAppUrl,
  formatInquiryMessage,
  validateInquiryForm,
  getProjectTypeLabel,
} from './portfolio';

test('filterProjects returns all projects when category is all', () => {
  const result = filterProjects(projectsData, 'all');
  assert.equal(result.length, 3);
});

test('filterProjects returns only matching category items', () => {
  const medical = filterProjects(projectsData, 'medical');
  assert.equal(medical.length, 1);
  assert.equal(medical[0].id, 'elite-care');

  const realEstate = filterProjects(projectsData, 'realestate');
  assert.equal(realEstate.length, 1);
  assert.equal(realEstate[0].id, 'arkan');

  const ai = filterProjects(projectsData, 'ai');
  assert.equal(ai.length, 1);
  assert.equal(ai[0].id, 'numow');
});

test('getProjectTypeLabel resolves bilingual labels accurately', () => {
  assert.equal(getProjectTypeLabel('medical', 'ar'), 'منصة طبية ونظام حجز');
  assert.equal(getProjectTypeLabel('medical', 'en'), 'Medical Platform & Booking');
  assert.equal(getProjectTypeLabel('', 'ar'), '');
});

test('buildWhatsAppUrl normalizes phone and encodes Arabic message safely', () => {
  const url = buildWhatsAppUrl('+20 100 152 5754', 'مرحباً مهندس أحمد');
  assert.equal(
    url,
    `https://wa.me/201001525754?text=${encodeURIComponent('مرحباً مهندس أحمد')}`
  );
});

test('buildWhatsAppUrl omits query parameter when message is empty', () => {
  assert.equal(buildWhatsAppUrl(OWNER_INFO.phoneDigits, '   '), 'https://wa.me/201001525754');
});

test('formatInquiryMessage builds structured Arabic and English WhatsApp text', () => {
  const arMessage = formatInquiryMessage(
    {
      name: 'محمد علي',
      phone: '+966501234567',
      projectType: 'realestate',
      details: 'أحتاج موقع لعرض المشاريع السكنية في الرياض.',
    },
    'ar'
  );
  assert.match(arMessage, /الاسم: محمد علي/);
  assert.match(arMessage, /نوع المشروع المطلوب: موقع عقارات ومقاولات/);

  const enMessage = formatInquiryMessage(
    {
      name: 'Omar Hassan',
      phone: '01012345678',
      projectType: 'ai',
      details: 'Need an agency landing page with an AI chatbot.',
    },
    'en'
  );
  assert.match(enMessage, /Name: Omar Hassan/);
  assert.match(enMessage, /Project Type: AI Chatbot Integration/);
});

test('validateInquiryForm rejects empty or invalid inputs in AR and EN', () => {
  const arRes = validateInquiryForm(
    { name: 'أ', phone: '123', projectType: '', details: 'قصير' },
    'ar'
  );
  assert.equal(arRes.isValid, false);
  assert.ok(arRes.errors.name);
  assert.ok(arRes.errors.phone);
  assert.ok(arRes.errors.projectType);
  assert.ok(arRes.errors.details);

  const enRes = validateInquiryForm(
    { name: 'A', phone: '12', projectType: '', details: 'short' },
    'en'
  );
  assert.equal(enRes.isValid, false);
  assert.match(enRes.errors.projectType ?? '', /project type/i);
});

test('validateInquiryForm accepts valid Egyptian and Gulf numbers', () => {
  const eg = validateInquiryForm({
    name: 'سارة حسن',
    phone: '01012345678',
    projectType: 'medical',
    details: 'موقع لعيادة أسنان مع نظام حجز مواعيد وربط واتساب.',
  });
  assert.equal(eg.isValid, true);
  assert.deepEqual(eg.errors, {});
});
