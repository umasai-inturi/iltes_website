import Link from 'next/link';

export default function Pricing({ plans = [] }: { plans?: any[] }) {
  const displayPlans = plans.length > 0 ? plans : [
    {
      _id: '1',
      name: 'Basic',
      price: 29,
      features: ['Access to 5 Courses', 'Basic Reading & Listening Tests', 'Community Support'],
      isPopular: false,
    },
    {
      _id: '2',
      name: 'Pro',
      price: 49,
      features: ['All Basic Features', 'AI Writing Evaluation', 'Speaking Practice Tests', '1 Mock Exam'],
      isPopular: true,
    },
    {
      _id: '3',
      name: 'Premium',
      price: 99,
      features: ['All Pro Features', 'Unlimited Mock Exams', '1-on-1 Feedback Session', 'Priority Support'],
      isPopular: false,
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-zinc-400">Choose the plan that fits your learning goals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {displayPlans.map((plan) => (
            <div 
              key={plan._id} 
              className={`relative bg-card rounded-2xl p-8 border ${plan.isPopular ? 'border-primary shadow-xl shadow-primary/10' : 'border-zinc-800'} flex flex-col`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-black">${plan.price}</span>
                <span className="text-zinc-500">/month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-center text-zinc-300">
                    <span className="text-primary mr-3">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <Link 
                href={`/signup?plan=${plan.name.toLowerCase()}`}
                className={`w-full py-3 rounded-lg text-center font-bold transition ${plan.isPopular ? 'bg-primary text-white hover:bg-primary/90' : 'bg-zinc-800 text-white hover:bg-zinc-700'}`}
              >
                Choose {plan.name}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
