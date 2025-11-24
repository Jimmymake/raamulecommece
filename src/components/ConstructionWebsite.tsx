import { ReactNode, useState } from 'react';
import logo from '../images/logo.png';
import heroBackground from '../images/img6.jpg';
import {
  ArrowRight,
  Building2,
  CheckCircle,
  Mail,
  MapPin,
  Phone,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react';

const ConstructionWebsite = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'services' | 'contact'>('home');

  const NavBar = () => (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            {/* <Building2 className="w-8 h-8 text-orange-500" /> */}
            <img src={logo} alt="Raamul International logo" className="w-25 h-20 object-contain" />
            <span className="text-xl font-bold">Raamul International</span>
          </div>
          <div className="flex gap-6">
            {['home', 'about', 'services', 'contact'].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page as typeof currentPage)}
                className={`capitalize font-medium transition-colors ${currentPage === page
                  ? 'text-orange-500'
                  : 'text-white hover:text-orange-400'
                  }`}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );

  const HomePage = () => (
    <div>
      {/* Hero Section */}
      <div
        className="relative text-white py-32 px-4 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(15,23,42,0.9), rgba(148,55,11,0.65)), url(${heroBackground})`,
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Leading Industrial Mineral Solutions
            </h1>
            <p className="text-xl mb-8 text-gray-300">
              Premier surface mining operations and supplier of high-quality gypsum, limestone, and industrial minerals across East Africa
            </p>
            <button
              onClick={() => setCurrentPage('contact')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>


        
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      
      
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
            <div className="text-4xl font-bold text-orange-600 mb-2">7,000+</div>
            <div className="text-gray-700 font-medium">Acres of Reserves</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl">
            <div className="text-4xl font-bold text-slate-700 mb-2">89-93%</div>
            <div className="text-gray-700 font-medium">Gypsum Purity</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
            <div className="text-4xl font-bold text-orange-600 mb-2">10+</div>
            <div className="text-gray-700 font-medium">Years Experience</div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<CheckCircle className="w-12 h-12 text-orange-500" />}
              title="Quality Assured"
              description="Premium industrial minerals with purity levels of 89-93%, rigorously tested for consistency"
            />
            <FeatureCard
              icon={<Wrench className="w-12 h-12 text-orange-500" />}
              title="Advanced Technology"
              description="State-of-the-art mining equipment and wireless tracking systems for safety and efficiency"
            />
            <FeatureCard
              icon={<TrendingUp className="w-12 h-12 text-orange-500" />}
              title="Sustainable Growth"
              description="Environmentally responsible operations focused on long-term sustainable development"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-12 text-slate-900">About Raamul International</h1>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-orange-600">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We strengthen our commitment towards our clients, society, and the environment, contributing to the development of industrial building materials to achieve a vision that enriches the building experience of end-users.
            </p>

            <h2 className="text-2xl font-bold mb-4 text-orange-600">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              To be the pioneer surface mining operations and supplier of industrial mineral materials, transforming resources into modern and environmentally responsible products.
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-orange-900 text-white p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-4">Company Motto</h2>
            <p className="text-lg italic mb-6">
              "We must ensure that sustainable company development is financially sustainable"
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-gray-300">Konza, Machakos County, Kenya</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Reserves</p>
                  <p className="text-gray-300">Over 7,000 acres of proven gypsum deposits</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-6 text-slate-900">Management Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'John Mutuku Mbindyo', role: 'Chairman' },
              { name: 'Cosmas Ndeti', role: 'Field Manager' },
              { name: 'Simon Mwania', role: 'Operations & Finance Manager' },
              { name: 'Joseph Nzioka', role: 'Plant & Mine Manager' },
              { name: 'Charles Mwereza', role: 'Human Resources' },
              { name: 'Njoki Muthuri', role: 'Business Development' },
            ].map((member, idx) => (
              <div key={idx} className="bg-white p-4 rounded-lg border-l-4 border-orange-500">
                <p className="font-semibold text-slate-900">{member.name}</p>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const ServicesPage = () => (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-12 text-slate-900">Our Services & Products</h1>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <ServiceCard
            title="Gypsum Rock Lumps"
            description="High-purity gypsum ore (89-93% purity) suitable for cement production, wallboard manufacturing, and industrial applications"
            features={['Premium quality', 'Consistent supply', 'Proven reserves']}
          />
          <ServiceCard
            title="Limestone Ore"
            description="Quality limestone for cement manufacturing, construction aggregates, and industrial mineral applications"
            features={['Large deposits', 'Selective mining', 'Quality testing']}
          />
          <ServiceCard
            title="Iron Ore"
            description="Industrial-grade iron ore extracted using advanced surface mining techniques"
            features={['Efficient extraction', 'Quality assurance', 'Reliable delivery']}
          />
          <ServiceCard
            title="Bauxite Ore"
            description="High-grade bauxite ore for aluminum production and industrial manufacturing"
            features={['Export quality', 'Sustainable mining', 'Local & export markets']}
          />
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-orange-600">Future Expansion Plans</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
              <span>Gypsum powder production line with 24/7 operations</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
              <span>Gypsum wallboards manufacturing facility (160 tonnes/hour capacity)</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
              <span>Dental gypsum products and soil conditioners</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-12 text-slate-900">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6 text-orange-600">Get In Touch</h2>
            <p className="text-gray-700 mb-8">
              Ready to discuss your industrial mineral needs? Contact us today for high-quality products and reliable service.
            </p>

            <div className="space-y-6">
              <ContactInfo
                icon={<Phone className="w-6 h-6 text-orange-500" />}
                title="Phone"
                info="+254 739 567 904"
              />
              <ContactInfo
                icon={<Mail className="w-6 h-6 text-orange-500" />}
                title="Email"
                info="ramulramul2023@gmail.com"
              />
              <ContactInfo
                icon={<MapPin className="w-6 h-6 text-orange-500" />}
                title="Address"
                info="Wuyi Plaza, Block A, Suite A6, Galana Road, Kilimani, Nairobi"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-orange-900 text-white p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <textarea
                placeholder="Your Message"
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                onClick={(e) => {
                  e.preventDefault();
                  alert('Message sent! We will contact you soon.');
                }}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const FeatureCard = ({ icon, title, description }: FeatureCardProps) => (
    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );

  const ServiceCard = ({ title, description, features }: ServiceCardProps) => (
    <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-orange-500">
      <h3 className="text-2xl font-bold mb-4 text-slate-900">{title}</h3>
      <p className="text-gray-700 mb-6">{description}</p>
      <ul className="space-y-2">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-center gap-2 text-gray-600">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  const ContactInfo = ({ icon, title, info }: ContactInfoProps) => (
    <div className="flex items-start gap-4">
      <div className="bg-orange-50 p-3 rounded-lg">{icon}</div>
      <div>
        <p className="font-semibold text-slate-900">{title}</p>
        <p className="text-gray-600">{info}</p>
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Raamul International logo" className="w-25 h-20 object-contain" />
              {/* <Building2 className="w-8 h-8 text-orange-500" /> */}
              <span className="text-xl font-bold">Raamul International</span>
            </div>
            <p className="text-gray-400">
              Leading supplier of industrial minerals across East Africa
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => setCurrentPage('home')} className="hover:text-orange-500">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('about')} className="hover:text-orange-500">
                  About
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('services')} className="hover:text-orange-500">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-orange-500">
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>+254 739 567 904</li>
              <li>ramulramul2023@gmail.com</li>
              <li>Nairobi, Kenya</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Raamul International Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'services' && <ServicesPage />}
      {currentPage === 'contact' && <ContactPage />}
      <Footer />
    </div>
  );
};

export default ConstructionWebsite;

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
}

interface ContactInfoProps {
  icon: ReactNode;
  title: string;
  info: string;
}
