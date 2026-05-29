import { client } from "@/sanity/lib/client";
import Image from "next/image";
import Link from "next/link";
import { urlForImage } from "@/sanity/lib/image";

export const revalidate = 0;

export default async function CoursesPage() {
  const courses = await client.fetch(`*[_type == "course"]{
    _id,
    title,
    slug,
    image,
    description,
    instructor,
    price,
    difficulty,
    ratings
  }`);

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Master IELTS with <span className="text-primary">Premium Courses</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl">
            Choose from our expertly crafted courses designed to help you achieve your target band score.
          </p>
        </div>

        {courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course: any) => (
              <Link href={`/course-player/${course.slug?.current || course._id}`} key={course._id} className="group">
                <div className="bg-card border border-zinc-800 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-primary/20 group-hover:border-primary/50 flex flex-col h-full">
                  <div className="relative h-48 w-full bg-zinc-900 overflow-hidden">
                    {course.image ? (
                      <Image 
                        src={urlForImage(course.image).width(600).height(400).url()} 
                        alt={course.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-zinc-700 bg-zinc-900">
                        <span>No Image</span>
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white border border-zinc-700">
                      {course.difficulty}
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {course.title}
                    </h2>
                    <p className="text-sm text-zinc-400 mb-4 line-clamp-2 flex-grow">
                      {course.description}
                    </p>
                    
                    <div className="flex items-center justify-between mb-4 text-sm text-zinc-300">
                      <div className="flex items-center">
                        <span className="text-yellow-500 mr-1">★</span>
                        <span>{course.ratings || '4.8'}</span>
                      </div>
                      <div>
                        {course.instructor || 'Gieconnect Expert'}
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-zinc-800 flex items-center justify-between mt-auto">
                      <span className="text-2xl font-black">${course.price}</span>
                      <span className="text-primary font-semibold text-sm group-hover:translate-x-1 transition-transform">
                        View Details →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-card border border-zinc-800 rounded-xl p-12 text-center">
            <h3 className="text-2xl font-bold mb-2">No courses found</h3>
            <p className="text-zinc-400">Please add some courses in Sanity CMS.</p>
          </div>
        )}
      </div>
    </div>
  );
}
