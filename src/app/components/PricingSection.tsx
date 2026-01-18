import { Check, Crown, Sparkles } from "lucide-react";

interface PricingSectionProps {
  onUpgrade: () => void;
  isPremium: boolean;
}

export function PricingSection({ onUpgrade, isPremium }: PricingSectionProps) {
  const plans = [
    {
      name: "무료 체험",
      price: "0",
      period: "영구 무료",
      features: [
        "3개 프로필 미리보기",
        "얼굴 블러 처리됨",
        "기본 정보만 확인",
        "하트 보내기 제한",
      ],
      icon: Sparkles,
      current: !isPremium,
    },
    {
      name: "프리미엄",
      price: "29,900",
      period: "월",
      features: [
        "무제한 프로필 열람",
        "모든 사진 고화질로 확인",
        "상세 프로필 전체 공개",
        "무제한 하트 보내기",
        "우선 매칭 알고리즘",
        "읽음 확인",
        "프로필 하이라이트",
        "24시간 고객 지원",
      ],
      icon: Crown,
      highlighted: true,
      current: isPremium,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            나에게 맞는 플랜 선택하기
          </h2>
          <p className="text-gray-600">
            언제든지 플랜을 변경할 수 있습니다
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                  plan.highlighted ? "ring-2 ring-rose-500 md:scale-105" : ""
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-gradient-to-r from-rose-500 to-pink-600 text-white text-sm font-semibold rounded-full">
                      추천
                    </span>
                  </div>
                )}
                
                {plan.current && (
                  <div className="absolute -top-4 right-4">
                    <span className="px-4 py-1 bg-green-500 text-white text-sm font-semibold rounded-full">
                      현재 플랜
                    </span>
                  </div>
                )}
                
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-xl ${
                    plan.highlighted 
                      ? "bg-gradient-to-br from-rose-500 to-pink-600" 
                      : "bg-gray-100"
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      plan.highlighted ? "text-white" : "text-gray-600"
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-gray-900">
                      {plan.price === "0" ? "무료" : `₩${plan.price}`}
                    </span>
                    {plan.price !== "0" && (
                      <span className="text-gray-600">/{plan.period}</span>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm mt-1">{plan.period}</p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? "text-rose-500" : "text-gray-400"
                      }`} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button
                  onClick={plan.highlighted && !plan.current ? onUpgrade : undefined}
                  disabled={plan.current}
                  className={`w-full py-3 rounded-full font-semibold transition-all ${
                    plan.current
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : plan.highlighted
                      ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white hover:shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {plan.current ? "현재 이용중" : plan.highlighted ? "프리미엄 시작하기" : "현재 플랜"}
                </button>
              </div>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 text-sm">
            모든 결제는 안전하게 처리됩니다 • 언제든 해지 가능
          </p>
        </div>
      </div>
    </section>
  );
}
