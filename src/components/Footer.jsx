import content from "../data/content.json";

export default function Footer() {
	const { copyright, socials } = content.footer;

	return (
		<footer className="bg-gray-200 text-gray-700 dark:bg-gray-900 dark:text-gray-400 py-10 transition-colors duration-500">
			<div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
				<p className="text-sm text-center md:text-left text-gray-600 dark:text-gray-400 transition-colors duration-500">
					{copyright}
				</p>

				<div className="flex gap-6 justify-center md:justify-end">
					{socials.map((s, i) => (
						<a
							key={i}
							href={s.href}
							target="_blank"
							rel="noopener noreferrer"
							className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300"
						>
							{s.name}
						</a>
					))}
				</div>
			</div>
		</footer>
	);
}
