import { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight,
  Menu,
  X,
  Target,
  Eye,
  Award,
  Stethoscope,
  Laptop,
  Briefcase,
  Heart,
  Calculator,
  Languages,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'departments', 'admissions', 'fees', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'departments', label: 'Departments' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'fees', label: 'Fees' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Kente-inspired top border */}
      <div className="kente-border fixed top-0 left-0 right-0 z-[60]" />

      {/* Navigation */}
      <nav 
        className={`fixed top-1.5 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/98 backdrop-blur-md shadow-xl py-2' 
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => scrollToSection('home')}
            >
              <div className="relative">
                <img 
                  src="/images/logo.jpg" 
                  alt="CTMTI Logo" 
                  className="h-14 w-auto rounded-lg shadow-md group-hover:shadow-lg transition-shadow"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gold rounded-full border-2 border-white" />
              </div>
              <div className={`hidden md:block transition-colors ${isScrolled ? 'text-maroon' : 'text-white'}`}>
                <p className="text-xs font-bold leading-tight tracking-wide">CENNET TECHNOLOGY</p>
                <p className="text-xs font-bold leading-tight tracking-wide">& MANAGEMENT</p>
                <p className="text-xs font-bold leading-tight tracking-wide">TRAINING INSTITUTE</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`nav-link text-sm font-semibold transition-all duration-300 ${
                    isScrolled 
                      ? activeSection === link.id ? 'text-maroon' : 'text-gray-700 hover:text-maroon'
                      : activeSection === link.id ? 'text-gold' : 'text-white hover:text-gold'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')}
                className="btn-african bg-maroon text-gold hover:bg-maroon/90 border-2 border-gold/50 hover:border-gold font-bold px-6"
              >
                Apply Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className={`h-6 w-6 ${isScrolled ? 'text-maroon' : 'text-white'}`} />
              ) : (
                <Menu className={`h-6 w-6 ${isScrolled ? 'text-maroon' : 'text-white'}`} />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 bg-white rounded-xl shadow-2xl p-4 border-2 border-gold/20 animate-fade-in-up">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left py-3 px-4 text-maroon hover:bg-cream rounded-lg transition-colors font-medium"
                >
                  {link.label}
                </button>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')}
                className="w-full mt-4 bg-maroon text-gold hover:bg-maroon/90 font-bold"
              >
                Apply Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/images/hero-graduation-african.jpg)' }}
        />
        <div className="absolute inset-0 hero-overlay" />
        
        {/* African pattern overlay */}
        <div className="absolute inset-0 african-pattern-1 opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10 pt-24">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-1 w-12 bg-gold rounded-full" />
              <Badge className="bg-gold text-maroon font-bold px-4 py-1.5 text-sm border-2 border-gold">
                <Sparkles className="w-4 h-4 mr-2" />
                Excellence in African Education
              </Badge>
              <div className="h-1 w-12 bg-gold rounded-full" />
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight heading-african">
              Cennet Technology<br />
              <span className="text-gold">& Management</span><br />
              Training Institute
            </h1>
            
            <p className="text-2xl text-gold mb-2 italic font-medium subheading-african">
              "Sanctify Them in the Truth"
            </p>
            
            <p className="text-lg text-white/90 mb-8 max-w-xl leading-relaxed">
              Empowering Africa's future leaders through transformative education. 
              Join Kenya's premier institute for Technology, Health Sciences, Business, and Languages.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg"
                onClick={() => scrollToSection('departments')}
                className="btn-african bg-gold text-maroon hover:bg-gold/90 font-bold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
              >
                Explore Courses
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('contact')}
                className="border-2 border-gold text-gold hover:bg-gold hover:text-maroon font-bold px-8 py-6 text-lg transition-all"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-14 border-2 border-gold rounded-full flex justify-center bg-maroon/50 backdrop-blur-sm">
            <div className="w-1.5 h-4 bg-gold rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 mud-cloth-pattern relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-0.5 w-16 bg-maroon rounded-full" />
              <Badge className="badge-african px-6 py-2 text-sm">About Us</Badge>
              <div className="h-0.5 w-16 bg-maroon rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-maroon mb-4 heading-african">
              Shaping Africa's Tomorrow
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              CTMTI is committed to providing quality African education that transforms lives 
              and builds professional excellence across the continent.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Vision */}
            <Card className="course-card border-gold/30 corner-accent bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-maroon to-maroon/80 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Eye className="w-10 h-10 text-gold" />
                </div>
                <CardTitle className="text-maroon text-2xl heading-african">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center leading-relaxed">
                  To be a leading African educational institution recognized globally for its 
                  contribution to knowledge advancement, skill development and societal 
                  transformation through cutting-edge research.
                </p>
              </CardContent>
            </Card>

            {/* Mission */}
            <Card className="course-card border-gold/30 corner-accent bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-maroon to-maroon/80 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Target className="w-10 h-10 text-gold" />
                </div>
                <CardTitle className="text-maroon text-2xl heading-african">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center leading-relaxed">
                  To nurture future-ready African professionals by providing transformative education, 
                  fostering a culture of innovation, and building a community driven by 
                  excellence and integrity.
                </p>
              </CardContent>
            </Card>

            {/* Core Values */}
            <Card className="course-card border-gold/30 corner-accent bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-maroon to-maroon/80 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Award className="w-10 h-10 text-gold" />
                </div>
                <CardTitle className="text-maroon text-2xl heading-african">Core Values</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap justify-center gap-2">
                  {['Integrity', 'Professionalism', 'Excellence', 'Innovation', 'Ubuntu'].map((value) => (
                    <Badge key={value} className="bg-maroon/10 text-maroon border border-maroon/20 px-3 py-1">
                      {value}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
            {[
              { number: '5+', label: 'Departments' },
              { number: '50+', label: 'Courses' },
              { number: '50+', label: 'Students' },
              { number: '95%', label: 'Success Rate' },
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg border border-gold/20">
                <p className="text-5xl font-bold stat-number mb-2">{stat.number}</p>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section id="departments" className="py-24 bg-white relative">
        <div className="african-pattern-2 absolute inset-0 opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-0.5 w-16 bg-maroon rounded-full" />
              <Badge className="badge-african px-6 py-2 text-sm">Academic Programs</Badge>
              <div className="h-0.5 w-16 bg-maroon rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-maroon mb-4 heading-african">
              Our Departments
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Explore our diverse range of programs designed to equip African students with 
              the skills needed for today's competitive job market.
            </p>
          </div>

          <Tabs defaultValue="health" className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-3 mb-10 bg-transparent">
              {[
                { id: 'health', label: 'Health Sciences', icon: Stethoscope },
                { id: 'computer', label: 'Computer Science', icon: Laptop },
                { id: 'business', label: 'Business', icon: Briefcase },
                { id: 'social', label: 'Social Sciences', icon: Heart },
                { id: 'languages', label: 'Languages', icon: Languages },
                { id: 'professional', label: 'Professional', icon: Award },
              ].map((dept) => (
                <TabsTrigger 
                  key={dept.id}
                  value={dept.id}
                  className="african-tab px-5 py-3 rounded-full border-2 border-maroon/20 text-maroon font-semibold hover:border-maroon/40 data-[state=active]:border-maroon"
                >
                  <dept.icon className="w-4 h-4 mr-2" />
                  {dept.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Health Sciences */}
            <TabsContent value="health">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="african-frame">
                  <img 
                    src="/images/nursing-african.jpg" 
                    alt="Health Sciences" 
                    className="rounded-lg w-full h-72 object-cover shadow-xl"
                  />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-maroon mb-4 heading-african">Health Sciences Department</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Comprehensive healthcare training programs preparing African students for 
                    rewarding careers in the medical field. Our programs are accredited by 
                    Kenya's leading health bodies.
                  </p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div>
                  <h4 className="font-bold text-maroon text-lg mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-gold" />
                    Diploma Programs
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Kenya Registered Community Health Nursing (KRCHN)', duration: '3.5 Years', fee: '130,000/year' },
                      { name: 'Community Health', duration: '3 Years', fee: '119,000/year' },
                      { name: 'Clinical Nutrition & Dietetics (KNDI Accredited)', duration: '3 Years', fee: '103,200/year' },
                      { name: 'Peri-Operative Theatre Technology', duration: '3 Years', fee: '148,000/year' },
                      { name: 'Medical Social Work', duration: '3 Years', fee: '61,900/year' },
                      { name: 'Patient Care Giver', duration: '2 Years', fee: '116,000/year' },
                    ].map((course, idx) => (
                      <Card key={idx} className="border-gold/20 hover:border-gold/50 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-maroon">{course.name}</p>
                              <p className="text-sm text-gray-500">{course.duration}</p>
                            </div>
                            <Badge className="bg-gold text-maroon whitespace-nowrap">{course.fee}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-maroon text-lg mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-gold" />
                    Certificate Programs
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Clinical Nutrition & Dietetics', duration: '2 Years', fee: '95,200/year' },
                      { name: 'Social Medical Work', duration: '1 Year', fee: '58,800' },
                      { name: 'Peri-Operative Theatre Technology', duration: '1 Year', fee: '115,000' },
                      { name: 'Community Health Assistant', duration: '2 Years', fee: '90,000/year' },
                      { name: 'Emergency Medical Technician', duration: '1 Year', fee: '79,500' },
                      { name: 'Patient Care Giver', duration: '1 Year', fee: '130,000' },
                    ].map((course, idx) => (
                      <Card key={idx} className="border-gold/20 hover:border-gold/50 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-maroon">{course.name}</p>
                              <p className="text-sm text-gray-500">{course.duration}</p>
                            </div>
                            <Badge className="bg-gold text-maroon whitespace-nowrap">{course.fee}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Computer Science */}
            <TabsContent value="computer">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="african-frame">
                  <img 
                    src="/images/tech-african.jpg" 
                    alt="Computer Science" 
                    className="rounded-lg w-full h-72 object-cover shadow-xl"
                  />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-maroon mb-4 heading-african">Computer Science & Informatics</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Cutting-edge technology programs preparing African students for the digital future. 
                    From AI to Cyber Security, we equip you with in-demand tech skills.
                  </p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div>
                  <h4 className="font-bold text-maroon text-lg mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-gold" />
                    Diploma Programs
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Information Technology', duration: '3 Years', fee: '36,850/sem' },
                      { name: 'Computer Science', duration: '3 Years', fee: '36,850/sem' },
                      { name: 'Artificial Intelligence & Data Science', duration: '3 Years', fee: '36,850/sem' },
                      { name: 'Library & Information Science', duration: '3 Years', fee: '36,850/sem' },
                      { name: 'Records & Archives Management', duration: '3 Years', fee: '36,850/sem' },
                    ].map((course, idx) => (
                      <Card key={idx} className="border-gold/20 hover:border-gold/50 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-maroon">{course.name}</p>
                              <p className="text-sm text-gray-500">{course.duration} • CDACC/KNEC</p>
                            </div>
                            <Badge className="bg-gold text-maroon">{course.fee}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-maroon text-lg mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-gold" />
                    Certificate Programs
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Information Communication Technology', duration: '2 Years', fee: '36,850/sem' },
                      { name: 'Cyber Security', duration: '2 Years', fee: '36,850/sem' },
                      { name: 'Records & Archive Management', duration: '2 Years', fee: '36,850/sem' },
                      { name: 'ICDL (International Digital Literacy)', duration: '3 Months', fee: '22,250' },
                    ].map((course, idx) => (
                      <Card key={idx} className="border-gold/20 hover:border-gold/50 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-maroon">{course.name}</p>
                              <p className="text-sm text-gray-500">{course.duration}</p>
                            </div>
                            <Badge className="bg-gold text-maroon">{course.fee}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Business */}
            <TabsContent value="business">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="african-frame">
                  <img 
                    src="/images/business-african.jpg" 
                    alt="Business Studies" 
                    className="rounded-lg w-full h-72 object-cover shadow-xl"
                  />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-maroon mb-4 heading-african">Business Studies Department</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Comprehensive business education for Africa's future corporate leaders and entrepreneurs. 
                    Build the skills to drive economic growth across the continent.
                  </p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div>
                  <h4 className="font-bold text-maroon text-lg mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-gold" />
                    Diploma Programs
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Business Management', duration: '3 Years', fee: '30,650/sem' },
                      { name: 'Human Resource Management', duration: '3 Years', fee: '30,650/sem' },
                      { name: 'Sales & Marketing', duration: '3 Years', fee: '30,650/sem' },
                      { name: 'Business Intelligence & Analytics', duration: '3 Years', fee: '30,650/sem' },
                      { name: 'Accounting & Finance', duration: '3 Years', fee: '30,650/sem' },
                      { name: 'Supply Chain Management', duration: '3 Years', fee: '30,650/sem' },
                    ].map((course, idx) => (
                      <Card key={idx} className="border-gold/20 hover:border-gold/50 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-maroon">{course.name}</p>
                              <p className="text-sm text-gray-500">{course.duration} • CDACC/KNEC</p>
                            </div>
                            <Badge className="bg-gold text-maroon">{course.fee}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-maroon text-lg mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-gold" />
                    Certificate Programs
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Business Management', duration: '1 Year', fee: '24,158/sem' },
                      { name: 'Human Resource Management', duration: '1 Year', fee: '24,158/sem' },
                      { name: 'Sales & Marketing', duration: '1 Year', fee: '24,158/sem' },
                      { name: 'Accounting & Finance', duration: '1 Year', fee: '24,158/sem' },
                    ].map((course, idx) => (
                      <Card key={idx} className="border-gold/20 hover:border-gold/50 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-maroon">{course.name}</p>
                              <p className="text-sm text-gray-500">{course.duration}</p>
                            </div>
                            <Badge className="bg-gold text-maroon">{course.fee}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Social Sciences */}
            <TabsContent value="social">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="african-frame">
                  <img 
                    src="/images/students-african.jpg" 
                    alt="Social Sciences" 
                    className="rounded-lg w-full h-72 object-cover shadow-xl"
                  />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-maroon mb-4 heading-african">Social Sciences Department</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Programs focused on community development, social work, and public service 
                    to build stronger African communities.
                  </p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div>
                  <h4 className="font-bold text-maroon text-lg mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-gold" />
                    Diploma Programs
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Social Work & Community Development', duration: '3 Years', fee: '24,158/sem' },
                      { name: 'Community Development', duration: '3 Years', fee: '24,158/sem' },
                      { name: 'Public Administration', duration: '3 Years', fee: '24,158/sem' },
                      { name: 'Counselling Psychology', duration: '3 Years', fee: '24,158/sem' },
                    ].map((course, idx) => (
                      <Card key={idx} className="border-gold/20 hover:border-gold/50 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-maroon">{course.name}</p>
                              <p className="text-sm text-gray-500">{course.duration} • CDACC/KNEC</p>
                            </div>
                            <Badge className="bg-gold text-maroon">{course.fee}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-maroon text-lg mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-gold" />
                    Certificate Programs
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Social Work & Community Development', duration: '1 Year', fee: '24,158/sem' },
                      { name: 'Public Administration', duration: '1 Year', fee: '24,158/sem' },
                      { name: 'Counselling Psychology', duration: '1 Year', fee: '24,158/sem' },
                    ].map((course, idx) => (
                      <Card key={idx} className="border-gold/20 hover:border-gold/50 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-maroon">{course.name}</p>
                              <p className="text-sm text-gray-500">{course.duration}</p>
                            </div>
                            <Badge className="bg-gold text-maroon">{course.fee}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Languages */}
            <TabsContent value="languages">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="african-frame">
                  <img 
                    src="/images/languages-african.jpg" 
                    alt="Languages" 
                    className="rounded-lg w-full h-72 object-cover shadow-xl"
                  />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-maroon mb-4 heading-african">Languages Department</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Master international languages and open doors to global opportunities. 
                    From German for work abroad to Kenya Sign Language for inclusive communication.
                  </p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div>
                  <h4 className="font-bold text-maroon text-lg mb-4 flex items-center gap-2">
                    <Languages className="w-5 h-5 text-gold" />
                    German Language (Goethe Standard)
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: 'A1 (Beginner)', duration: '8 Weeks', fee: '35,000' },
                      { name: 'A2 (Elementary)', duration: '8 Weeks', fee: '35,000' },
                      { name: 'B1 (Intermediate)', duration: '8 Weeks', fee: '35,000' },
                      { name: 'B2 (Upper Intermediate)', duration: '16 Weeks', fee: '70,000' },
                    ].map((course, idx) => (
                      <Card key={idx} className="border-gold/20 hover:border-gold/50 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-maroon">{course.name}</p>
                              <p className="text-sm text-gray-500">{course.duration} • 20 hrs/week</p>
                            </div>
                            <Badge className="bg-gold text-maroon">{course.fee}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-maroon text-lg mb-4 flex items-center gap-2">
                    <Languages className="w-5 h-5 text-gold" />
                    French Language (CEFR Standard)
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: 'A1 (Modules 1-2)', duration: '3 Months', fee: '22,800' },
                      { name: 'A2 (Modules 3-4)', duration: '3 Months', fee: '22,800' },
                      { name: 'B1 (Modules 5-6)', duration: '4 Months', fee: '22,800' },
                      { name: 'B2 (Modules 7-9)', duration: '5 Months', fee: '22,800' },
                      { name: 'C1 (Modules 10-12)', duration: '6 Months', fee: '31,350' },
                      { name: 'C2 (Modules 13-15)', duration: '6 Months', fee: '31,350' },
                    ].map((course, idx) => (
                      <Card key={idx} className="border-gold/20 hover:border-gold/50 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-maroon">{course.name}</p>
                              <p className="text-sm text-gray-500">{course.duration}</p>
                            </div>
                            <Badge className="bg-gold text-maroon">{course.fee}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  
                  <Card className="border-gold/20 mt-4 bg-maroon/5">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-maroon">Kenya Sign Language (KSL)</p>
                          <p className="text-sm text-gray-500">3 Months (72 hours) • Mon/Wed/Fri</p>
                          <p className="text-sm text-gray-500">Certificate by Institute of Sign Language (ISL)</p>
                        </div>
                        <Badge className="bg-gold text-maroon">30,000</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Professional Courses */}
            <TabsContent value="professional">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="african-frame">
                  <img 
                    src="/images/professional-african.jpg" 
                    alt="Professional Courses" 
                    className="rounded-lg w-full h-72 object-cover shadow-xl"
                  />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-maroon mb-4 heading-african">Professional Courses (KASNEB)</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Professional certification courses for career advancement. 
                    Recognized by Kenya's leading professional bodies.
                  </p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                {[
                  { name: 'KASNEB ATD (Levels 1, 2, 3)', duration: '1 Year', fee: '6,000/unit' },
                  { name: 'KASNEB CAMS', duration: '6 Months', fee: '6,000/unit' },
                  { name: 'KASNEB CPA Foundation', duration: '1 Year', fee: '7,000/unit' },
                  { name: 'KASNEB CPA Intermediate', duration: '1 Year', fee: '7,000/unit' },
                  { name: 'KASNEB CPA Advanced', duration: '1 Year', fee: '8,000/unit' },
                ].map((course, idx) => (
                  <Card key={idx} className="border-gold/20 hover:border-gold/50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-maroon">{course.name}</p>
                          <p className="text-sm text-gray-500">{course.duration} • KASNEB</p>
                        </div>
                        <Badge className="bg-gold text-maroon">{course.fee}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Admissions Section */}
      <section id="admissions" className="py-24 mud-cloth-pattern relative">
        <div className="african-pattern-3 absolute inset-0 opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-0.5 w-16 bg-maroon rounded-full" />
              <Badge className="badge-african px-6 py-2 text-sm">Admissions</Badge>
              <div className="h-0.5 w-16 bg-maroon rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-maroon mb-4 heading-african">
              Admission Requirements
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Start your journey with CTMTI. Here's what you need to join our programs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Diploma Requirements */}
            <Card className="border-gold/30 corner-accent bg-white/90 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-maroon to-maroon/90 rounded-t-lg">
                <CardTitle className="text-gold flex items-center gap-3 text-xl">
                  <GraduationCap className="w-7 h-7" />
                  Diploma Programs
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-4">
                  {[
                    'KCPE certificate or Result Slip',
                    'KCSE certificate or Result Slip (Minimum C- for most programs)',
                    'National ID (Both Sides)',
                    'Birth Certificate',
                    'Admission fees Kshs 1,000/=',
                    'Admission letter',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <ChevronRight className="w-4 h-4 text-maroon" />
                      </div>
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 p-5 bg-maroon/5 rounded-xl border-l-4 border-maroon">
                  <p className="text-sm text-maroon font-bold mb-2">Health Programs Additional Requirements:</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• KRCHN: KCSE C plain with C in Biology, C in English/Kiswahili, C- in Maths/Physics/Chemistry</li>
                    <li>• Community Health: KCSE C- with C- in Biology and D+ in Chemistry</li>
                    <li>• Clinical Nutrition: KCSE C- or Certificate in Nutrition</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Certificate Requirements */}
            <Card className="border-gold/30 corner-accent bg-white/90 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-gold to-gold/90 rounded-t-lg">
                <CardTitle className="text-maroon flex items-center gap-3 text-xl">
                  <BookOpen className="w-7 h-7" />
                  Certificate Programs
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-4">
                  {[
                    'KCPE certificate or Result Slip',
                    'KCSE certificate or Result Slip (Minimum D or D+ depending on program)',
                    'National ID (Both Sides)',
                    'Birth Certificate',
                    'Admission fees Kshs 1,000/=',
                    'Admission letter',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-maroon rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <ChevronRight className="w-4 h-4 text-gold" />
                      </div>
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 p-5 bg-gold/10 rounded-xl border-l-4 border-gold">
                  <p className="text-sm text-maroon font-bold mb-2">Intake Periods:</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {['January', 'May', 'September'].map((month) => (
                      <Badge key={month} className="bg-maroon text-gold">{month} Intake</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fees Section */}
      <section id="fees" className="py-24 bg-white relative">
        <div className="african-pattern-2 absolute inset-0 opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-0.5 w-16 bg-maroon rounded-full" />
              <Badge className="badge-african px-6 py-2 text-sm">Fees Structure</Badge>
              <div className="h-0.5 w-16 bg-maroon rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-maroon mb-4 heading-african">
              Statutory Fees
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Transparent fee structure for all our programs.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="border-gold/30 shadow-2xl">
              <CardHeader className="bg-gradient-to-r from-maroon via-maroon to-maroon/90 rounded-t-lg">
                <CardTitle className="text-gold text-center text-2xl">One-Time Mandatory Fees</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-4">
                  {[
                    { item: 'Application Fee', amount: '1,000/-' },
                    { item: 'Admission Fee', amount: '1,000/-' },
                    { item: 'Student ID', amount: '500/-' },
                    { item: 'Caution Money (Refundable)', amount: '2,000/-' },
                    { item: 'Library Fee', amount: '2,000/-' },
                    { item: 'Skills Lab', amount: '3,000/-' },
                    { item: 'Computer Lab', amount: '3,000/-' },
                    { item: 'Medical Fee', amount: '2,000/-' },
                  ].map((fee, idx) => (
                    <div key={idx} className="flex justify-between items-center py-3 border-b border-gold/10 hover:bg-cream/50 px-4 rounded-lg transition-colors">
                      <span className="text-gray-700 font-medium">{fee.item}</span>
                      <span className="font-bold text-maroon text-lg">Kshs {fee.amount}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center py-4 bg-gradient-to-r from-maroon to-maroon/90 rounded-xl px-6 mt-6">
                    <span className="font-bold text-gold text-lg">Total One-Time Fees</span>
                    <span className="font-bold text-gold text-xl">Kshs 14,500/-</span>
                  </div>
                </div>

                <Separator className="my-8" />

                <div className="bg-gradient-to-br from-gold/20 to-gold/5 p-6 rounded-xl border-2 border-gold/30">
                  <h4 className="font-bold text-maroon mb-3 flex items-center gap-2 text-lg">
                    <Calculator className="w-6 h-6" />
                    Payment Method
                  </h4>
                  <div className="bg-white p-5 rounded-lg shadow-inner">
                    <p className="text-gray-700">
                      <span className="font-bold text-maroon text-lg">LIPA NA M-PESA</span>
                    </p>
                    <div className="grid grid-cols-2 gap-4 mt-3">
                      <div>
                        <p className="text-sm text-gray-500">Pay Bill Number</p>
                        <p className="font-bold text-maroon text-xl">400222</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Account Number</p>
                        <p className="font-bold text-maroon">891350# Your Name</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-maroon relative overflow-hidden">
        {/* African pattern overlay */}
        <div className="absolute inset-0 african-pattern-1 opacity-10" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-0.5 w-16 bg-gold rounded-full" />
              <Badge className="bg-gold text-maroon px-6 py-2 text-sm font-bold">Contact Us</Badge>
              <div className="h-0.5 w-16 bg-gold rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 heading-african">
              Get In Touch
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto text-lg">
              Ready to start your educational journey? Contact us today for more information.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Phone */}
            <Card className="contact-card">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-5 animate-pulse-gold">
                  <Phone className="w-8 h-8 text-maroon" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-gold">Phone</h3>
                <p className="text-white/90 text-lg">0720 018 497</p>
              </CardContent>
            </Card>

            {/* Email */}
            <Card className="contact-card">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-5 animate-pulse-gold">
                  <Mail className="w-8 h-8 text-maroon" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-gold">Email</h3>
                <p className="text-white/90 text-lg">cennetinstitute@gmail.com</p>
              </CardContent>
            </Card>

            {/* Address */}
            <Card className="contact-card">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-5 animate-pulse-gold">
                  <MapPin className="w-8 h-8 text-maroon" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-gold">Location</h3>
                <p className="text-white/90">
                  Nyamira Town<br />
                  Nyamira Professional Centre<br />
                  Next to Post Bank<br />
                  P.O. Box 158-40500, Nyamira
                </p>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="text-center mt-14">
            <Button 
              size="lg"
              className="btn-african bg-gold text-maroon hover:bg-gold/90 font-bold px-10 py-7 text-xl shadow-2xl hover:shadow-gold/30"
              onClick={() => window.open('mailto:cennetinstitute@gmail.com', '_blank')}
            >
              <Mail className="mr-3 h-6 w-6" />
              Send Us an Email
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="african-footer py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <img 
                src="/images/logo.jpg" 
                alt="CTMTI Logo" 
                className="h-16 w-auto rounded-lg shadow-md"
              />
              <div className="text-white/90">
                <p className="font-bold text-lg">Cennet Technology & Management</p>
                <p className="text-gold font-semibold">Training Institute</p>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-white/70">&copy; {new Date().getFullYear()} CTMTI. All rights reserved.</p>
              <p className="text-gold italic mt-2 text-lg font-medium">"Sanctify Them in the Truth"</p>
            </div>
          </div>
          
          {/* Bottom kente stripe */}
          <div className="kente-border mt-8" />
        </div>
      </footer>
    </div>
  );
}

export default App;
