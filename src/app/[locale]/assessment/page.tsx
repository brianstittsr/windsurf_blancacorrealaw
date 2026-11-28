'use client';

import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { ArrowRight, ArrowLeft, CheckCircle, Heart, Briefcase, Flag, Shield, FileText } from 'lucide-react';

type Answer = string | string[];

interface AssessmentData {
  immigrationGoal?: string;
  currentStatus?: string;
  familyInUS?: string;
  familyRelationship?: string;
  hasJobOffer?: string;
  jobType?: string;
  education?: string;
  yearsAsResident?: string;
  marriedToCitizen?: string;
  needProtection?: string;
  protectionReason?: string;
}

export default function AssessmentPage() {
  const t = useTranslations('assessment');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AssessmentData>({});
  const [results, setResults] = useState<any>(null);

  const handleAnswer = (question: string, answer: Answer) => {
    setAnswers(prev => ({ ...prev, [question]: answer }));
  };

  const nextStep = () => {
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const calculateResults = async () => {
    const recommendations = [];

    // Family-based immigration
    if (answers.immigrationGoal === 'family' || answers.familyInUS === 'yes') {
      if (answers.familyRelationship === 'spouse-citizen' ||
          answers.familyRelationship === 'parent-citizen' ||
          answers.familyRelationship === 'child-citizen') {
        recommendations.push({
          pathway: t('recFamImmTitle'),
          icon: Heart,
          priority: 'high',
          description: t('recFamImmDesc'),
          nextSteps: [t('recFamImmN1'), t('recFamImmN2'), t('recFamImmN3')],
          link: '/pathways/family',
        });
      } else if (answers.familyInUS === 'yes') {
        recommendations.push({
          pathway: t('recFamPrefTitle'),
          icon: Heart,
          priority: 'medium',
          description: t('recFamPrefDesc'),
          nextSteps: [t('recFamPrefN1'), t('recFamPrefN2'), t('recFamPrefN3')],
          link: '/pathways/family',
        });
      }
    }

    // Employment-based immigration
    if (answers.immigrationGoal === 'work' || answers.hasJobOffer === 'yes') {
      if (answers.jobType === 'specialized' || answers.education === 'masters-phd') {
        recommendations.push({
          pathway: t('recEmpTitle'),
          icon: Briefcase,
          priority: 'high',
          description: t('recEmpDesc'),
          nextSteps: [t('recEmpN1'), t('recEmpN2'), t('recEmpN3')],
          link: '/pathways/employment',
        });
      } else if (answers.hasJobOffer === 'yes') {
        recommendations.push({
          pathway: t('recWorkTitle'),
          icon: Briefcase,
          priority: 'medium',
          description: t('recWorkDesc'),
          nextSteps: [t('recWorkN1'), t('recWorkN2'), t('recWorkN3')],
          link: '/pathways/employment',
        });
      }
    }

    // Citizenship
    if (answers.immigrationGoal === 'citizenship' || answers.currentStatus === 'permanent-resident') {
      if (answers.yearsAsResident === '5+' ||
          (answers.yearsAsResident === '3-5' && answers.marriedToCitizen === 'yes')) {
        recommendations.push({
          pathway: t('recCitTitle'),
          icon: Flag,
          priority: 'high',
          description: t('recCitDesc'),
          nextSteps: [t('recCitN1'), t('recCitN2'), t('recCitN3')],
          link: '/pathways/citizenship',
        });
      } else if (answers.currentStatus === 'permanent-resident') {
        recommendations.push({
          pathway: t('recCitFutTitle'),
          icon: Flag,
          priority: 'low',
          description: t('recCitFutDesc'),
          nextSteps: [t('recCitFutN1'), t('recCitFutN2'), t('recCitFutN3')],
          link: '/pathways/citizenship',
        });
      }
    }

    // Asylum/humanitarian
    if (answers.needProtection === 'yes' || answers.immigrationGoal === 'protection') {
      recommendations.push({
        pathway: t('recAsyTitle'),
        icon: Shield,
        priority: 'urgent',
        description: t('recAsyDesc'),
        nextSteps: [t('recAsyN1'), t('recAsyN2'), t('recAsyN3')],
        link: '/services',
      });
    }

    // Default recommendation if no specific pathway identified
    if (recommendations.length === 0) {
      recommendations.push({
        pathway: t('recDefaultTitle'),
        icon: FileText,
        priority: 'medium',
        description: t('recDefaultDesc'),
        nextSteps: [t('recDefaultN1'), t('recDefaultN2'), t('recDefaultN3')],
        link: '/consultation',
      });
    }

    // Save results to backend (optional - don't block on failure)
    try {
      const { assessmentApi } = await import('@/lib/api');
      await assessmentApi.create({
        answers,
        recommendations,
      });
    } catch (error) {
      console.error('Failed to save assessment results:', error);
      // Continue anyway - don't block user from seeing results
    }

    setResults(recommendations);
    setStep(questions.length);
  };

  const questions = [
    {
      id: 'immigrationGoal',
      question: t('q1'),
      type: 'single',
      options: [
        { value: 'family', label: t('q1O1') },
        { value: 'work', label: t('q1O2') },
        { value: 'citizenship', label: t('q1O3') },
        { value: 'protection', label: t('q1O4') },
        { value: 'other', label: t('q1O5') },
      ],
    },
    {
      id: 'currentStatus',
      question: t('q2'),
      type: 'single',
      options: [
        { value: 'outside-us', label: t('q2O1') },
        { value: 'visitor', label: t('q2O2') },
        { value: 'student', label: t('q2O3') },
        { value: 'work-visa', label: t('q2O4') },
        { value: 'permanent-resident', label: t('q2O5') },
        { value: 'undocumented', label: t('q2O6') },
        { value: 'other', label: t('q2O7') },
      ],
    },
    {
      id: 'familyInUS',
      question: t('q3'),
      type: 'single',
      options: [
        { value: 'yes', label: t('yes') },
        { value: 'no', label: t('no') },
      ],
      showIf: (answers: AssessmentData) =>
        answers.immigrationGoal === 'family' || answers.immigrationGoal === 'other',
    },
    {
      id: 'familyRelationship',
      question: t('q4'),
      type: 'single',
      options: [
        { value: 'spouse-citizen', label: t('q4O1') },
        { value: 'spouse-resident', label: t('q4O2') },
        { value: 'parent-citizen', label: t('q4O3') },
        { value: 'child-citizen', label: t('q4O4') },
        { value: 'adult-child', label: t('q4O5') },
        { value: 'sibling', label: t('q4O6') },
        { value: 'other', label: t('q4O7') },
      ],
      showIf: (answers: AssessmentData) => answers.familyInUS === 'yes',
    },
    {
      id: 'hasJobOffer',
      question: t('q5'),
      type: 'single',
      options: [
        { value: 'yes', label: t('q5O1') },
        { value: 'current', label: t('q5O2') },
        { value: 'no', label: t('no') },
      ],
      showIf: (answers: AssessmentData) =>
        answers.immigrationGoal === 'work' || answers.immigrationGoal === 'other',
    },
    {
      id: 'jobType',
      question: t('q6'),
      type: 'single',
      options: [
        { value: 'specialized', label: t('q6O1') },
        { value: 'executive', label: t('q6O2') },
        { value: 'skilled', label: t('q6O3') },
        { value: 'other', label: t('other') },
      ],
      showIf: (answers: AssessmentData) =>
        answers.hasJobOffer === 'yes' || answers.hasJobOffer === 'current',
    },
    {
      id: 'education',
      question: t('q7'),
      type: 'single',
      options: [
        { value: 'high-school', label: t('q7O1') },
        { value: 'bachelors', label: t('q7O2') },
        { value: 'masters-phd', label: t('q7O3') },
        { value: 'other', label: t('other') },
      ],
      showIf: (answers: AssessmentData) =>
        answers.immigrationGoal === 'work' || answers.hasJobOffer === 'yes',
    },
    {
      id: 'yearsAsResident',
      question: t('q8'),
      type: 'single',
      options: [
        { value: 'less-3', label: t('q8O1') },
        { value: '3-5', label: t('q8O2') },
        { value: '5+', label: t('q8O3') },
      ],
      showIf: (answers: AssessmentData) =>
        answers.currentStatus === 'permanent-resident' || answers.immigrationGoal === 'citizenship',
    },
    {
      id: 'marriedToCitizen',
      question: t('q9'),
      type: 'single',
      options: [
        { value: 'yes', label: t('q9O1') },
        { value: 'yes-recent', label: t('q9O2') },
        { value: 'no', label: t('no') },
      ],
      showIf: (answers: AssessmentData) =>
        answers.currentStatus === 'permanent-resident' && answers.yearsAsResident === '3-5',
    },
    {
      id: 'needProtection',
      question: t('q10'),
      type: 'single',
      options: [
        { value: 'yes', label: t('yes') },
        { value: 'no', label: t('no') },
      ],
      showIf: (answers: AssessmentData) =>
        answers.immigrationGoal === 'protection' || answers.currentStatus === 'undocumented',
    },
  ];

  const visibleQuestions = questions.filter(q =>
    !q.showIf || q.showIf(answers)
  );

  const currentQuestion = visibleQuestions[step];
  const progress = ((step + 1) / (visibleQuestions.length + 1)) * 100;

  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-display font-bold text-neutral-900 mb-4">
              {t('heroTitle')}
            </h1>
            <p className="text-body text-neutral-700">
              {t('heroText')}
            </p>
          </div>
        </div>
      </section>

      {/* Progress Bar */}
      {!results && (
        <section className="bg-white border-b border-neutral-200 py-4">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-neutral-700">
                  {t('questionOf', { current: step + 1, total: visibleQuestions.length })}
                </span>
                <span className="text-sm font-medium text-neutral-700">
                  {t('percentComplete', { percent: Math.round(progress) })}
                </span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Question or Results */}
      <section className="py-12">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {!results ? (
              <div className="bg-white rounded-pathway shadow-card p-8">
                {currentQuestion && (
                  <>
                    <h2 className="text-h2 font-bold text-neutral-900 mb-8">
                      {currentQuestion.question}
                    </h2>

                    <div className="space-y-3 mb-8">
                      {currentQuestion.options.map((option) => (
                        <label
                          key={option.value}
                          className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                            answers[currentQuestion.id as keyof AssessmentData] === option.value
                              ? 'border-primary bg-primary-50'
                              : 'border-neutral-200 hover:border-neutral-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={currentQuestion.id}
                            value={option.value}
                            checked={answers[currentQuestion.id as keyof AssessmentData] === option.value}
                            onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
                            className="w-5 h-5 text-primary"
                          />
                          <span className="text-neutral-900 font-medium">
                            {option.label}
                          </span>
                        </label>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      {step > 0 && (
                        <button
                          onClick={prevStep}
                          className="flex-1 btn-outline inline-flex items-center justify-center gap-2"
                        >
                          <ArrowLeft className="w-5 h-5" />
                          {t('previous')}
                        </button>
                      )}

                      {step < visibleQuestions.length - 1 ? (
                        <button
                          onClick={nextStep}
                          disabled={!answers[currentQuestion.id as keyof AssessmentData]}
                          className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                        >
                          {t('next')}
                          <ArrowRight className="w-5 h-5" />
                        </button>
                      ) : (
                        <button
                          onClick={calculateResults}
                          disabled={!answers[currentQuestion.id as keyof AssessmentData]}
                          className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                        >
                          {t('seeResults')}
                          <CheckCircle className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            ) : (
              /* Results */
              <div className="space-y-8">
                <div className="bg-white rounded-pathway shadow-card p-8 text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="text-h1 font-bold text-neutral-900 mb-4">
                    {t('resultsTitle')}
                  </h2>
                  <p className="text-neutral-700 max-w-2xl mx-auto">
                    {t('resultsText')}
                  </p>
                </div>

                {results.map((result: any, index: number) => {
                  const Icon = result.icon;
                  const priorityColors = {
                    urgent: 'border-red-500 bg-red-50',
                    high: 'border-primary bg-primary-50',
                    medium: 'border-secondary bg-secondary-50',
                    low: 'border-neutral-300 bg-neutral-50',
                  };

                  return (
                    <div
                      key={index}
                      className={`bg-white rounded-pathway shadow-card p-8 border-l-4 ${priorityColors[result.priority as keyof typeof priorityColors]}`}
                    >
                      <div className="flex items-start gap-4 mb-6">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-soft">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-h3 font-bold text-neutral-900 mb-2">
                            {result.pathway}
                          </h3>
                          <p className="text-neutral-700">
                            {result.description}
                          </p>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-semibold text-neutral-900 mb-3">
                          {t('nextStepsLabel')}
                        </h4>
                        <ul className="space-y-2">
                          {result.nextSteps.map((step: string, i: number) => (
                            <li key={i} className="flex items-start gap-2 text-neutral-700">
                              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        href={result.link}
                        className="btn-primary inline-flex items-center gap-2"
                      >
                        {t('learnMore')}
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </div>
                  );
                })}

                <div className="bg-primary-50 rounded-lg p-8 text-center">
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">
                    {t('ctaTitle')}
                  </h3>
                  <p className="text-neutral-700 mb-6">
                    {t('ctaText')}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/consultation" className="btn-primary inline-flex items-center justify-center gap-2">
                      {t('ctaButton')}
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                    <button
                      onClick={() => {
                        setStep(0);
                        setAnswers({});
                        setResults(null);
                      }}
                      className="btn-outline inline-flex items-center justify-center gap-2"
                    >
                      {t('startOver')}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-neutral-100">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm text-neutral-600">
              <strong>{t('disclaimerLabel')}</strong> {t('disclaimerText')}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
