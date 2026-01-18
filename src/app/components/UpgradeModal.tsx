import { X, Crown, Check, CreditCard } from "lucide-react";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function UpgradeModal({ isOpen, onClose, onConfirm }: UpgradeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">프리미엄 업그레이드</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>
          
          <div className="mb-6">
            <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-4 mb-4">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gray-900">₩29,900</span>
                <span className="text-gray-600">/월</span>
              </div>
              <p className="text-gray-600 text-sm mt-1">언제든지 해지 가능</p>
            </div>
            
            <div className="space-y-3">
              <p className="font-semibold text-gray-900 mb-2">프리미엄 혜택:</p>
              {[
                "무제한 프로필 열람",
                "모든 사진 고화질로 확인",
                "상세 프로필 전체 공개",
                "무제한 하트 보내기",
                "우선 매칭 알고리즘",
                "읽음 확인 기능",
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-rose-500 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-3">
            <button
              onClick={onConfirm}
              className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
            >
              <CreditCard className="w-5 h-5" />
              결제하고 시작하기
            </button>
            
            <button
              onClick={onClose}
              className="w-full py-3 text-gray-600 hover:text-gray-900 transition-colors"
            >
              나중에 하기
            </button>
          </div>
          
          <p className="text-center text-xs text-gray-500 mt-4">
            테스트 버전입니다. 실제 결제는 진행되지 않습니다.
          </p>
        </div>
      </div>
    </div>
  );
}
