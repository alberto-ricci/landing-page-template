import content from "../data/content.json";
import AnimatedSection from "./AnimatedSection";

export default function About() {
	const { title, paragraphs, button } = content.about;

	return (
		<section
			id="about"
			className="py-24 bg-white dark:bg-gray-950 transition-colors duration-500"
		>
			<div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
				<AnimatedSection delay={0.1}>
					<img
						src="https://picsum.photos/600/400?random=1"
						alt="About our company"
						className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500 ease-in-out dark:brightness-90"
						loading="lazy"
					/>
				</AnimatedSection>

				<AnimatedSection delay={0.2}>
					<h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-gray-100 transition-colors duration-500">
						{title}
					</h2>

					{paragraphs.map((p, i) => (
						<p
							key={i}
							className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed transition-colors duration-500"
						>
							{p}
						</p>
					))}

					<a
						href={button.href}
						className="inline-block mt-8 bg-gradient-to-r from-indigo-600 to-purple-600 
							dark:from-indigo-500 dark:to-pink-600 text-white px-6 py-3 rounded-full 
							font-semibold shadow-lg hover:scale-105 transition duration-300"
					>
						{button.text}
					</a>
				</AnimatedSection>
			</div>
		</section>
	);
}
