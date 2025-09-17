import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Twitter,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Sparkles,
} from 'lucide-react';

export default function Footer() {
  const footerSections = [
    {
      title: 'Product',
      links: [
        { name: 'Form Builder', href: '#builder' },
        { name: 'Templates', href: '#templates' },
        { name: 'Form Analytics', href: '/analytics' },
        { name: 'Integrations', href: '/integrations' },
        { name: 'API Access', href: '/api' },
        { name: 'Documentation', href: '/docs' },
      ],
    },
    {
      title: 'Solutions',
      links: [
        { name: 'Lead Generation', href: '#leads' },
        { name: 'Surveys', href: '/surveys' },
        { name: 'Customer Feedback', href: '/feedback' },
        { name: 'Registration Forms', href: '/registration' },
        { name: 'Payment Forms', href: '/payments' },
        { name: 'Enterprise', href: '/enterprise' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Help Center', href: '/help' },
        { name: 'Developer Hub', href: '/developers' },
        { name: 'Form Templates', href: '/templates' },
        { name: 'Success Stories', href: '/stories' },
        { name: 'Form Best Practices', href: '/best-practices' },
        { name: 'System Status', href: '/status' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About FormBuilder', href: '/about' },
        { name: 'Security', href: '/security' },
        { name: 'GDPR Compliance', href: '/gdpr' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Contact Sales', href: '/contact' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/formbuilder' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/formbuilder' },
    { name: 'GitHub', icon: Github, href: 'https://github.com/formbuilder' },
  ];

  return (
    <footer className="bg-background border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                  <Sparkles className="size-6 text-white" />
                </div>
                <span className="font-bold text-xl">FormBuilder</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Create powerful forms in minutes. The most intuitive form builder platform for
                businesses that want to collect and analyze data efficiently.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-emerald-600 flex-shrink-0" />
                <span className="text-muted-foreground">support@formbuilder.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-emerald-600 flex-shrink-0" />
                <span className="text-muted-foreground">+1 (888) FORM-PRO</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-emerald-600 flex-shrink-0" />
                <span className="text-muted-foreground">San Francisco, CA 94105</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Subscribe to Our Newsletter</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your work email"
                  className="flex-1 px-3 py-2 text-sm border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
                />
                <Button size="sm" className="px-3 bg-emerald-600 hover:bg-emerald-700">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Get form building tips and industry insights. Unsubscribe anytime.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border/50 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 FormBuilder. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Built with <Heart className="size-3 text-red-500 fill-current" /> in San Francisco
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Connect with us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-muted hover:bg-emerald-600/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-emerald-600 transition-colors" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
