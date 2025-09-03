import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Youtube, Building, Users, Award, Target, TrendingUp, Shield } from 'lucide-react';

const companyStats = [
  {
    icon: Users,
    number: '100만+',
    label: '누적 고객 수',
    description: '전국 100만 고객의 신뢰'
  },
  {
    icon: Building,
    number: '15년',
    label: '서비스 경력',
    description: '2009년부터 축적된 노하우'
  },
  {
    icon: Award,
    number: '99.9%',
    label: '서비스 안정성',
    description: '업계 최고 수준의 품질'
  },
  {
    icon: Target,
    number: '24/7',
    label: '고객 지원',
    description: '언제나 함께하는 서비스'
  }
];

const socialLinks = [
  {
    icon: Facebook,
    name: 'Facebook',
    url: 'https://www.facebook.com',
    color: 'bg-blue-600 hover:bg-blue-700'
  },
  {
    icon: Twitter,
    name: 'Twitter',
    url: 'https://www.twitter.com',
    color: 'bg-sky-500 hover:bg-sky-600'
  },
  {
    icon: Instagram,
    name: 'Instagram',
    url: 'https://www.instagram.com',
    color: 'bg-pink-600 hover:bg-pink-700'
  },
  {
    icon: Youtube,
    name: 'Youtube',
    url: 'https://www.youtube.com',
    color: 'bg-red-600 hover:bg-red-700'
  }
];

const contactInfo = [
  {
    icon: Phone,
    title: '대표 전화',
    content: '1588-0000',
    description: '24시간 고객센터'
  },
  {
    icon: Mail,
    title: '이메일',
    content: 'info@company.com',
    description: '일반 문의 및 제휴 문의'
  },
  {
    icon: MapPin,
    title: '본사 주소',
    content: '서울시 강남구 테헤란로 123',
    description: '지하철 2호선 강남역 3번 출구'
  },
  {
    icon: Clock,
    title: '운영 시간',
    content: '평일 09:00 - 18:00',
    description: '주말 및 공휴일 휴무'
  }
];

