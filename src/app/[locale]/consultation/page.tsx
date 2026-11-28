'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { Calendar, Clock, User, Mail, Phone, MessageSquare, CheckCircle } from 'lucide-react';

export default function ConsultationPage() {
  const t = useTranslations('consultation');
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    language: 'en',

    // Consultation Details
    consultationType: '',
    preferredDate: '',
    preferredTime: '',
    alternateDate: '',
    alternateTime: '',

    // Case Information
    caseType: '',
    urgency: 'normal',
    description: '',

    // Additional
    hearAboutUs: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Import API client dynamically
      const { consultationApi } = await import('@/lib/api');

      // Submit to backend API
      const response = await consultationApi.create(formData);

      if (response.success) {
        setStep(4); // Go to confirmation
      } else {
        console.error('Submission failed:', response.error);
        alert(t('alertFailed'));
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert(t('alertError'));
    }
  };

  const consultationTypes = [
    { value: 'in-person', label: t('type1Label'), description: t('type1Desc') },
    { value: 'phone', label: t('type2Label'), description: t('type2Desc') },
    { value: 'video', label: t('type3Label'), description: t('type3Desc') },
  ];

  const caseTypes = [
    { value: 'family', label: t('case1') },
    { value: 'employment', label: t('case2') },
    { value: 'citizenship', label: t('case3') },
    { value: 'asylum', label: t('case4') },
    { value: 'deportation', label: t('case5') },
    { value: 'other', label: t('case6') },
  ];

  const stepLabels = [t('step1Label'), t('step2Label'), t('step3Label')];

  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-16 overflow-hidden">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <h1 className="text-display font-serif font-bold text-neutral-900 mb-4">
                {t('heroTitle')}
              </h1>
              <p className="text-body text-neutral-700">
                {t('heroText')}
              </p>
            </div>
            <div className="relative hidden lg:block">
              <Image
                src="/images/attorney-listening-couple.png"
                alt={t('heroImageAlt')}
                width={500}
                height={350}
                className="rounded-2xl shadow-xl object-cover"
              />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-accent/10 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Indicator */}
      {step < 4 && (
        <section className="bg-white border-b border-neutral-200 py-6">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-between">
                {[1, 2, 3].map((stepNum) => (
                  <div key={stepNum} className="flex items-center flex-1">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        step >= stepNum
                          ? 'bg-primary text-white'
                          : 'bg-neutral-200 text-neutral-600'
                      }`}>
                        {step > stepNum ? <CheckCircle className="w-6 h-6" /> : stepNum}
                      </div>
                      <span className={`ml-3 font-medium hidden sm:inline ${
                        step >= stepNum ? 'text-neutral-900' : 'text-neutral-500'
                      }`}>
                        {stepLabels[stepNum - 1]}
                      </span>
                    </div>
                    {stepNum < 3 && (
                      <div className={`flex-1 h-1 mx-4 ${
                        step > stepNum ? 'bg-primary' : 'bg-neutral-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Form Content */}
      <section className="py-12">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {step < 4 ? (
              <div className="bg-white rounded-pathway shadow-card p-8">
                <form onSubmit={handleSubmit}>
                  {/* Step 1: Personal Information */}
                  {step === 1 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-h2 font-bold text-neutral-900 mb-2">
                          {t('step1Title')}
                        </h2>
                        <p className="text-neutral-600">
                          {t('step1Text')}
                        </p>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="firstName" className="block text-sm font-semibold text-neutral-900 mb-2">
                            {t('fieldFirstName')}
                          </label>
                          <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            required
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                          />
                        </div>

                        <div>
                          <label htmlFor="lastName" className="block text-sm font-semibold text-neutral-900 mb-2">
                            {t('fieldLastName')}
                          </label>
                          <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            required
                            value={formData.lastName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-neutral-900 mb-2">
                          {t('fieldEmail')}
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-neutral-900 mb-2">
                          {t('fieldPhone')}
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="language" className="block text-sm font-semibold text-neutral-900 mb-2">
                          {t('fieldLanguage')}
                        </label>
                        <select
                          id="language"
                          name="language"
                          required
                          value={formData.language}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        >
                          <option value="en">English</option>
                          <option value="es">Español</option>
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="w-full btn-primary"
                      >
                        {t('continue')}
                      </button>
                    </div>
                  )}

                  {/* Step 2: Consultation Details */}
                  {step === 2 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-h2 font-bold text-neutral-900 mb-2">
                          {t('step2Title')}
                        </h2>
                        <p className="text-neutral-600">
                          {t('step2Text')}
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-neutral-900 mb-3">
                          {t('fieldConsultType')}
                        </label>
                        <div className="space-y-3">
                          {consultationTypes.map((type) => (
                            <label
                              key={type.value}
                              className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                                formData.consultationType === type.value
                                  ? 'border-primary bg-primary-50'
                                  : 'border-neutral-200 hover:border-neutral-300'
                              }`}
                            >
                              <input
                                type="radio"
                                name="consultationType"
                                value={type.value}
                                checked={formData.consultationType === type.value}
                                onChange={handleChange}
                                className="mt-1"
                              />
                              <div>
                                <div className="font-semibold text-neutral-900">{type.label}</div>
                                <div className="text-sm text-neutral-600">{type.description}</div>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="preferredDate" className="block text-sm font-semibold text-neutral-900 mb-2">
                            {t('fieldPrefDate')}
                          </label>
                          <input
                            type="date"
                            id="preferredDate"
                            name="preferredDate"
                            required
                            value={formData.preferredDate}
                            onChange={handleChange}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                          />
                        </div>

                        <div>
                          <label htmlFor="preferredTime" className="block text-sm font-semibold text-neutral-900 mb-2">
                            {t('fieldPrefTime')}
                          </label>
                          <select
                            id="preferredTime"
                            name="preferredTime"
                            required
                            value={formData.preferredTime}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                          >
                            <option value="">{t('selectTime')}</option>
                            <option value="09:00">9:00 AM</option>
                            <option value="10:00">10:00 AM</option>
                            <option value="11:00">11:00 AM</option>
                            <option value="13:00">1:00 PM</option>
                            <option value="14:00">2:00 PM</option>
                            <option value="15:00">3:00 PM</option>
                            <option value="16:00">4:00 PM</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="alternateDate" className="block text-sm font-semibold text-neutral-900 mb-2">
                            {t('fieldAltDate')}
                          </label>
                          <input
                            type="date"
                            id="alternateDate"
                            name="alternateDate"
                            value={formData.alternateDate}
                            onChange={handleChange}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                          />
                        </div>

                        <div>
                          <label htmlFor="alternateTime" className="block text-sm font-semibold text-neutral-900 mb-2">
                            {t('fieldAltTime')}
                          </label>
                          <select
                            id="alternateTime"
                            name="alternateTime"
                            value={formData.alternateTime}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                          >
                            <option value="">{t('selectTime')}</option>
                            <option value="09:00">9:00 AM</option>
                            <option value="10:00">10:00 AM</option>
                            <option value="11:00">11:00 AM</option>
                            <option value="13:00">1:00 PM</option>
                            <option value="14:00">2:00 PM</option>
                            <option value="15:00">3:00 PM</option>
                            <option value="16:00">4:00 PM</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 btn-outline"
                        >
                          {t('back')}
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="flex-1 btn-primary"
                        >
                          {t('continue')}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Case Information */}
                  {step === 3 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-h2 font-bold text-neutral-900 mb-2">
                          {t('step3Title')}
                        </h2>
                        <p className="text-neutral-600">
                          {t('step3Text')}
                        </p>
                      </div>

                      <div>
                        <label htmlFor="caseType" className="block text-sm font-semibold text-neutral-900 mb-2">
                          {t('fieldCaseType')}
                        </label>
                        <select
                          id="caseType"
                          name="caseType"
                          required
                          value={formData.caseType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        >
                          <option value="">{t('selectCaseType')}</option>
                          {caseTypes.map((type) => (
                            <option key={type.value} value={type.value}>{type.label}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="urgency" className="block text-sm font-semibold text-neutral-900 mb-2">
                          {t('fieldUrgency')}
                        </label>
                        <select
                          id="urgency"
                          name="urgency"
                          required
                          value={formData.urgency}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        >
                          <option value="normal">{t('urgencyNormal')}</option>
                          <option value="soon">{t('urgencySoon')}</option>
                          <option value="urgent">{t('urgencyUrgent')}</option>
                          <option value="emergency">{t('urgencyEmergency')}</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="description" className="block text-sm font-semibold text-neutral-900 mb-2">
                          {t('fieldDescription')}
                        </label>
                        <textarea
                          id="description"
                          name="description"
                          required
                          value={formData.description}
                          onChange={handleChange}
                          rows={6}
                          className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                          placeholder={t('fieldDescriptionPh')}
                        />
                      </div>

                      <div>
                        <label htmlFor="hearAboutUs" className="block text-sm font-semibold text-neutral-900 mb-2">
                          {t('fieldHear')}
                        </label>
                        <select
                          id="hearAboutUs"
                          name="hearAboutUs"
                          value={formData.hearAboutUs}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        >
                          <option value="">{t('selectOption')}</option>
                          <option value="google">{t('hearGoogle')}</option>
                          <option value="referral">{t('hearReferral')}</option>
                          <option value="social">{t('hearSocial')}</option>
                          <option value="community">{t('hearCommunity')}</option>
                          <option value="other">{t('hearOther')}</option>
                        </select>
                      </div>

                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="flex-1 btn-outline"
                        >
                          {t('back')}
                        </button>
                        <button
                          type="submit"
                          className="flex-1 btn-primary"
                        >
                          {t('submit')}
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            ) : (
              /* Confirmation */
              <div className="bg-white rounded-pathway shadow-card p-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-h1 font-bold text-neutral-900 mb-4">
                  {t('confirmTitle')}
                </h2>
                <p className="text-neutral-700 mb-8 max-w-2xl mx-auto">
                  {t('confirmText')}
                </p>
                <div className="bg-primary-50 rounded-lg p-6 mb-8">
                  <h3 className="font-semibold text-neutral-900 mb-3">{t('nextTitle')}</h3>
                  <ul className="text-left space-y-2 text-neutral-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{t('next1')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{t('next2')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{t('next3')}</span>
                    </li>
                  </ul>
                </div>
                <button
                  onClick={() => router.push('/')}
                  className="btn-primary"
                >
                  {t('returnHome')}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
