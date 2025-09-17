'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Sparkles, Users, Zap, Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CTA() {
  const router = useRouter();

  const stats = [
    { value: '1M+', label: 'Forms Created', icon: Users },
    { value: '99.9%', label: 'Uptime', icon: Shield },
    { value: '200+', label: 'Templates', icon: Zap },
    { value: '24/7', label: 'Support', icon: Sparkles },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-background to-green-600/10" />
      <div className="absolute top-0 left-1/4 size-96 bg-green-500/20 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 right-1/4 size-96 bg-green-600/20 rounded-full blur-3xl opacity-20" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <Card className="border-green-500/20 bg-background/80 backdrop-blur-sm shadow-2xl shadow-green-500/10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-green-600/5" />

          <CardContent className="relative p-12 lg:p-16">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-sm font-medium text-green-500 mb-8">
                <Sparkles className="size-4 mr-2" />
                Launch Offer - 30% Off Pro Plan
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
                Create Powerful Forms
                <span className="block bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent">
                  In Minutes
                </span>
              </h2>

              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
                Build beautiful forms, surveys and quizzes without coding. Start with our
                drag-and-drop builder today.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <Button
                  size="lg"
                  className="group text-base px-8 py-4 bg-green-500 hover:bg-green-600"
                  onClick={() => router.push('/signup')}
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base px-8 py-4"
                  onClick={() => router.push('/demo')}
                >
                  View Demo
                </Button>
              </div>

              <div className="text-center mb-12">
                <p className="text-sm text-muted-foreground mb-6">
                  Trusted by leading companies worldwide
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="h-8 w-24 bg-gradient-to-r from-muted to-muted/50 rounded opacity-50"
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="size-12 mx-auto mb-3 rounded-full bg-green-500/10 flex items-center justify-center">
                        <Icon className="size-6 text-green-500" />
                      </div>
                      <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-2">
              <div className="size-12 mx-auto rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mb-3">
                <div className="size-6 rounded-full bg-green-500" />
              </div>
              <h3 className="font-semibold">Drag & Drop</h3>
              <p className="text-sm text-muted-foreground">Build forms visually in minutes</p>
            </div>

            <div className="space-y-2">
              <div className="size-12 mx-auto rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mb-3">
                <Shield className="size-6 text-green-500" />
              </div>
              <h3 className="font-semibold">GDPR Compliant</h3>
              <p className="text-sm text-muted-foreground">Enterprise-grade security built-in</p>
            </div>

            <div className="space-y-2">
              <div className="size-12 mx-auto rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mb-3">
                <Sparkles className="size-6 text-green-500" />
              </div>
              <h3 className="font-semibold">Smart Forms</h3>
              <p className="text-sm text-muted-foreground">Conditional logic & automation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
