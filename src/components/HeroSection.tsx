import { motion } from 'framer-motion';
import { ArrowRight, Wifi, Smartphone } from 'lucide-react';

interface HeroSectionProps {
  onScrollToPlans: () => void;
}

export default function HeroSection({ onScrollToPlans }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with AI image and gradient overlay */}
      <div className="absolute inset-0">
        {/* AI Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20AI%20technology%20digital%20brain%20neural%20network%20blue%20cyan%20glowing%20circuits%20data%20streams%20high%20tech%20background%20cyberpunk%20style%20dark%20atmosphere%20with%20bright%20neon%20accents&image_size=landscape_16_9')`
          }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-purple-600/20 to-indigo-800/40"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.2),transparent_50%)] bg-[radial-gradient(circle_at_80%_80%,rgba(120,119,198,0.2),transparent_50%)] bg-[radial-gradient(circle_at_40%_40%,rgba(59,130,246,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-transparent"></div>
        {/* Additional gradient overlay similar to CompanyInfo cards */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/30 to-transparent"></div>
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center items-center gap-8 mb-8"
          >
            <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm">
              <Wifi className="w-12 h-12 text-white" />
            </div>
            <div className="text-4xl font-bold text-white/80">+</div>
            <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm">
              <Smartphone className="w-12 h-12 text-white" />
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="block">초고속 인터넷</span>
            <span className="block text-secondary-400">&#43;</span>
            <span className="block">무제한 모바일</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed"
          >
            가정과 개인을 위한 완벽한 통신 솔루션<br />
            <span className="text-secondary-300">지금 가입하고 특별 혜택을 받아보세요!</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              onClick={onScrollToPlans}
              className="btn-secondary group flex items-center gap-2 text-lg px-8 py-4"
            >
              요금제 보기
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onScrollToPlans}
              className="bg-white/10 hover:bg-white/20 text-white font-medium px-8 py-4 rounded-lg transition-all duration-300 backdrop-blur-sm border border-white/20 hover:border-white/40"
            >
              무료 상담 신청
            </button>
          </motion.div>

          {/* Features highlight */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-300 mb-2">1Gbps</div>
              <div className="text-white/80">최대 속도</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-300 mb-2">무제한</div>
              <div className="text-white/80">데이터 사용</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-300 mb-2">24/7</div>
              <div className="text-white/80">고객 지원</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  );
}