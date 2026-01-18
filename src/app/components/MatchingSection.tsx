import { ProfileCard, Profile } from "./ProfileCard";

interface MatchingSectionProps {
  profiles: Profile[];
  isPremium: boolean;
  onUnlock: () => void;
  onLike: (profileId: string) => void;
}

export function MatchingSection({ profiles, isPremium, onUnlock, onLike }: MatchingSectionProps) {
  return (
    <section id="matching" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            지금 만날 수 있는 분들
          </h2>
          <p className="text-gray-600">
            {isPremium 
              ? "마음에 드는 분에게 하트를 보내보세요" 
              : "무료 체험으로 3명의 프로필을 미리 볼 수 있습니다"}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {profiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              isPremium={isPremium}
              onUnlock={onUnlock}
              onLike={() => onLike(profile.id)}
            />
          ))}
        </div>
        
        {!isPremium && (
          <div className="mt-12 text-center">
            <div className="inline-block px-6 py-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl">
              <p className="text-gray-700 mb-3">
                더 많은 프로필을 보고 싶으신가요?
              </p>
              <button
                onClick={onUnlock}
                className="px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-full hover:shadow-lg transition-all"
              >
                프리미엄으로 모든 프로필 보기
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
