import ScrollProgressBar from "./components/ScrollProgressBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";

export default function App() {
	return (
		<div
			className="font-sans text-gray-800"
			id="top"
		>
			<ScrollProgressBar />
			<Navbar />
			<Hero />
			<Features />
			<About />
			<Testimonials />
			<CallToAction />
			<ScrollToTopButton />
			<Footer />
		</div>
	);
}
