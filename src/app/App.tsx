import { useState } from "react";
import { Header } from "@/app/components/Header";
import { Hero } from "@/app/components/Hero";
import { MatchingSection } from "@/app/components/MatchingSection";
import { PricingSection } from "@/app/components/PricingSection";
import { HowItWorks } from "@/app/components/HowItWorks";
import { Footer } from "@/app/components/Footer";
import { UpgradeModal } from "@/app/components/UpgradeModal";
import { Profile } from "@/app/components/ProfileCard";
import { toast } from "sonner";

// Mock 프로필 데이터
const mockProfiles: Profile[] = [
  {
    id: "1",
    name: "김민수",
    age: 28,
    gender: "male",
    job: "프로덕트 매니저",
    company: "네이버",
    education: "서울대학교 경영학과",
    location: "서울 강남구",
    bio: "일과 삶의 균형을 중요하게 생각하는 PM입니다. 주말에는 등산과 카페 투어를 즐기고 있어요. 긍정적이고 배려심 있는 분과 만나고 싶습니다.",
    interests: ["등산", "카페", "독서", "여행", "영화"],
    image: "https://images.unsplash.com/photo-1573164574511-73c773193279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbHN8ZW58MXx8fHwxNzY4NzIxNzcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "2",
    name: "박지은",
    age: 26,
    gender: "female",
    job: "UX 디자이너",
    company: "카카오",
    education: "이화여자대학교 디자인학과",
    location: "서울 성동구",
    bio: "디자인과 예술을 사랑하는 크리에이터입니다. 전시회 관람과 베이킹이 취미예요. 함께 성장할 수 있는 관계를 꿈꿉니다.",
    interests: ["전시회", "베이킹", "요가", "음악", "사진"],
    image: "https://images.unsplash.com/photo-1526547319484-63dce467060b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtZWV0aW5nfGVufDF8fHx8MTc2ODcyMTc3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "3",
    name: "이준호",
    age: 30,
    gender: "male",
    job: "소프트웨어 엔지니어",
    company: "토스",
    education: "연세대학교 컴퓨터공학과",
    location: "서울 서초구",
    bio: "기술로 세상을 바꾸고 싶은 개발자입니다. 운동과 음악을 좋아하고, 새로운 경험을 함께 나눌 수 있는 분을 찾고 있어요.",
    interests: ["헬스", "재즈", "코딩", "맛집", "게임"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbHN8ZW58MXx8fHwxNzY4NzIxNzcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export default function App() {
  const [isPremium, setIsPremium] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [likedProfiles, setLikedProfiles] = useState<string[]>([]);

  const handleUnlock = () => {
    setShowUpgradeModal(true);
  };

  const handleUpgrade = () => {
    setIsPremium(true);
    setShowUpgradeModal(false);
    toast.success("🎉 프리미엄으로 업그레이드되었습니다!", {
      description: "이제 모든 프로필을 확인할 수 있습니다.",
    });
  };

  const handleLike = (profileId: string) => {
    if (!isPremium && likedProfiles.length >= 3) {
      toast.error("무료 체험은 3개까지만 하트를 보낼 수 있습니다", {
        description: "프리미엄으로 업그레이드하면 무제한으로 이용할 수 있습니다.",
      });
      setShowUpgradeModal(true);
      return;
    }

    if (likedProfiles.includes(profileId)) {
      toast.info("이미 하트를 보낸 프로필입니다");
      return;
    }

    setLikedProfiles([...likedProfiles, profileId]);
    const profile = mockProfiles.find((p) => p.id === profileId);
    toast.success(`💝 ${profile?.name}님에게 하트를 보냈습니다!`, {
      description: "상대방이 수락하면 매칭이 완료됩니다.",
    });
  };

  const handleStartClick = () => {
    document.getElementById("matching")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLoginClick = () => {
    toast.info("로그인 기능은 준비중입니다", {
      description: "현재는 무료 체험으로 서비스를 이용하실 수 있습니다.",
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onLoginClick={handleLoginClick} isPremium={isPremium} />
      
      <main>
        <Hero onStartClick={handleStartClick} />
        <MatchingSection
          profiles={mockProfiles}
          isPremium={isPremium}
          onUnlock={handleUnlock}
          onLike={handleLike}
        />
        <HowItWorks />
        <PricingSection onUpgrade={handleUnlock} isPremium={isPremium} />
      </main>
      
      <Footer />
      
      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        onConfirm={handleUpgrade}
      />
    </div>
  );
}
