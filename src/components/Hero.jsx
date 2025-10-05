import {
	motion,
	useScroll,
	useTransform,
	useMotionValue,
	useSpring,
} from "framer-motion";
import { useEffect } from "react";
import content from "../data/content.json";
import AnimatedSection from "./AnimatedSection";

export default function Hero() {
	const { title, subtitle, buttons } = content.hero;

	// Scroll-based parallax motion
	const { scrollY } = useScroll();
	const y1 = useTransform(scrollY, [0, 500], [0, 100]);
	const y2 = useTransform(scrollY, [0, 500], [0, -100]);

	// Mouse-based subtle tilt
	const mouseX = useMotionValue(0);
	const mouseY = useMotionValue(0);
	const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
	const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

	useEffect(() => {
		const handleMouseMove = (e) => {
			const x = (e.clientX / window.innerWidth - 0.5) * 60;
			const y = (e.clientY / window.innerHeight - 0.5) * 60;
			mouseX.set(x);
			mouseY.set(y);
		};
		window.addEventListener("mousemove", handleMouseMove);
		return () => window.removeEventListener("mousemove", handleMouseMove);
	}, []);

	// Continuous floating motion
	const floatTransition = {
		repeat: Infinity,
		repeatType: "mirror",
		duration: 6,
		ease: "easeInOut",
	};

	return (
		<section
			id="top"
			className="relative overflow-hidden 
				bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white
				dark:from-gray-950 dark:via-indigo-950 dark:to-purple-900
				transition-colors duration-500"
		>
			{/* Animated Blobs */}
			<motion.div
				className="absolute -top-40 -left-40 w-96 h-96 bg-pink-400 opacity-30 dark:opacity-20 blur-3xl rounded-full"
				style={{ y: y1, x: springX, rotate: springY }}
				animate={{ scale: [1, 1.05, 1] }}
				transition={floatTransition}
			/>
			<motion.div
				className="absolute top-20 right-0 w-96 h-96 bg-indigo-400 opacity-30 dark:opacity-20 blur-3xl rounded-full"
				style={{ y: y2, x: springY, rotate: springX }}
				animate={{ scale: [1, 1.08, 1] }}
				transition={{ ...floatTransition, duration: 8 }}
			/>

			{/* Hero Content */}
			<div className="relative max-w-6xl mx-auto px-6 py-32 text-center">
				<AnimatedSection>
					<h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-white dark:text-gray-100 transition-colors duration-500">
						{title.split("with")[0]}
						<span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-pink-300 dark:from-yellow-300 dark:to-pink-400">
							with
						</span>{" "}
						us
					</h1>

					<p className="text-lg md:text-2xl mb-10 max-w-3xl mx-auto text-gray-200 dark:text-gray-300 transition-colors duration-500">
						{subtitle}
					</p>

					<div className="flex justify-center gap-4">
						{buttons.map((btn, i) => (
							<a
								key={i}
								href={btn.href}
								className={`${
									btn.type === "primary"
										? "bg-white text-indigo-600 dark:bg-indigo-600 dark:text-white"
										: "bg-transparent border border-white/80 dark:border-gray-300 text-white dark:text-gray-100"
								} font-semibold px-8 py-3 rounded-full shadow-xl hover:scale-105 transition duration-300`}
							>
								{btn.text}
							</a>
						))}
					</div>
				</AnimatedSection>
			</div>
		</section>
	);
}
