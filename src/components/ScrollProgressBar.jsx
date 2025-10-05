import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollProgressBar() {
	const { scrollYProgress } = useScroll();

	// 🌈 Dynamic color: yellow → indigo as user scrolls
	const background = useTransform(
		scrollYProgress,
		[0, 1],
		["#FACC15", "#4F46E5"] // yellow-400 → indigo-600
	);

	return (
		<motion.div
			className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[100]"
			style={{
				scaleX: scrollYProgress,
				background, // 👈 dynamic background color
			}}
		/>
	);
}
