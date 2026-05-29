import Pricing from "@/components/home/Pricing";
import { client } from "@/sanity/lib/client";

export const revalidate = 0;

export default async function PricingPage() {
  const pricingPlans = await client.fetch(`*[_type == "pricingPlan"] | order(price asc)`);

  return (
    <div className="pt-16 pb-20">
      <div className="text-center max-w-3xl mx-auto px-4 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Choose Your <span className="text-primary">Plan</span>
        </h1>
        <p className="text-xl text-zinc-400">
          Unlock the full potential of your IELTS preparation with our premium features.
        </p>
      </div>
      <Pricing plans={pricingPlans} />
    </div>
  );
}
