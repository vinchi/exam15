import { useState, useRef } from 'react';
import HeroSection from '@/components/HeroSection';
import ServiceIntro from '@/components/ServiceIntro';
import InternetPlans from '@/components/InternetPlans';
import MobilePlans from '@/components/MobilePlans';
import ApplicationForm from '@/components/ApplicationForm';
import CustomerSupport from '@/components/CustomerSupport';
import CompanyInfo from '@/components/CompanyInfo';

export default function Home() {
  const [selectedInternetPlan, setSelectedInternetPlan] = useState<string>('');
  const [selectedMobilePlan, setSelectedMobilePlan] = useState<string>('');
  
  const internetPlansRef = useRef<HTMLDivElement>(null);
  const applicationFormRef = useRef<HTMLDivElement>(null);

  const scrollToPlans = () => {
    internetPlansRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToApplication = () => {
    applicationFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInternetPlanSelect = (planId: string, planName: string) => {
    setSelectedInternetPlan(planName);
    scrollToApplication();
  };

  const handleMobilePlanSelect = (planId: string, planName: string) => {
    setSelectedMobilePlan(planName);
    scrollToApplication();
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection onScrollToPlans={scrollToPlans} />
      
      {/* Service Introduction */}
      <ServiceIntro />
      
      {/* Internet Plans */}
      <div ref={internetPlansRef}>
        <InternetPlans onSelectPlan={handleInternetPlanSelect} />
      </div>
      
      {/* Mobile Plans */}
      <MobilePlans onSelectPlan={handleMobilePlanSelect} />
      
      {/* Application Form */}
      <div ref={applicationFormRef}>
        <ApplicationForm 
          selectedInternetPlan={selectedInternetPlan}
          selectedMobilePlan={selectedMobilePlan}
        />
      </div>
      
      {/* Customer Support */}
      <CustomerSupport />
      
      {/* Company Information */}
      <CompanyInfo />
    </div>
  );
}