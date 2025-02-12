import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { MessageUser } from "@/types/supabase/user";
import { decryptText, formatTime } from "@/utils/utils";
import { motion } from "framer-motion";
import { useMessage } from "@/store/message";

export function MessageCard({
  roomId,
  user,
}: {
  roomId: string;
  user: MessageUser;
}) {
  const messages = useMessage((state) => state.messages[user.match_id]);
  const isNewMatch = user.last_message === null;
  const lastMessage =
    messages?.length > 0
      ? decryptText(messages[messages.length - 1].text, user.match_id)
      : user.last_message;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Link
        href={`/rooms/${roomId}/messages/${user.match_id}`}
        className="flex items-center gap-3 p-4 hover:bg-pink-100/50 rounded-3xl transition-colors ease-in-out"
      >
        <Avatar className="h-12 w-12 border-2 border-white">
          <AvatarImage src={user.profile || ""} alt={"name"} />
          <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-[15px]">{user.name}</h3>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            {isNewMatch ? (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">
                New Match
              </span>
            ) : (
              <div className={"flex flex-row justify-between w-full gap-2"}>
                <p className="text-sm text-gray-500  flex-1 truncate">
                  {lastMessage}
                </p>
                <p className="text-sm text-left  text-gray-500 truncate">
                  {formatTime(user.last_message_time)}
                </p>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
