import { motion } from 'framer-motion';
import { Check, Star, Wifi, Zap, Globe, Shield, Download, Upload } from 'lucide-react';
import { useState } from 'react';

interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  speed: string;
  uploadSpeed: string;
  features: string[];
  isPopular: boolean;
  badge?: string;
  image: string;
  gradient: string;
  icon: any;
}

const internetPlans: Plan[] = [
  {
    id: 'basic',
    name: '기가인터넷 100M',
    description: '가정용 기본 인터넷',
    price: 29000,
    originalPrice: 35000,
    speed: '100Mbps',
    uploadSpeed: '100Mbps',
    features: [
      '다운로드 100Mbps',
      '업로드 100Mbps',
      '무료 설치',
      'WiFi 공유기 제공'
    ],
    isPopular: false,
    image: '',
    gradient: 'from-blue-400 to-blue-600',
    icon: Wifi
  },
  {
    id: 'premium',
    name: '기가인터넷 500M',
    description: '가정용 프리미엄 인터넷',
    price: 39000,
    originalPrice: 45000,
    speed: '500Mbps',
    uploadSpeed: '500Mbps',
    features: [
      '다운로드 500Mbps',
      '업로드 500Mbps',
      '무료 설치',
      'WiFi 공유기 제공',
      '보안 서비스'
    ],
    isPopular: true,
    badge: '인기',
    image: '',
    gradient: 'from-purple-500 to-indigo-600',
    icon: Zap
  },
  {
    id: 'ultra',
    name: '기가인터넷 1G',
    description: '가정용 최고급 인터넷',
    price: 49000,
    originalPrice: 55000,
    speed: '1Gbps',
    uploadSpeed: '1Gbps',
    features: [
      '다운로드 1Gbps',
      '업로드 1Gbps',
      '무료 설치',
      'WiFi 공유기 제공',
      '보안 서비스',
      '우선 고객지원'
    ],
    isPopular: false,
    badge: '최고급',
    image: '',
    gradient: 'from-emerald-500 to-teal-600',
    icon: Globe
  }
];

interface InternetPlansProps {
  onSelectPlan: (planId: string, planName: string) => void;
}

export default function InternetPlans({ onSelectPlan }: InternetPlansProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSelectPlan = (planId: string, planName: string) => {
    setSelectedPlan(planId);
    onSelectPlan(planId, planName);
  };

  return (
    <section id="internet-plans" className="section-padding bg-white">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Wifi className="w-8 h-8 text-primary-500" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              인터넷 요금제
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            다양한 속도 옵션으로 가정의 인터넷 사용 패턴에 맞는 최적의 요금제를 선택하세요.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {internetPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative card p-8 overflow-hidden flex flex-col h-full ${plan.isPopular ? 'ring-2 ring-primary-500 scale-105' : ''} ${selectedPlan === plan.id ? 'ring-2 ring-secondary-500' : ''}`}
            >
              {/* Plan Visual */}
              <div className={`relative h-48 mb-6 rounded-lg bg-gradient-to-br ${plan.gradient} flex items-center justify-center`}>
                <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/30 to-transparent rounded-lg"></div>
                <plan.icon className="w-20 h-20 text-white drop-shadow-lg" />
                <div className="absolute top-4 right-4">
                  <div className="px-3 py-1 bg-white/20 rounded-full backdrop-blur-sm">
                    <span className="text-white text-sm font-medium">{plan.speed}</span>
                  </div>
                </div>
              </div>
              
              {/* Popular Badge */}
              {plan.badge && (
                <div className={`absolute top-4 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full text-sm font-bold text-white z-20 ${
                  plan.isPopular ? 'bg-gradient-to-r from-primary-500 to-primary-600' : 'bg-gradient-to-r from-secondary-500 to-secondary-600'
                }`}>
                  {plan.isPopular && <Star className="w-4 h-4 inline mr-1" />}
                  {plan.badge}
                </div>
              )}

              {/* Plan Header */}
              <div className="relative z-10 text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                
                {/* Speed Display */}
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="text-center">
                    <Download className="w-6 h-6 text-primary-500 mx-auto mb-1" />
                    <div className="text-2xl font-bold text-primary-600">{plan.speed}</div>
                    <div className="text-xs text-gray-500">다운로드</div>
                  </div>
                  <div className="text-center">
                    <Upload className="w-6 h-6 text-secondary-500 mx-auto mb-1" />
                    <div className="text-2xl font-bold text-secondary-600">{plan.uploadSpeed}</div>
                    <div className="text-xs text-gray-500">업로드</div>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  {plan.originalPrice && (
                    <div className="text-lg text-gray-400 line-through mb-1">
                      월 {plan.originalPrice.toLocaleString()}원
                    </div>
                  )}
                  <div className="text-4xl font-bold text-gray-900">
                    월 {plan.price.toLocaleString()}
                    <span className="text-lg font-normal text-gray-600">원</span>
                  </div>
                  {plan.originalPrice && (
                    <div className="text-sm text-secondary-600 font-medium mt-1">
                      {Math.round(((plan.originalPrice - plan.price) / plan.originalPrice) * 100)}% 할인
                    </div>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="relative z-10 mb-8 flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div className="mt-auto">
                <button
                  onClick={() => handleSelectPlan(plan.id, plan.name)}
                  className={`relative z-10 w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                    plan.isPopular
                      ? 'btn-primary'
                      : selectedPlan === plan.id
                      ? 'btn-secondary'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                >
                  {selectedPlan === plan.id ? '선택됨' : '선택하기'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-primary-500" />
              <h3 className="text-2xl font-bold text-gray-900">모든 요금제 공통 혜택</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-700">
              <div>✓ 무료 설치 및 설정</div>
              <div>✓ 24개월 약정 시 할인</div>
              <div>✓ 첫 달 무료 체험</div>
              <div>✓ 언제든 요금제 변경 가능</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}