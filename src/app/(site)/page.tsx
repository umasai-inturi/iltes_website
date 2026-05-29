import { client } from "@/sanity/lib/client";
import Hero from "@/components/home/Hero";
import LanguageSelection from "@/components/home/LanguageSelection";
import Categories from "@/components/home/Categories";
import HowItWorks from "@/components/home/HowItWorks";
import EnrollmentProcess from "@/components/home/EnrollmentProcess";
import Testimonials from "@/components/home/Testimonials";
import Pricing from "@/components/home/Pricing";
import CTABanner from "@/components/home/CTABanner";

export const revalidate = 0;

export default async function Home() {
  // Fetch dynamic data from Sanity
  const heroBanners = await client.fetch(`*[_type == "heroBanner" && isActive == true]{
    title, subtitle, "backgroundImage": backgroundImage.asset->url, ctaText1, ctaLink1, ctaText2, ctaLink2
  }`);
  
  const languages = await client.fetch(`*[_type == "language"]{
    name, code, "image": image.asset->url
  }`);

  const categories = await client.fetch(`*[_type == "category"]{
    title, description, iconName, "image": image.asset->url
  }`);

  const workflowSteps = await client.fetch(`*[_type == "workflowStep"] | order(order asc)`);
  
  const courses = await client.fetch(`*[_type == "course"]{
    _id, title, description, instructor, price, difficulty
  }`);

  const testimonials = await client.fetch(`*[_type == "testimonial"]{
    studentName, review, rating, beforeScore, afterScore, "avatar": avatar.asset->url
  }`);
  
  const pricingPlans = await client.fetch(`*[_type == "pricingPlan"] | order(price asc)`);

  const activeHero = heroBanners[0] || null;
  const howItWorksSteps = workflowSteps.filter((s: any) => s.section === 'howItWorks');
  const enrollmentSteps = workflowSteps.filter((s: any) => s.section === 'enrollment');

  return (
    <div className="flex flex-col w-full bg-background overflow-hidden">
      <Hero data={activeHero} />
      <LanguageSelection languages={languages} />
      <Categories categories={categories} />
      <HowItWorks steps={howItWorksSteps} />
      <Testimonials testimonials={testimonials} />
      <Pricing plans={pricingPlans} />
      <EnrollmentProcess steps={enrollmentSteps} />
      <CTABanner />
    </div>
  );
}
