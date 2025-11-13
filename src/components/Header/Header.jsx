import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { name: "Home", href: "/" },
        { name: "Services", href: "#Services" },
        { name: "About", href: "#About" },
        { name: "Contact", href: "#ContactSection" },
    ];

    return (
        <header className="fixed top-0 start-0 end-0 z-3 bg-white bg-opacity-95 backdrop-blur-sm border-bottom border-gray-200 w-100 StickTop">
            <div className="container px-4 px-sm-6 px-lg-8">
                <div className="d-flex align-items-center justify-content-between" style={{ height: "4rem" }}>

                    {/* Logo */}
                    <div className="d-flex align-items-center gap-2">
                        <div className="primary-gradient rounded d-flex align-items-center justify-content-center" style={{ width: "32px", height: "32px" }}>
                            <Globe color="black" size={25} />
                        </div>
                        <span className="fs-5 fw-bold text-dark">
                            Sky<span className="text-gradient">Bridge</span> Global
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="d-none d-md-flex align-items-center gap-4">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="text-muted text-decoration-none"
                            >
                                {item.name}
                            </a>
                        ))}
                        <button className="btn btn-primary btn-sm">Get Quote</button>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="btn btn-sm btn-outline-secondary d-md-none"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle navigation"
                    >
                        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>

                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="pt-3 pb-3 border-top border-gray-200">
                        <nav className="d-flex flex-column gap-3">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="text-muted text-decoration-none"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </a>
                            ))}
                            <button className="btn btn-primary btn-sm align-self-start">
                                Get Quote
                            </button>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
 