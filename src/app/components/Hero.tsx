import { Sparkles, Shield, Heart } from "lucide-react";

interface HeroProps {
  onStartClick: () => void;
}

export function Hero({ onStartClick }: HeroProps) {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100 text-rose-600 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">2030 직장인 전용 소개팅 플랫폼</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            바쁜 당신을 위한
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">
              스마트 매칭
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            회원가입 없이 바로 시작하세요. 
            프리미엄으로 업그레이드하면 모든 프로필을 확인할 수 있습니다.
          </p>
          
          <button
            onClick={onStartClick}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white text-lg font-semibold rounded-full hover:shadow-2xl transform hover:scale-105 transition-all"
          >
            <Heart className="w-6 h-6 fill-white" />
            무료로 시작하기
          </button>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-rose-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">안전한 만남</h3>
              <p className="text-gray-600 text-sm">직장인 인증 시스템으로 안전하게</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-rose-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">AI 매칭</h3>
              <p className="text-gray-600 text-sm">취향 기반 스마트 추천</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-rose-600 fill-rose-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">높은 성공률</h3>
              <p className="text-gray-600 text-sm">92%의 매칭 만족도</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
