import { Link } from 'react-router-dom';

const Header = () => {
    
    const navLinks = [
        { name: 'About Us', path: '/' }, 
        { name: 'Onboarding', path: '/' },
        { name: 'FAQ', path: '/faq' }, 
        { name: 'Testimonials', path: '/faq' } 
    ];

    return (
        <header className="py-6 px-4 md:px-16">
            <div className="flex flex-col items-center">
                
                <Link to="/">
                    <h1 className="font-display text-4xl text-primary font-bold tracking-[0.2em] mb-6">
                        AMRUTAM
                    </h1>
                </Link>

                <nav className=" md:flex space-x-4 md:space-x-12">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="text-[#474747] text-lg hover:text-primary transition-colors font-medium"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Header;
