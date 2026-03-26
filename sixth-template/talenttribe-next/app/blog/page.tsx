'use client'

import { useEffect, useState } from 'react'
import Link from "next/link"
import Image from "next/image"

import { ArrowRight } from 'lucide-react'
import Navbar from '@/app/components/ui/navbar'
import Footer from '@/app/components/ui/footer'

export default function Blog() {
  const [blogArray, setBlogArray] =useState<any>([])

  useEffect(() => {
    fetchBlog();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, {
      threshold: 0.1
    });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });
  

    return () => observer.disconnect();
  }, []);

  const fetchBlog = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blog-posts/`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      // console.log(response);
  
      if (!response.ok) throw new Error("Failed to fetch blog posts");
  
      const data = await response.json();
      setBlogArray(data);
      console.log(data);
      console.log(blogArray)

      // return data;
    } catch (error) {
      console.error("Error fetching blog:", error);
    }
  };
  useEffect(() => {
    console.log(blogArray);
  }, []);
  
  
  


  

  // Example dynamic blog post data
  // const blogPosts = [
  //   {
  //     id: 1,
  //     title: "Ibadan Students Tech Fest",
  //     description:
  //       "The Ibadan Students Tech Fest is a platform by students in Ibadan, Nigeria to showcase their skills, network with industry professionals, and learn from the best in the field...",
  //     image: "/images/blog1.jpg",
  //     link: "/blog/tech-fest",
  //   },
  //   {
  //     id: 2,
  //     title: "Tour to Northern Nigeria",
  //     description:
  //       "Take a dive into our exclusive tour of a tech community space in Northern Nigeria...",
  //     image: "/images/blog2.jpg",
  //     link: "/blog/northern-tour",
  //   },
  //   {
  //     id: 3,
  //     title: "The CyberSmart Movement",
  //     description: "The CyberSmart Movement is making waves in the tech community...",
  //     image: "/images/blog3.jpg",
  //     link: "/blog/cybersmart",
  //   },
  // ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-[50vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-[url('/images/firstbgr.png')] bg-cover bg-center"
          aria-hidden="true"
        />
        {/* <div className="absolute inset-0 bg-red-900/90" aria-hidden="true" /> */}

       

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-white text-5xl font-bold font-balooThambi animate-on-scroll slide-in-from-left duration-700">
            Welcome to Talent Tribe Blog
          </h1>
          <p className="text-white/90 mt-4 mb-8 max-w-2xl mx-auto animate-on-scroll slide-in-from-left duration-700 delay-150">
            Discover the latest news impacting the tech community and the tech world
          </p>
        </div>     
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        {/* Dynamic blog Posts */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Latest Posts</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogArray.map((blog:any, i:number) => (
              <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="relative h-[200px] bg-gray-200">
                  {blog.featured_image_url ? (
                    <Image
                      src={blog.featured_image_url}
                      alt={blog.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    <Image
                      src="/images/blog2.jpg"
                      alt={blog.title}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-bold mb-2">{blog.title}</h3>
                  <p className="text-gray-600 mb-4 overflow-hidden">
                  {blog.content.split(" ").slice(0, 34).join(" ")}{blog.content.split(" ").length > 34 && "..."}
                  </p>
                  <Link
                    href={`/blog/${blog.id}`}
                    className="inline-flex items-center text-red-900 hover:text-red-700"
                  >
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
     
     <Footer />

    </div>
  );
}
