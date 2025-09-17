'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Wand2,
  Shield,
  Layout,
  Database,
  BarChart3,
  Palette,
  Webhook,
  Headphones,
  Lock,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Features() {
  const router = useRouter();

  const features = [
    {
      icon: Wand2,
      title: 'AI Form Generation',
      description: 'Generate complete forms from simple text descriptions using advanced AI.',
      badge: 'New',
    },
    {
      icon: Shield,
      title: 'GDPR Compliant',
      description: 'Built-in compliance features for data protection and privacy regulations.',
      badge: 'Security',
    },
    {
      icon: Layout,
      title: '100+ Templates',
      description: 'Pre-built form templates for surveys, registrations, feedback and more.',
      badge: 'Templates',
    },
    {
      icon: Database,
      title: 'Smart Storage',
      description: 'Secure cloud storage with automatic backups and data encryption.',
      badge: 'Storage',
    },
    {
      icon: BarChart3,
      title: 'Response Analytics',
      description: 'Real-time insights and advanced reporting on form submissions.',
      badge: 'Analytics',
    },
    {
      icon: Palette,
      title: 'Custom Themes',
      description: 'Match your brand with custom colors, fonts and design elements.',
      badge: 'Design',
    },
    {
      icon: Webhook,
      title: 'API Integration',
      description: 'Connect with your favorite tools via webhooks and REST API.',
      badge: 'Integration',
    },
    {
      icon: Headphones,
      title: 'Priority Support',
      description: 'Dedicated support team available via chat, email and video calls.',
      badge: 'Support',
    },
    {
      icon: Lock,
      title: 'Form Logic',
      description: 'Create conditional logic and dynamic form behaviors.',
      badge: 'Logic',
    },
  ];

  const handleStartTrial = () => {
    router.push('/get-started');
  };

  const handleViewFeatures = () => {
    router.push('/features');
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            The Most Advanced
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Form Builder
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Everything you need to create professional forms, collect responses, and automate your
            workflow in one powerful platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">Ready to create your first form?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleStartTrial}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Start Free Trial
            </button>
            <button
              onClick={handleViewFeatures}
              className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
            >
              View All Features
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
