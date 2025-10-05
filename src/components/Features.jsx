import content from "../data/content.json";
import AnimatedSection from "./AnimatedSection";

export default function Features() {
	return (
		<section
			id="features"
			className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-500"
		>
			<div className="max-w-6xl mx-auto px-6">
				<AnimatedSection>
					<h2 className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-gray-100 transition-colors duration-500">
						Why Choose Us
					</h2>
				</AnimatedSection>

				<div className="grid md:grid-cols-3 gap-10">
					{content.features.map((f, i) => (
						<AnimatedSection
							key={i}
							delay={i * 0.1}
						>
							<div
								className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md 
								rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-1 
								transition duration-300 text-center border border-transparent 
								dark:border-gray-700"
							>
								<div className="text-5xl text-indigo-600 dark:text-indigo-400 mb-4 transition-colors duration-500">
									{f.icon}
								</div>
								<h3 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-gray-100 transition-colors duration-500">
									{f.title}
								</h3>
								<p className="text-gray-600 dark:text-gray-300 transition-colors duration-500">
									{f.desc}
								</p>
							</div>
						</AnimatedSection>
					))}
				</div>
			</div>
		</section>
	);
}
