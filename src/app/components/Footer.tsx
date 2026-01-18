import { Heart, Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
              <span className="text-xl font-bold text-white">MeetPro</span>
            </div>
            <p className="text-gray-400 mb-4">
              2030 직장인을 위한 프리미엄 소개팅 플랫폼
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">서비스</h4>
            <ul className="space-y-2">
              <li><a href="#matching" className="hover:text-rose-500 transition-colors">매칭하기</a></li>
              <li><a href="#pricing" className="hover:text-rose-500 transition-colors">요금제</a></li>
              <li><a href="#how" className="hover:text-rose-500 transition-colors">이용방법</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">고객센터</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">회사</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-rose-500 transition-colors">회사소개</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">이용약관</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">개인정보처리방침</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">채용</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-sm text-gray-500">
          <p>© 2026 MeetPro. All rights reserved.</p>
          <p className="mt-2">사업자등록번호: 123-45-67890 | 대표: 홍길동 | 통신판매업신고: 제2026-서울강남-01234호</p>
        </div>
      </div>
    </footer>
  );
}
