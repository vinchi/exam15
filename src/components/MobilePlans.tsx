import { motion } from 'framer-motion';
import { Check, Star, Smartphone, Database, Phone, MessageSquare, Zap, Signal } from 'lucide-react';
import { useState } from 'react';

interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  data: string;
  features: string[];
  isPopular: boolean;
  badge?: string;
  color: string;
  gradient: string;
  icon: any;
  image: string;
}

const mobilePlans: Plan[] = [
  {
    id: 'basic-mobile',
    name: '데이터 5GB',
    description: '기본 모바일 요금제',
    price: 25000,
    originalPrice: 30000,
    data: '5GB',
    features: [
      '데이터 5GB',
      '무제한 통화',
      '무제한 문자',
      '해외로밍 할인',
      '기본 고객지원'
    ],
    isPopular: false,
    color: 'blue',
    image: 'https://picsum.photos/400/300?random=4',
    gradient: 'from-green-400 to-emerald-600',
    icon: Smartphone
  },
  {
    id: 'premium-mobile',
    name: '데이터 무제한',
    description: '프리미엄 모바일 요금제',
    price: 45000,
    originalPrice: 55000,
    data: '무제한',
    features: [
      '데이터 무제한',
      '무제한 통화',
      '무제한 문자',
      '해외로밍 할인',
      '5G 지원',
      '넷플릭스 무료',
      '우선 고객지원'
    ],
    isPopular: true,
    badge: '인기',
    color: 'primary',
    image: 'https://picsum.photos/400/300?random=5',
    gradient: 'from-pink-500 to-rose-600',
    icon: Zap
  },
  {
    id: 'large-mobile',
    name: '데이터 100GB',
    description: '대용량 모바일 요금제',
    price: 35000,
    originalPrice: 42000,
    data: '100GB',
    features: [
      '데이터 100GB',
      '무제한 통화',
      '무제한 문자',
      '해외로밍 할인',
      '5G 지원',
      '우선 고객지원'
    ],
    isPopular: false,
    badge: '대용량',
    color: 'green',
    image: 'https://picsum.photos/400/300?random=6',
    gradient: 'from-orange-400 to-red-600',
    icon: Signal
  }
];

interface MobilePlansProps {
  onSelectPlan: (planId: string, planName: string) => void;
}

export default function MobilePlans({ onSelectPlan }: MobilePlansProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSelectPlan = (planId: string, planName: string) => {
    setSelectedPlan(planId);
    onSelectPlan(planId, planName);
  };

  const getColorClasses = (color: string, isSelected: boolean, isPopular: boolean) => {
    if (isSelected) {
      return 'ring-2 ring-secondary-500';
    }
    if (isPopular) {
      return 'ring-2 ring-primary-500 scale-105';
    }
    return '';
  };

  const getDataVisualization = (data: string) => {
    if (data === '무제한') {
      return (
        <div className="relative w-24 h-24 mx-auto mb-4">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full animate-pulse"></div>
          <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
            <span className="text-lg font-bold text-primary-600">∞</span>
          </div>
        </div>
      );
    }
    
    const percentage = data === '5GB' ? 25 : data === '100GB' ? 85 : 50;
    return (
      <div className="relative w-24 h-24 mx-auto mb-4">
        <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#0066CC"
            strokeWidth="8"
            fill="none"
            strokeDasharray={`${percentage * 2.51} 251`}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-primary-600">{data}</span>
        </div>
      </div>
    );
  };

  return (
    <section id="mobile-plans" className="section-padding bg-gray-50">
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
            <Smartphone className="w-8 h-8 text-primary-500" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              모바일 요금제
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            데이터 사용량에 따라 선택할 수 있는 다양한 모바일 요금제로 스마트한 통신생활을 시작하세요.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {mobilePlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative card p-8 overflow-hidden flex flex-col h-full ${getColorClasses(plan.color, selectedPlan === plan.id, plan.isPopular)}`}
            >
              {/* Plan Visual */}
              <div className={`relative h-48 mb-6 rounded-lg bg-gradient-to-br ${plan.gradient} flex items-center justify-center`}>
                <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/30 to-transparent rounded-lg"></div>
                <plan.icon className="w-20 h-20 text-white drop-shadow-lg" />
                <div className="absolute top-4 right-4">
                  <div className="px-3 py-1 bg-white/20 rounded-full backdrop-blur-sm">
                    <span className="text-white text-sm font-medium">{plan.data}</span>
                  </div>
                </div>
                {plan.isPopular && (
                  <div className="absolute top-4 left-4">
                    <div className="px-2 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full">
                      인기
                    </div>
                  </div>
                )}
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
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                {/* Data Visualization */}
                {getDataVisualization(plan.data)}

                {/* Service Icons */}
                <div className="flex items-center justify-center gap-6 mb-6">
                  <div className="text-center">
                    <Database className="w-6 h-6 text-primary-500 mx-auto mb-1" />
                    <div className="text-xs text-gray-500">데이터</div>
                  </div>
                  <div className="text-center">
                    <Phone className="w-6 h-6 text-green-500 mx-auto mb-1" />
                    <div className="text-xs text-gray-500">통화</div>
                  </div>
                  <div className="text-center">
                    <MessageSquare className="w-6 h-6 text-blue-500 mx-auto mb-1" />
                    <div className="text-xs text-gray-500">문자</div>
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

        {/* 5G Network Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="relative bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white text-center overflow-hidden">
            {/* Gradient overlay similar to other cards */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4">5G 네트워크 지원</h3>
              <p className="text-lg mb-6 opacity-90">
                전국 주요 지역에서 초고속 5G 네트워크를 경험하세요
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">10Gbps</div>
                  <div className="text-sm opacity-80">최대 다운로드 속도</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">1ms</div>
                  <div className="text-sm opacity-80">초저지연</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">95%</div>
                  <div className="text-sm opacity-80">전국 커버리지</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}