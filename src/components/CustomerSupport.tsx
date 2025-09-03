import { motion } from 'framer-motion';
import { useState } from 'react';
import { MessageCircle, Phone, Mail, Clock, ChevronDown, ChevronUp, Send, HelpCircle, Headphones } from 'lucide-react';

const faqs = [
  {
    question: '인터넷 설치는 얼마나 걸리나요?',
    answer: '일반적으로 신청 후 3-5일 내에 설치가 완료됩니다. 지역에 따라 차이가 있을 수 있으며, 정확한 설치 일정은 담당자가 개별 연락드립니다.'
  },
  {
    question: '요금제 변경은 언제든 가능한가요?',
    answer: '네, 언제든지 요금제 변경이 가능합니다. 변경 신청 후 다음 달부터 새로운 요금제가 적용되며, 별도의 수수료는 없습니다.'
  },
  {
    question: '해지 시 위약금이 있나요?',
    answer: '24개월 약정 기간 내 해지 시 위약금이 발생할 수 있습니다. 정확한 위약금은 잔여 약정 기간에 따라 달라지며, 고객센터에서 확인 가능합니다.'
  },
  {
    question: '인터넷 속도가 느릴 때는 어떻게 하나요?',
    answer: '속도 저하 시 먼저 공유기 재부팅을 시도해보세요. 문제가 지속되면 고객센터(1588-0000)로 연락주시면 원격 진단 후 필요시 기술자를 파견해드립니다.'
  },
  {
    question: '이사 시 서비스 이전이 가능한가요?',
    answer: '네, 서비스 지역 내에서는 무료로 이전 설치가 가능합니다. 이사 예정일 최소 1주일 전에 고객센터로 연락주시면 됩니다.'
  },
  {
    question: '요금 납부 방법은 어떻게 되나요?',
    answer: '자동이체, 신용카드, 가상계좌 등 다양한 납부 방법을 지원합니다. 자동이체 신청 시 매월 할인 혜택도 제공됩니다.'
  }
];

const supportChannels = [
  {
    icon: Phone,
    title: '전화 상담',
    description: '전문 상담원과 직접 통화',
    contact: '1588-0000',
    hours: '24시간 연중무휴',
    color: 'green'
  },
  {
    icon: MessageCircle,
    title: '실시간 채팅',
    description: '빠른 문의 및 답변',
    contact: '채팅 시작하기',
    hours: '평일 09:00-18:00',
    color: 'blue'
  },
  {
    icon: Mail,
    title: '이메일 문의',
    description: '상세한 문의 및 자료 첨부',
    contact: 'support@company.com',
    hours: '24시간 접수',
    color: 'purple'
  }
];

export default function CustomerSupport() {
  const [activeTab, setActiveTab] = useState<'faq' | 'contact'>('faq');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [chatMessage, setChatMessage] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      // 실제 채팅 기능 구현
      console.log('Chat message:', chatMessage);
      setChatMessage('');
    }
  };

  return (
    <section id="customer-support" className="section-padding bg-gray-50 relative overflow-hidden">
      {/* Background Decorative Image */}
      <div className="absolute inset-0 opacity-5">
        <div className="relative h-64 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-lg"></div>
          <div className="text-center text-white z-10">
            <Headphones className="w-20 h-20 mx-auto mb-4 drop-shadow-lg" />
            <h3 className="text-2xl font-bold mb-2">고객 지원 센터</h3>
            <p className="text-purple-100">언제든지 도움을 드립니다</p>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <HelpCircle className="w-8 h-8 text-primary-500" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              고객 지원
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            궁금한 점이 있으시면 언제든지 문의해주세요. 전문 상담원이 친절하게 도와드립니다.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="bg-white rounded-lg p-2 shadow-lg">
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-8 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === 'faq'
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              자주 묻는 질문
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-8 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === 'contact'
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              문의하기
            </button>
          </div>
        </motion.div>

        {/* FAQ Section */}
        {activeTab === 'faq' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                  </button>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-8 pb-6"
                    >
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Contact Section */}
        {activeTab === 'contact' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {supportChannels.map((channel, index) => {
                const IconComponent = channel.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="card p-8 text-center group hover:-translate-y-2"
                  >
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 ${
                      channel.color === 'green' ? 'bg-green-100' :
                      channel.color === 'blue' ? 'bg-blue-100' : 'bg-purple-100'
                    }`}>
                      <IconComponent className={`w-8 h-8 ${
                        channel.color === 'green' ? 'text-green-600' :
                        channel.color === 'blue' ? 'text-blue-600' : 'text-purple-600'
                      }`} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{channel.title}</h3>
                    <p className="text-gray-600 mb-6">{channel.description}</p>
                    <div className="space-y-2">
                      <div className={`text-lg font-semibold ${
                        channel.color === 'green' ? 'text-green-600' :
                        channel.color === 'blue' ? 'text-blue-600' : 'text-purple-600'
                      }`}>
                        {channel.contact}
                      </div>
                      <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        {channel.hours}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        if (channel.title === '실시간 채팅') {
                          setIsChatOpen(true);
                        }
                      }}
                      className={`mt-6 w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                        channel.color === 'green' ? 'bg-green-100 hover:bg-green-200 text-green-700' :
                        channel.color === 'blue' ? 'bg-blue-100 hover:bg-blue-200 text-blue-700' :
                        'bg-purple-100 hover:bg-purple-200 text-purple-700'
                      }`}
                    >
                      {channel.title === '전화 상담' ? '전화걸기' :
                       channel.title === '실시간 채팅' ? '채팅 시작' : '이메일 보내기'}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Operating Hours */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-6">고객센터 운영시간</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">전화 상담</h4>
              <div className="space-y-2 text-sm opacity-90">
                <div>평일: 09:00 - 18:00</div>
                <div>주말: 09:00 - 17:00</div>
                <div>공휴일: 휴무</div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">기술지원</h4>
              <div className="space-y-2 text-sm opacity-90">
                <div>24시간 연중무휴</div>
                <div>원격 진단 서비스</div>
                <div>긴급 출동 서비스</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Chat Widget */}
      {isChatOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-4 right-4 w-80 bg-white rounded-lg shadow-2xl border z-50"
        >
          <div className="bg-primary-500 text-white p-4 rounded-t-lg flex items-center justify-between">
            <h4 className="font-semibold">실시간 채팅</h4>
            <button
              onClick={() => setIsChatOpen(false)}
              className="text-white hover:text-gray-200"
            >
              ✕
            </button>
          </div>
          <div className="p-4 h-64 overflow-y-auto bg-gray-50">
            <div className="bg-white p-3 rounded-lg mb-3 shadow-sm">
              <p className="text-sm text-gray-600">안녕하세요! 무엇을 도와드릴까요?</p>
            </div>
          </div>
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="메시지를 입력하세요..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
              />
              <button
                onClick={handleSendMessage}
                className="bg-primary-500 text-white p-2 rounded-lg hover:bg-primary-600 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}