export default function CompanyInfo() {
  return (
    <section id="company-info" className="section-padding bg-white">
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
            <Building className="w-8 h-8 text-primary-500" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              회사 소개
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            15년간 고객과 함께 성장해온 믿을 수 있는 통신 서비스 전문 기업입니다.
          </p>
        </motion.div>

        {/* Company Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  <span className="text-primary-500">혁신</span>과 <span className="text-secondary-500">신뢰</span>로<br />
                  함께하는 디지털 라이프
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  2009년 설립 이래, 저희는 고객의 편의와 만족을 최우선으로 생각하며 
                  최고 품질의 인터넷과 모바일 서비스를 제공해왔습니다.
                </p>
                <p className="text-gray-600 leading-relaxed mb-8">
                  끊임없는 기술 혁신과 고객 중심의 서비스로 전국 100만 고객의 
                  신뢰를 받고 있으며, 앞으로도 더 나은 통신 환경을 만들어가겠습니다.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="bg-white px-4 py-2 rounded-full shadow-sm">
                    <span className="text-sm font-medium text-primary-600">고객 만족도 98%</span>
                  </div>
                  <div className="bg-white px-4 py-2 rounded-full shadow-sm">
                    <span className="text-sm font-medium text-secondary-600">업계 1위 서비스</span>
                  </div>
                  <div className="bg-white px-4 py-2 rounded-full shadow-sm">
                    <span className="text-sm font-medium text-green-600">친환경 경영</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                {/* Company Image */}
                <div className="rounded-2xl overflow-hidden relative bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center p-8 min-h-80">
                  {/* Decorative geometric shapes */}
                  <div className="absolute inset-0">
                    <div className="absolute top-4 left-4 w-16 h-16 bg-white/10 rounded-full"></div>
                    <div className="absolute top-12 right-8 w-8 h-8 bg-white/15 rotate-45"></div>
                    <div className="absolute bottom-8 left-8 w-12 h-12 bg-white/10 rounded-lg rotate-12"></div>
                    <div className="absolute bottom-4 right-4 w-20 h-20 bg-white/5 rounded-full"></div>
                    <div className="absolute top-1/2 left-2 w-6 h-6 bg-white/20 rounded-full"></div>
                    <div className="absolute top-1/3 right-2 w-10 h-10 bg-white/10 rotate-45"></div>
                  </div>
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>

                  <div className="text-center text-white z-10">
                    <Building className="w-16 h-16 mx-auto mb-4 drop-shadow-lg" />
                    <h3 className="text-xl font-semibold">본사 건물</h3>
                    <p className="text-blue-100">최첨단 통신 인프라</p>
                  </div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <div className="text-2xl font-bold mb-1">Company</div>
                    <div className="text-lg opacity-90">Since 2009</div>
                  </div>
                </div>
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <Award className="w-10 h-10 text-yellow-500" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <Users className="w-8 h-8 text-blue-500" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Company Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              숫자로 보는 <span className="text-primary-500">우리의 성장</span>
            </h3>
            <p className="text-lg text-gray-600">
              고객과 함께 성장해온 15년의 발자취입니다.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyStats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center group"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-lg font-semibold text-gray-700 mb-2">{stat.label}</div>
                  <div className="text-sm text-gray-500">{stat.description}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  <span className="text-primary-500">전문가</span> 팀과 함께하는<br />
                  <span className="text-secondary-500">최고의</span> 서비스
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">다양한 분야의 전문가들이 모여 고객에게 최상의 통신 서비스를 제공합니다. 기술 개발부터 고객 지원까지, 모든 과정에서 전문성을 발휘합니다.</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-primary-600 mb-1">50+</div>
                    <div className="text-sm text-gray-600">전문 엔지니어</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-secondary-600 mb-1">24/7</div>
                    <div className="text-sm text-gray-600">고객 지원팀</div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="relative h-80 bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-700 rounded-xl flex items-center justify-center">
                  {/* Decorative geometric shapes */}
                  <div className="absolute inset-0">
                    <div className="absolute top-2 left-2 w-12 h-12 bg-white/10 rounded-full"></div>
                    <div className="absolute top-6 right-4 w-6 h-6 bg-white/15 rotate-45"></div>
                    <div className="absolute bottom-4 left-4 w-8 h-8 bg-white/10 rounded-lg rotate-12"></div>
                    <div className="absolute bottom-2 right-2 w-14 h-14 bg-white/5 rounded-full"></div>
                    <div className="absolute top-1/2 left-1 w-4 h-4 bg-white/20 rounded-full"></div>
                    <div className="absolute top-1/4 right-1 w-7 h-7 bg-white/10 rotate-45"></div>
                  </div>
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/30 to-transparent rounded-xl"></div>
                  <div className="text-center text-white z-10">
                    <Users className="w-16 h-16 mx-auto mb-4 drop-shadow-lg" />
                    <h3 className="text-xl font-semibold">전문 팀</h3>
                    <p className="text-emerald-100">24시간 고객 지원</p>
                  </div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <div className="text-xl font-bold mb-1">Our Team</div>
                    <div className="text-sm opacity-90">함께 성장하는 동료들</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              <span className="text-primary-500">연락처</span> 정보
            </h3>
            <p className="text-lg text-gray-600">
              언제든지 편리한 방법으로 연락주세요.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((contact, index) => {
              const IconComponent = contact.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card p-6 text-center group hover:-translate-y-2"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 text-primary-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{contact.title}</h4>
                  <div className="text-primary-600 font-medium mb-2">{contact.content}</div>
                  <div className="text-sm text-gray-500">{contact.description}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Map and Social Links */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <MapPin className="w-6 h-6 text-primary-500" />
              오시는 길
            </h3>
            <div className="rounded-xl h-80 overflow-hidden mb-6 shadow-lg">
              {/* Google Maps iframe - 서울시 강남구 테헤란로 123 */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3165.4!2d127.0276734!3d37.4979462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca15a91c4b2e5%3A0x7e5e7e5e7e5e7e5e!2z7ISc7Jq47Yq567OE7IucIOqwleuCqOq1rCDthYztl6TrnoDroZwgMTIz!5e0!3m2!1sko!2skr!4v1640995200000!5m2!1sko!2skr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="회사 위치 - 서울시 강남구 테헤란로 123"
              ></iframe>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">대중교통 이용 안내</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div>• 지하철 2호선 강남역 3번 출구 도보 5분</div>
                <div>• 버스 146, 360, 740번 강남역 하차</div>
                <div>• 주차장 이용 가능 (2시간 무료)</div>
              </div>
            </div>
          </motion.div>

          {/* Social Links and Additional Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">소셜 미디어</h3>
            <p className="text-gray-600 mb-8">
              최신 소식과 이벤트 정보를 소셜 미디어에서 확인하세요.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-12">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`${social.color} text-white p-6 rounded-xl flex items-center gap-4 transition-all duration-300 shadow-lg hover:shadow-xl`}
                  >
                    <IconComponent className="w-8 h-8" />
                    <span className="font-medium">{social.name}</span>
                  </motion.a>
                );
              })}
            </div>

            {/* Newsletter Signup */}
            <div className="relative bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl p-12 text-white overflow-hidden h-80">
              {/* Gradient overlay similar to other cards */}
              <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/30 to-transparent rounded-xl"></div>
              <div className="relative z-10 h-full flex flex-col justify-center">
                <h4 className="text-2xl font-bold mb-6">뉴스레터 구독</h4>
                <p className="mb-8 opacity-90 text-lg">
                  최신 요금제 정보와 특별 혜택을 이메일로 받아보세요.
                </p>
                <div className="flex gap-3">
                  <input
                    type="email"
                    placeholder="이메일 주소를 입력하세요"
                    className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
                  />
                  <button className="bg-white text-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                    구독
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}