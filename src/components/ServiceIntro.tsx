import { motion } from 'framer-motion';
import { Wifi, Smartphone, Headphones, Award, Clock, Users } from 'lucide-react';

const services = [
  {
    title: '초고속 인터넷',
    description: '기가급 속도로 끊김 없는 인터넷 서비스를 제공합니다.',
    icon: Wifi,
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: '5G 모바일',
    description: '차세대 5G 네트워크로 더 빠른 모바일 경험을 선사합니다.',
    icon: Smartphone,
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    title: '24시간 고객지원',
    description: '언제든지 도움이 필요할 때 전문 상담원이 대기하고 있습니다.',
    icon: Headphones,
    gradient: 'from-green-500 to-emerald-500'
  }
];

const stats = [
  { icon: Users, number: '100만+', label: '만족한 고객' },
  { icon: Award, number: '15년', label: '서비스 경험' },
  { icon: Clock, number: '99.9%', label: '서비스 안정성' },
];

export default function ServiceIntro() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            왜 <span className="text-primary-500">우리를</span> 선택해야 할까요?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            15년간 축적된 노하우와 최신 기술로 고객에게 최고의 통신 서비스를 제공합니다.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className={`relative h-48 bg-gradient-to-br ${service.gradient}`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <service.icon className="w-16 h-16 text-white drop-shadow-lg" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <service.icon className="w-5 h-5 text-blue-600" />
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              숫자로 보는 <span className="text-primary-500">우리의 성과</span>
            </h3>
            <p className="text-lg text-gray-600">
              고객 만족을 위한 끊임없는 노력의 결과입니다.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}