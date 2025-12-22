import "boxicons/css/boxicons.min.css";

const Header = () => {
	// Simple Function - Toggle Mobile Menu
	const toggleMobileMenu = () => {
		// Get the mobile menu element
		const mobileMenu = document.getElementById("mobileMenu");
		// Check if the mobile menu is currently hidden
		if (mobileMenu.classList.contains("hidden")) {
			// If hidden, remove the 'hidden' class to show it
			mobileMenu.classList.remove("hidden");
		} else {
			// If visible, add the 'hidden' class to hide it
			mobileMenu.classList.add("hidden");
		}
	};

	return (
		<header className="flex justify-between items-center py-4 px-4 lg:px-20">
			<h1
				data-aos="fade-down"
				data-aos-easing="linear"
				data-aos-duration="1500"
				className="text-3xl md:text-4xl lg:text-5xl font-light m-0"
			>
				Header Component
			</h1>

			{/* Navigation Links */}
			<nav className="hidden md:flex items-center gap-12">
				<a
					data-aos="fade-down"
					data-aos-easing="linear"
					data-aos-duration="1000"
					className="text-base tracking-wider transition-colors hover:text-grey-300 z-50"
					href="#"
				>
					Company
				</a>
				<a
					data-aos="fade-down"
					data-aos-easing="linear"
					data-aos-duration="1500"
					className="text-base tracking-wider transition-colors hover:text-grey-300 z-50"
					href="#"
				>
					Features
				</a>
				<a
					data-aos="fade-down"
					data-aos-easing="linear"
					data-aos-duration="2000"
					className="text-base tracking-wider transition-colors hover:text-grey-300 z-50"
					href="#"
				>
					Resources
				</a>
				<a
					data-aos="fade-down"
					data-aos-easing="linear"
					data-aos-duration="2500"
					className="text-base tracking-wider transition-colors hover:text-grey-300 z-50"
					href="#"
				>
					Documentation
				</a>
			</nav>
			<button className="hidden md:block bg-[#a7a7a7] text-black py-3 px-8 rounded-full border-none font-medium transition-all duration-500 hover:bg-white curosor-pointer z-50">
				Sign-In
			</button>

			{/* Mobile Menu Icon in small screens */}
			<button onClick={toggleMobileMenu} className="md:hidden text-3xl z-50">
				<i class="bx bx-menu-alt-right"></i>
			</button>

			{/* Mobile Menu Overlay (hidden by default) */}
			<div
				className="hidden fixed top-16 bottom-0 left-0 right-0 p-5 md:hidden z-40 bg-black opacity-70 backdrop:blur-md"
				id="mobileMenu"
			>
				<nav className="flex flex-col gap-6 items-center">
					<a
						className="text-base tracking-wider transition-colors hover:text-grey-300 z-50"
						href="#"
					>
						Company
					</a>
					<a
						className="text-base tracking-wider transition-colors hover:text-grey-300 z-50"
						href="#"
					>
						Features
					</a>
					<a
						className="text-base tracking-wider transition-colors hover:text-grey-300 z-50"
						href="#"
					>
						Resources
					</a>
					<a
						className="text-base tracking-wider transition-colors hover:text-grey-300 z-50"
						href="#"
					>
						Documentation
					</a>
				</nav>
			</div>
		</header>
	);
};

export default Header;
