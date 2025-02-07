import { motion } from "framer-motion";

export const ChatSkeleton = () => {
    // Array of different widths for variety
    const bubbleWidths = ['60%', '45%', '70%', '50%', '65%', '40%', '55%'];

    return (
        <div className="space-y-4">
            {bubbleWidths.map((width, i) => (
                <motion.div
                    key={i}
                    className={`flex ${i % 2 === 0 ? 'justify-end' : 'justify-start'}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: i * 0.1 }}
                >
                    <div
                        className={`rounded-2xl px-4 py-3 ${i % 2 === 0 ? 'bg-[#FFC8B0]/30' : 'bg-[#FFE6E6]/30'
                            }`}
                        style={{ width }}
                    >
                        <div className="h-4 bg-gray-200/50 rounded animate-pulse" />
                        <div className="h-3 w-16 bg-gray-200/50 rounded mt-2 animate-pulse" />
                    </div>
                </motion.div>
            ))}
        </div>
    );
}; 