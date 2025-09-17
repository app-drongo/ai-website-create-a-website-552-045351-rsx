import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export default function Pricing() {
  const router = useRouter();

  const plans = [
    {
      name: 'Basic Builder',
      description: 'Create simple forms and surveys',
      price: 'Free',
      period: '',
      badge: null,
      features: [
        '5 form templates',
        '100 monthly submissions',
        'Basic form analytics',
        'Email notifications',
        'Form embedding',
      ],
      cta: 'Start Building',
      popular: false,
    },
    {
      name: 'Pro Builder',
      description: 'Advanced forms with logic and workflows',
      price: '$29',
      period: '/month',
      badge: 'Most Popular',
      features: [
        'Unlimited forms',
        '50,000 monthly submissions',
        'Conditional logic',
        'File uploads',
        'Custom branding',
        'Payment integration',
        'Webhook support',
        'Priority support',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Enterprise Suite',
      description: 'Custom solutions for large organizations',
      price: 'Custom',
      period: '',
      badge: 'Contact Sales',
      features: [
        'Everything in Pro Builder',
        'Unlimited submissions',
        'SSO integration',
        'Custom workflows',
        'Dedicated support',
        'SLA guarantee',
        'Custom development',
        'On-premise deployment',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Flexible Plans
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Build Forms
            <span className="block bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent">
              Your Way
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Scale your form building capabilities with our flexible pricing plans designed for teams
            of all sizes
          </p>

          <div className="inline-flex items-center p-1 bg-muted rounded-lg">
            <button
              onClick={() => router.push('/pricing/monthly')}
              className="px-4 py-2 text-sm font-medium bg-background text-foreground rounded-md shadow-sm"
            >
              Monthly
            </button>
            <button
              onClick={() => router.push('/pricing/annual')}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Annual
              <Badge variant="secondary" className="ml-2 text-xs">
                Save 20%
              </Badge>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={cn(
                'relative overflow-hidden transition-all duration-300 hover:shadow-lg',
                plan.popular
                  ? 'border-green-500/50 shadow-lg shadow-green-500/10 scale-105'
                  : 'border-border/50 hover:border-green-500/20'
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-green-500 text-white px-4 py-1">
                    <Star className="size-3 mr-1" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-green-600/5" />
              )}

              <CardHeader className="relative text-center pb-8">
                {plan.badge && !plan.popular && (
                  <Badge variant="outline" className="mb-4 mx-auto w-fit">
                    {plan.badge}
                  </Badge>
                )}

                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base mb-6">{plan.description}</CardDescription>

                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground mb-1">{plan.period}</span>}
                </div>
              </CardHeader>

              <CardContent className="relative space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="size-5 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">
                        <Check className="size-3 text-green-500" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => router.push('/signup')}
                  className={cn(
                    'w-full text-base py-6',
                    plan.popular ? 'bg-green-500 hover:bg-green-600' : ''
                  )}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  {plan.cta}
                </Button>

                {plan.name === 'Pro Builder' && (
                  <p className="text-center text-sm text-muted-foreground">
                    14-day free trial • No credit card required
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">Need a Custom Solution?</h3>
          <p className="text-muted-foreground mb-6">
            Let's build the perfect form solution for your enterprise needs with custom workflows
            and integrations.
          </p>
          <Button onClick={() => router.push('/demo')} variant="outline" size="lg">
            View Demo
          </Button>
        </div>
      </div>
    </section>
  );
}
