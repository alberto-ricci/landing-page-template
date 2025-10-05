import { useState, useEffect } from "react";
import {
	motion,
	AnimatePresence,
	LayoutGroup,
	useTransform,
} from "framer-motion";
import useActiveSection from "../hooks/useActiveSection";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
	const [scrolled, setScrolled] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const { theme, toggleTheme } = useTheme();

	const sectionIds = [
		"#top",
		"#features",
		"#about",
		"#testimonials",
		"#contact",
	];

	const { activeSection, scrollYProgress } = useActiveSection(sectionIds);

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 80);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	// Underline color dynamically shifts yellow → indigo
	const underlineColor = useTransform(
		scrollYProgress,
		[0, 1],
		["#FACC15", "#4F46E5"]
	);

	const handleNavClick = (e, target) => {
		e.preventDefault();
		setMenuOpen(false);
		const el = document.querySelector(target);
		if (el) {
			window.scrollTo({
				top: el.offsetTop - 60,
				behavior: "smooth",
			});
		}
	};

	const links = [
		{ name: "Features", href: "#features" },
		{ name: "About", href: "#about" },
		{ name: "Testimonials", href: "#testimonials" },
	];

	return (
		<motion.nav
			className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 
        ${
			scrolled
				? "backdrop-blur-md bg-white/70 shadow-md dark:bg-gray-900/70"
				: "bg-transparent"
		}`}
			initial={{ y: -80 }}
			animate={{ y: 0 }}
			transition={{ duration: 0.6 }}
		>
			<div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
				{/* 🌀 Logo */}
				<a
					href="#top"
					className={`text-2xl font-bold transition-colors duration-500 ${
						scrolled
							? "text-gray-800 dark:text-white"
							: "text-white"
					}`}
				>
					<span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-pink-300">
						L
					</span>
					oreum
				</a>

				{/* Desktop Links */}
				<LayoutGroup>
					<div className="hidden md:flex gap-8 items-center">
						{links.map((link) => (
							<div
								key={link.href}
								className="relative flex flex-col items-center"
							>
								<a
									href={link.href}
									onClick={(e) =>
										handleNavClick(e, link.href)
									}
									className={`relative font-medium transition-colors duration-300 ${
										activeSection === link.href
											? scrolled
												? "text-indigo-600 dark:text-indigo-400"
												: "text-yellow-300"
											: scrolled
											? "text-gray-800 hover:text-indigo-600 dark:text-gray-200 dark:hover:text-indigo-400"
											: "text-white hover:text-yellow-300"
									}`}
								>
									{link.name}
								</a>
								{activeSection === link.href && (
									<motion.div
										layoutId="underline"
										className="absolute -bottom-[2px] h-[2px] rounded-full"
										style={{
											width: "100%",
											backgroundColor: underlineColor,
										}}
										transition={{
											type: "spring",
											stiffness: 500,
											damping: 40,
											mass: 0.4,
										}}
									/>
								)}
							</div>
						))}

						{/* Theme Toggle */}
						<button
							onClick={toggleTheme}
							className="ml-4 flex items-center justify-center w-10 h-10 rounded-full 
								hover:bg-black/10 dark:hover:bg-white/10 transition"
							aria-label="Toggle theme"
						>
							<AnimatePresence
								mode="wait"
								initial={false}
							>
								<motion.div
									key={theme}
									initial={{ rotate: -90, opacity: 0 }}
									animate={{ rotate: 0, opacity: 1 }}
									exit={{ rotate: 90, opacity: 0 }}
									transition={{ duration: 0.3 }}
								>
									{theme === "dark" ? (
										<Sun className="w-5 h-5 text-yellow-300" />
									) : (
										<Moon className="w-5 h-5 text-gray-800" />
									)}
								</motion.div>
							</AnimatePresence>
						</button>
					</div>
				</LayoutGroup>

				{/* Mobile Menu Button */}
				<button
					className={`md:hidden relative w-8 h-8 focus:outline-none transition-colors duration-500 
						${scrolled ? "text-gray-800 dark:text-white" : "text-white"}`}
					onClick={() => setMenuOpen(!menuOpen)}
					aria-label="Toggle menu"
				>
					<AnimatePresence
						mode="wait"
						initial={false}
					>
						{!menuOpen ? (
							<motion.div
								key="menu"
								initial={{ opacity: 0, rotate: -90 }}
								animate={{ opacity: 1, rotate: 0 }}
								exit={{ opacity: 0, rotate: 90 }}
								transition={{ duration: 0.25 }}
								className="absolute inset-0 flex flex-col justify-center items-center gap-[6px]"
							>
								<span className="block h-[2px] w-6 rounded-full bg-current"></span>
								<span className="block h-[2px] w-6 rounded-full bg-current"></span>
								<span className="block h-[2px] w-6 rounded-full bg-current"></span>
							</motion.div>
						) : (
							<motion.div
								key="close"
								initial={{ opacity: 0, rotate: 90 }}
								animate={{ opacity: 1, rotate: 0 }}
								exit={{ opacity: 0, rotate: -90 }}
								transition={{ duration: 0.25 }}
								className="absolute inset-0 flex justify-center items-center"
							>
								<span className="absolute h-[2px] w-6 rounded-full rotate-45 bg-current"></span>
								<span className="absolute h-[2px] w-6 rounded-full -rotate-45 bg-current"></span>
							</motion.div>
						)}
					</AnimatePresence>
				</button>
			</div>

			{/* Mobile Menu */}
			<AnimatePresence>
				{menuOpen && (
					<motion.div
						initial={{ opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
						transition={{ duration: 0.3 }}
						className="md:hidden bg-white/90 dark:bg-gray-900/90 backdrop-blur-md 
							text-gray-800 dark:text-gray-200 px-6 pb-4 shadow-md"
					>
						{links.map((link) => (
							<a
								key={link.href}
								href={link.href}
								onClick={(e) => handleNavClick(e, link.href)}
								className={`block py-2 border-b border-gray-200 dark:border-gray-700 
									${
										activeSection === link.href
											? "text-indigo-600 dark:text-indigo-400 font-semibold"
											: "hover:text-indigo-600 dark:hover:text-indigo-400"
									}`}
							>
								{link.name}
							</a>
						))}

						{/* Theme toggle for mobile */}
						<div className="flex justify-center mt-4">
							<button
								onClick={toggleTheme}
								className="flex items-center justify-center w-10 h-10 rounded-full 
									hover:bg-black/10 dark:hover:bg-white/10 transition"
								aria-label="Toggle theme"
							>
								{theme === "dark" ? (
									<Sun className="w-5 h-5 text-yellow-300" />
								) : (
									<Moon className="w-5 h-5 text-gray-800" />
								)}
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</motion.nav>
	);
}
