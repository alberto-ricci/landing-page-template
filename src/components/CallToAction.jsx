import content from "../data/content.json";
import AnimatedSection from "./AnimatedSection";

export default function CallToAction() {
	const { title, subtitle, button } = content.cta;

	return (
		<section
			id="contact"
			className="bg-gradient-to-r from-purple-600 to-pink-500 
			dark:from-gray-900 dark:via-indigo-950 dark:to-purple-900 
			text-white py-24 transition-colors duration-500"
		>
			<div className="max-w-4xl mx-auto px-6 text-center">
				<AnimatedSection>
					<h2 className="text-4xl font-bold mb-6 text-white dark:text-gray-100 transition-colors duration-500">
						{title}
					</h2>
					<p className="mb-10 text-lg text-gray-100 dark:text-gray-300 transition-colors duration-500">
						{subtitle}
					</p>
				</AnimatedSection>

				<AnimatedSection delay={0.2}>
					<form className="flex flex-col md:flex-row justify-center gap-4">
						<input
							type="email"
							placeholder="Enter your email"
							className="px-4 py-4 rounded-xl text-gray-800 dark:text-gray-100 
							bg-white dark:bg-gray-800 dark:placeholder-gray-400 
							w-full md:w-80 shadow focus:outline-none focus:ring-2 
							focus:ring-purple-400 dark:focus:ring-pink-500 
							transition-colors duration-300"
						/>
						<button
							type="submit"
							className="bg-white text-purple-600 dark:bg-indigo-600 dark:text-white 
							font-semibold px-8 py-4 rounded-xl shadow-lg hover:scale-105 
							hover:shadow-xl transition-transform duration-300"
						>
							{button}
						</button>
					</form>
				</AnimatedSection>
			</div>
		</section>
	);
}
