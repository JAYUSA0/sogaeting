import { MapPin, Briefcase, GraduationCap, Heart, Lock } from "lucide-react";

export interface Profile {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female";
  job: string;
  company: string;
  education: string;
  location: string;
  bio: string;
  interests: string[];
  image: string;
}

interface ProfileCardProps {
  profile: Profile;
  isPremium: boolean;
  onUnlock: () => void;
  onLike: () => void;
}

export function ProfileCard({ profile, isPremium, onUnlock, onLike }: ProfileCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img
          src={profile.image}
          alt={profile.name}
          className={`w-full h-full object-cover transition-all duration-300 ${
            !isPremium ? "blur-3xl scale-110" : ""
          }`}
        />
        
        {!isPremium && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className="text-center">
              <Lock className="w-16 h-16 text-white mb-4 mx-auto" />
              <button
                onClick={onUnlock}
                className="px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-semibold rounded-full hover:shadow-xl transform hover:scale-105 transition-all"
              >
                프리미엄으로 보기
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              {isPremium ? profile.name : profile.name.charAt(0) + "**"}
              <span className="text-gray-500 ml-2">{profile.age}세</span>
            </h3>
            <div className="flex items-center gap-1 text-gray-600 mt-1">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{profile.location}</span>
            </div>
          </div>
          
          <button
            onClick={onLike}
            className="p-3 bg-rose-50 text-rose-500 rounded-full hover:bg-rose-100 transition-colors"
          >
            <Heart className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-gray-700">
            <Briefcase className="w-4 h-4 text-gray-400" />
            <span className="text-sm">
              {isPremium ? `${profile.job} • ${profile.company}` : "직장인 인증 완료"}
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-700">
            <GraduationCap className="w-4 h-4 text-gray-400" />
            <span className="text-sm">
              {isPremium ? profile.education : "대학 졸업"}
            </span>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {isPremium ? profile.bio : "프리미엄 회원만 프로필을 확인할 수 있습니다."}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {profile.interests.slice(0, isPremium ? undefined : 2).map((interest) => (
            <span
              key={interest}
              className="px-3 py-1 bg-rose-50 text-rose-600 text-xs rounded-full"
            >
              #{interest}
            </span>
          ))}
          {!isPremium && profile.interests.length > 2 && (
            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
              +{profile.interests.length - 2}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
