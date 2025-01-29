import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { CircularProgress } from "@/components/ui/circular-progress";

interface ProfileCompletionScreenProps {
  percentage: number;
}

export const ProfileCompletionScreen = ({
  percentage,
}: ProfileCompletionScreenProps) => {
  const router = useRouter();

  return (
    <div className="h-dvh w-screen bg-black flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="relative w-32 h-32 mx-auto">
          <CircularProgress percentage={percentage} />
          <div className="absolute inset-0 flex items-center justify-center text-2xl font-semibold text-white">
            {percentage}%
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-white">
            Complete Your Profile
          </h2>
          <p className="text-gray-400 text-sm">
            Please complete your profile to view and interact with others
          </p>
        </div>
        <Button
          onClick={() => router.push("/profile")}
          className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-2 rounded-full"
        >
          Complete Profile
        </Button>
      </div>
    </div>
  );
};
