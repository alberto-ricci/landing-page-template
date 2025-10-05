import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTopButton() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const onScroll = () => setVisible(window.scrollY > 400);
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<button
			onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
			className={`fixed bottom-6 right-6 z-50 p-3 rounded-full shadow-lg 
      bg-indigo-600 text-white hover:bg-indigo-700 transition 
      ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
			aria-label="Scroll to top"
		>
			<ArrowUp size={20} />
		</button>
	);
}
