import { UserPlus, Search, Heart, MessageCircle } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: "프로필 작성",
      description: "간단한 정보와 관심사를 입력하고 직장인 인증을 받으세요",
    },
    {
      icon: Search,
      title: "AI 매칭",
      description: "취향과 조건에 맞는 상대를 스마트하게 추천받으세요",
    },
    {
      icon: Heart,
      title: "하트 보내기",
      description: "마음에 드는 분에게 하트를 보내고 매칭을 시작하세요",
    },
    {
      icon: MessageCircle,
      title: "대화 시작",
      description: "매칭되면 채팅으로 안전하게 대화를 나눠보세요",
    },
  ];

  return (
    <section id="how" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            이용 방법
          </h2>
          <p className="text-gray-600">
            4단계로 간편하게 시작하세요
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-rose-300 to-transparent" />
                )}
                
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl mb-4 relative">
                    <Icon className="w-10 h-10 text-white" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-sm font-bold text-rose-500 shadow-md">
                      {index + 1}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
