import content from "../data/content.json";
import AnimatedSection from "./AnimatedSection";

export default function Testimonials() {
	return (
		<section
			id="testimonials"
			className="py-24 bg-gradient-to-br from-indigo-50 to-purple-50 
				dark:from-gray-900 dark:to-gray-950 transition-colors duration-500"
		>
			<div className="max-w-6xl mx-auto px-6 text-center">
				<AnimatedSection>
					<h2 className="text-4xl font-bold mb-16 text-gray-900 dark:text-gray-100 transition-colors duration-500">
						Happy Clients
					</h2>
				</AnimatedSection>

				<div className="grid md:grid-cols-3 gap-8">
					{content.testimonials.map((t, i) => (
						<AnimatedSection
							key={i}
							delay={i * 0.1}
						>
							<div
								className="bg-white dark:bg-gray-800 
									rounded-2xl shadow-xl p-8 flex flex-col justify-between 
									h-full min-h-[280px] hover:shadow-2xl transition 
									text-left border border-transparent dark:border-gray-700 
									duration-300"
							>
								<div>
									<p className="text-gray-600 dark:text-gray-300 italic leading-relaxed mb-6 transition-colors duration-500">
										“{t.quote}”
									</p>
								</div>
								<div>
									<h4 className="font-bold text-gray-900 dark:text-gray-100 transition-colors duration-500">
										{t.name}
									</h4>
									<span className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-500">
										{t.role}
									</span>
								</div>
							</div>
						</AnimatedSection>
					))}
				</div>
			</div>
		</section>
	);
}
