import { useEffect, useState } from "react";
import { useScroll } from "framer-motion";

export default function useActiveSection(sectionIds) {
	const [activeSection, setActiveSection] = useState(sectionIds[0]);
	const { scrollYProgress } = useScroll();

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio);

				if (visible.length > 0) {
					const currentId = `#${visible[0].target.id}`;
					setActiveSection(currentId);
				}
			},
			{
				threshold: [0.1, 0.3, 0.6],
				rootMargin: "0px 0px -35% 0px",
			}
		);

		sectionIds.forEach((id) => {
			const el = document.querySelector(id);
			if (el) observer.observe(el);
		});

		// --- Framer Motion scroll detection for top & bottom ---
		const unsubscribe = scrollYProgress.on("change", (progress) => {
			// at or near top
			if (progress <= 0.02) {
				setActiveSection(sectionIds[0]); // "#top"
				return;
			}
			// at or near bottom
			if (progress >= 0.98) {
				setActiveSection(sectionIds[sectionIds.length - 1]); // "#contact"
				return;
			}
		});

		return () => {
			unsubscribe();
			observer.disconnect();
		};
	}, [scrollYProgress, sectionIds]);

	return { activeSection, scrollYProgress };
}
