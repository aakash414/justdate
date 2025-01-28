import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";

interface DateCardProps {
  id: string;
  image: string;
  date: string;
  title: string;
  subtitle: string;
}

export function RoomCard({ id, image, date, title, subtitle }: DateCardProps) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/rooms/${id}`);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <Image
          src={image || "/placeholder.svg"}
          alt={`${title}'s profile background`}
          width={400}
          height={200}
          className="w-full h-48 object-cover"
        />
        <span className="absolute top-4 left-4 bg-black/50 text-white px-2 py-1 rounded-full text-sm">
          {date}
        </span>
      </div>
      <CardContent className="p-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-pink-100 flex items-center justify-center">
              <span className="w-4 h-4 rounded-full bg-pink-500"></span>
            </div>
            <div>
              <h2 className="font-semibold text-lg">{title}</h2>
              <p className="text-sm text-gray-500">{subtitle}</p>
            </div>
          </div>
          <Button
            className="w-full bg-pink-600 hover:bg-pink-700"
            onClick={handleClick}
          >
            CHECK OUT
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
