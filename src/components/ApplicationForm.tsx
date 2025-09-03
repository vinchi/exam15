import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { User, Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';

const applicationSchema = z.object({
  name: z.string().min(2, '이름은 2글자 이상 입력해주세요'),
  phone: z.string().regex(/^010-\d{4}-\d{4}$/, '올바른 휴대폰 번호를 입력해주세요 (010-0000-0000)'),
  email: z.string().email('올바른 이메일 주소를 입력해주세요'),
  address: z.string().min(10, '상세한 주소를 입력해주세요'),
  internetPlan: z.string().optional(),
  mobilePlan: z.string().optional(),
  preferredContactTime: z.string().optional(),
  message: z.string().optional(),
}).refine((data) => data.internetPlan || data.mobilePlan, {
  message: '인터넷 또는 모바일 요금제 중 하나는 선택해주세요',
  path: ['internetPlan']
});

type ApplicationFormData = z.infer<typeof applicationSchema>;

interface ApplicationFormProps {
  selectedInternetPlan?: string;
  selectedMobilePlan?: string;
}

const timeSlots = [
  '오전 9-12시',
  '오후 1-6시',
  '오후 6-9시',
  '주말 오전',
  '주말 오후',
  '언제든지'
];

export default function ApplicationForm({ selectedInternetPlan, selectedMobilePlan }: ApplicationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      internetPlan: selectedInternetPlan || '',
      mobilePlan: selectedMobilePlan || '',
      preferredContactTime: '언제든지'
    }
  });

  const watchedFields = watch();

  const onSubmit = async (data: ApplicationFormData) => {
    setIsSubmitting(true);
    
    // 실제 API 호출 시뮬레이션
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Application submitted:', data);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getStepProgress = () => {
    return (currentStep / totalSteps) * 100;
  };

  if (isSubmitted) {
    return (
      <section id="application-form" className="section-padding bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center bg-white rounded-2xl shadow-xl p-12"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">신청이 완료되었습니다!</h2>
            <p className="text-lg text-gray-600 mb-8">
              고객님의 가입 신청을 정상적으로 접수했습니다.<br />
              담당자가 빠른 시일 내에 연락드리겠습니다.
            </p>
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">신청 내용</h3>
              <div className="space-y-2 text-sm text-gray-600">
                {watchedFields.internetPlan && (
                  <div>인터넷: {watchedFields.internetPlan}</div>
                )}
                {watchedFields.mobilePlan && (
                  <div>모바일: {watchedFields.mobilePlan}</div>
                )}
                <div>연락처: {watchedFields.phone}</div>
                <div>희망 연락 시간: {watchedFields.preferredContactTime}</div>
              </div>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              새로운 신청하기
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="application-form" className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50 relative overflow-hidden">
      {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.1),transparent_50%)] bg-[radial-gradient(circle_at_75%_75%,rgba(255,255,255,0.1),transparent_50%)]"></div>
          </div>
        </div>
      
      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            가입 신청하기
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            간단한 정보만 입력하시면 전문 상담원이 맞춤형 서비스를 안내해드립니다.
          </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-600">진행률</span>
            <span className="text-sm font-medium text-primary-600">{currentStep}/{totalSteps}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${getStepProgress()}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <User className="w-6 h-6 text-primary-500" />
                  개인정보 입력
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      이름 *
                    </label>
                    <input
                      {...register('name')}
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      placeholder="홍길동"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      휴대폰 번호 *
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      placeholder="010-0000-0000"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    이메일 주소 *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    placeholder="hong@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    설치 주소 *
                  </label>
                  <textarea
                    {...register('address')}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                    placeholder="서울시 강남구 테헤란로 123, 456호"
                  />
                  {errors.address && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.address.message}
                    </p>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 2: Plan Selection */}
            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">요금제 선택</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      인터넷 요금제
                    </label>
                    <select
                      {...register('internetPlan')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    >
                      <option value="">선택하지 않음</option>
                      <option value="기가인터넷 100M">기가인터넷 100M (월 29,000원)</option>
                      <option value="기가인터넷 500M">기가인터넷 500M (월 39,000원)</option>
                      <option value="기가인터넷 1G">기가인터넷 1G (월 49,000원)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      모바일 요금제
                    </label>
                    <select
                      {...register('mobilePlan')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    >
                      <option value="">선택하지 않음</option>
                      <option value="데이터 5GB">데이터 5GB (월 25,000원)</option>
                      <option value="데이터 무제한">데이터 무제한 (월 45,000원)</option>
                      <option value="데이터 100GB">데이터 100GB (월 35,000원)</option>
                    </select>
                  </div>
                </div>

                {errors.internetPlan && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.internetPlan.message}
                  </p>
                )}
              </motion.div>
            )}

            {/* Step 3: Additional Information */}
            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">추가 정보</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    연락 희망 시간
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {timeSlots.map((slot) => (
                      <label key={slot} className="flex items-center">
                        <input
                          {...register('preferredContactTime')}
                          type="radio"
                          value={slot}
                          className="sr-only"
                        />
                        <div className={`w-full p-3 border-2 rounded-lg cursor-pointer transition-all text-center text-sm ${
                          watchedFields.preferredContactTime === slot
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          {slot}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    추가 요청사항
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                    placeholder="설치 관련 특별 요청사항이나 문의사항을 입력해주세요."
                  />
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  currentStep === 1
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                이전
              </button>

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary"
                >
                  다음
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      신청 중...
                    </>
                  ) : (
                    '신청 완료'
                  )}
                </button>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}