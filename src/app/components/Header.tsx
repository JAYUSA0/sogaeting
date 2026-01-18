import { Heart, User, CreditCard } from "lucide-react";

interface HeaderProps {
  onLoginClick: () => void;
  isPremium: boolean;
}

export function Header({ onLoginClick, isPremium }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
            <span className="text-xl font-bold text-gray-900">MeetPro</span>
            {isPremium && (
              <span className="ml-2 px-2 py-1 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-semibold rounded-full">
                PREMIUM
              </span>
            )}
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#matching" className="text-gray-700 hover:text-rose-500 transition-colors">
              매칭하기
            </a>
            <a href="#pricing" className="text-gray-700 hover:text-rose-500 transition-colors">
              요금제
            </a>
            <a href="#how" className="text-gray-700 hover:text-rose-500 transition-colors">
              이용방법
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={onLoginClick}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-rose-500 transition-colors"
            >
              <User className="w-5 h-5" />
              <span className="hidden sm:inline">로그인</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-full hover:shadow-lg transition-all">
              <CreditCard className="w-5 h-5" />
              <span className="hidden sm:inline">프리미엄 시작</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
