import ShowcaseSection from "@/components/layout/Showcase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@radix-ui/react-label";
import Image from "next/image";
import { Fragment } from "react";
import { FaGraduationCap } from "react-icons/fa6";
import { PiBagSimpleFill } from "react-icons/pi";
import { MdGroups2 } from "react-icons/md";
import { BsRocketTakeoffFill } from "react-icons/bs";
import { FaMicroscope } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { PiInstagramLogoFill } from "react-icons/pi";
import { LiaLinkedinIn } from "react-icons/lia";
import Link from "next/link";

type Service = {
  title: string;
  description: string;
  image: string;
}

export default function Home() {
  const services: Service[] = [
    {
      title: "AI & Machine Learning Training",
      description: "Comprehensive courses from basics to advanced, equipping learners with practical skills for the AI era. Hands-on projects and certifications included.",
      image: "/service-1.png",
    },
    {
      title: "Corporate Upskilling Programs",
      description: "Customized workshops for professionals, focusing on AI integration, data analytics, and ethical tech deployment to boost organizational efficiency.",
      image: "/service-2.png",
    },
    {
      title: "Youth & Community Outreach",
      description: "Engaging initiatives for students and underserved groups, introducing AI fundamentals through interactive sessions and mentorship for inclusive growth.",
      image: "/service-3.png",
    },
    {
      title: "Software Development & Consulting",
      description: "Expert guidance on building scalable AI applications, from web development to full-stack solutions, with agile methodologies for seamless delivery.",
      image: "/service-4.png",
    },
    {
      title: "Research & Innovation Labs",
      description: "Collaborative R&D in IoT and emerging tech, offering access to state-of-the-art tools and funding pathways for groundbreaking discoveries.",
      image: "/service-5.png",
    },
    {
      title: "Startup Incubation & Support",
      description: "Accelerator programs with cloud AI services, seminars, and networking to launch and scale tech ventures in Pakistan's vibrant ecosystem.",
      image: "/service-6.png",
    },
  ]
  
  return (
    <Fragment>
      <main className="flex flex-col items-center  mx-auto gap-5">
        <ShowcaseSection />
        <section className="p-10 md:p-20 border-t border-slate-200">
          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-4 p-8 rounded-2xl bg-slate-950 border border-slate-700 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-slate-200 flex items-center justify-center text-primary mb-2">
                <FaGraduationCap className="text-3xl text-slate-900" />
              </div>
              <div>
                <div className="font-label-md text-label-md text-slate-600 font-bold tracking-wide uppercase mb-2">Learn from the Best</div>
                <h3 className="font-headline-md text-headline-md font-bold text-white mb-3">World-Class Curriculum</h3>
                <p className="font-body-md text-body-md text-white">Master modern AI, Machine Learning, and IoT skills with our expertly crafted, industry-aligned curriculum designed for future tech leaders.</p>
              </div>
            </div>
            <div className="flex flex-col gap-4 p-8 rounded-2xl bg-slate-950 border border-slate-700 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-slate-200 flex items-center justify-center text-primary mb-2">
                <PiBagSimpleFill className="text-3xl text-slate-900" />
              </div>
              <div>
                <div className="font-label-md text-label-md text-slate-600 font-bold tracking-wide uppercase mb-2">Hub of Innovation</div>
                <h3 className="font-headline-md text-headline-md font-bold text-white mb-3"><span className="font-serif">100%</span> Job-Ready Training</h3>
                <p className="font-body-md text-body-md text-white">We focus on hands-on projects, not just theory. Our rigorous training prepares you for high-paying careers in the global tech market.</p>
              </div>
            </div>
            <div className="flex flex-col gap-4 p-8 rounded-2xl bg-slate-950 border border-slate-700 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-slate-200 flex items-center justify-center text-primary mb-2">
                <MdGroups2 className="text-3xl text-slate-900" />
              </div>
              <div>
                <div className="font-label-md text-label-md text-slate-600 font-bold tracking-wide uppercase mb-2">NAVTTC Certified</div>
                <h3 className="font-headline-md text-headline-md font-bold text-white mb-3">Empowering the Youth</h3>
                <p className="font-body-md text-body-md text-white">Proudly partnering with NAVTTC to revolutionize Pakistan&apos;s educational landscape, making elite tech skills accessible to a new generation.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="p-10 md:p-20 bg-slate-950 w-full overflow-hidden">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-1/2 sm:aspect-3/2 lg:aspect-3/4 min-h-[500px]">
              <Image
                src="/owner.png"
                alt="About Pakistan AI Lab"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
                unoptimized
              />
            </div>
            <div className="flex flex-col gap-8 order-1 lg:order-2 text-white">
              <div>
                <div className="font-label-md text-label-md w-fit bg-slate-700 rounded-full py-1 px-5 text-slate-white font-bold tracking-wide uppercase mb-5">Empowering Pakistan&apos;s Digital Future.</div>
                <h2 className="font-display-lg text-display-lg font-bold leading-tight">Bridging the Gap Between Ambition and Technology.</h2>
              </div>
              <p className="font-body-lg text-body-lg  leading-relaxed">At Pakistan Artificial Intelligence Lab, we don&apos;t just teach technology; we ignite innovation. Whether you are a beginner writing your first line of code, a professional upskilling for the future, or a startup needing AI architecture, we provide the tools, mentorship, and environment you need to thrive.</p>
              <ul className="flex flex-col gap-4 mt-2">
                <li className="flex items-center gap-3">
                  <span className="bg-white rounded-full p-2"><BsRocketTakeoffFill className="text-slate-950" /></span>
                  <span ><strong className="text-slate-600">Immersive AI &amp; ML Courses:</strong> Real-world projects for all skill levels.</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-white rounded-full p-2"><PiBagSimpleFill className="text-slate-950" /></span>
                  <span ><strong className="text-slate-600">Corporate Upskilling:</strong> Future-proof your business with emerging tech.</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-white rounded-full p-2"><MdGroups2 className="text-slate-950" /></span>
                  <span ><strong className="text-slate-600">Youth Initiatives:</strong> Fostering creativity in the next generation.</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-white rounded-full p-2"><FaMicroscope className="text-slate-950" /></span>
                  <span ><strong className="text-slate-600">R&amp;D &amp; Incubation:</strong> Turning groundbreaking ideas into successful startups.</span>
                </li>
              </ul>
              <div className="pt-6">
                <Link href="/about" className="inline-block px-8 py-4 rounded-lg bg-transparent border-2 border-white text-white font-label-md text-label-md font-bold hover:bg-white hover:text-slate-900 active:scale-95 focus-visible:ring-2 focus-visible:ring-white focus:outline-none transition-all text-center">Read Our Full Story</Link>
              </div>
            </div>
          </div>
        </section>
        <section id="services" className="py-24 px-margin-mobile md:px-margin-desktop border-t border-slate-200">
          <div className="max-w-container-max mx-auto flex flex-col gap-16">
            <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
              <h2 className="font-display-lg text-display-lg font-bold text-white">What We Deliver?</h2>
              <p className="font-body-lg text-body-lg text-white">World-class AI solutions and education tailored for your success.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="rounded-2xl bg-slate-950 border border-slate-700 hover:shadow-xl transition-shadow flex flex-col overflow-hidden">
                  <Image width={1000} height={1000} alt={service.title} className="w-full h-48 object-cover" src={service.image} />
                  <div className="p-8 flex flex-col gap-4 grow">
                    <h3 className="font-headline-md text-headline-md font-bold text-white">{service.title}</h3>
                    <p className="font-body-md text-white">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="relative h-full w-screen overflow-hidden">
          <div
            className="absolute inset-0 -z-50 bg-fixed bg-cover bg-center md:bg-[url('/discuss.jpg')]"
          >
            <Image
              src="/discuss.jpg"
              alt="Team collaborating on AI ideas, evoking innovation and partnership"
              width={1920}
              height={1080}
              sizes="100vw"
              className="block md:hidden object-cover object-center size-full aspect-video"
              priority
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center px-4 py-20 md:px-14 md:py-24 text-center space-y-4 md:space-y-6 h-full">
            {/* A11y fix: Changed from <h1> to <h2> — only one <h1> per page (in Showcase hero) */}
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg tracking-tight">
              Join the #PAKAILAB Community!
            </h2>
            <p className="text-sm md:text-base text-gray-200 max-w-md md:max-w-6xl mx-auto leading-relaxed drop-shadow-md">
              See what our students are building and stay updated on our latest workshops, NAVTTC programs, and tech events. Follow us on social media for daily tech tips, campus life, and upcoming enrollment dates.
            </p>
            <div className="flex justify-center items-center gap-2 max-w-4xl w-full">
              {/* A11y fix: Added visually-hidden label; changed id from duplicate "fullname" to "newsletter-email"; changed type to "email" */}
              <label htmlFor="newsletter-email" className="sr-only">Email address for newsletter</label>
              <Input type="email" id="newsletter-email" placeholder="someone@gmail.com" required className="rounded-none w-full bg-slate-950 text-white border-slate-700 placeholder-text-sm md:placeholder-text-base" />
              <Button
                className="bg-white text-black hover:bg-gray-200 rounded-none px-8 py-3 font-semibold shadow-lg md:shadow-xl transition-shadow"
                aria-label="Subscribe to newsletter"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </section>
        <section id="contact" className="flex flex-col md:flex-row gap-3 md:gap-10 size-full max-w-7xl">
          <div className="size-full space-y-5 p-10">
            {/* A11y fix: Changed <h5> to <span> (not a heading, it's a label tag) */}
            <span className="inline-block uppercase text-xs bg-slate-950 border border-slate-700 py-1 px-3 rounded">Contact us</span>
            <h2 className="text-5xl">Have any Question?</h2>
            {/* A11y fix: Added title for screen readers; made responsive with CSS instead of fixed width */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.1785627355307!2d74.8644166751637!3d32.09434977395631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919536df6f07f4b%3A0x4d46a464fe716b72!2sPakistan%20Artificial%20Intelligence%20Lab!5e1!3m2!1sen!2s!4v1779714054015!5m2!1sen!2s"
              title="Pakistan Artificial Intelligence Lab location on Google Maps"
              className="w-full max-w-[600px] aspect-[4/3]"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="w-full p-4 md:p-10">
            <form className="bg-slate-950 border border-slate-700 shadow-xl w-full p-10 rounded-2xl">
              <div className="grid gap-6 mb-6 grid-cols-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="grid w-full items-center gap-1">
                    <Label htmlFor="contact-fullname" className="text-xs">Full Name</Label>
                    <Input type="text" id="contact-fullname" placeholder="Type Here" required className="border-slate-700 placeholder-text-sm md:placeholder-text-base" />
                  </div>
                  <div className="grid w-full items-center gap-1">
                    <Label htmlFor="phone_number" className="text-xs">Phone Number</Label>
                    <Input type="text" id="phone_number" placeholder="Type Here" className="border-slate-700" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="grid w-full items-center gap-1">
                    <Label htmlFor="email" className="text-xs">Email</Label>
                    <Input type="email" id="email" placeholder="Type Here" className="border-slate-700" />
                  </div>
                  <div className="grid w-full items-center gap-1">
                    <Label htmlFor="business_name" className="text-xs">Business Name</Label>
                    <Input type="text" id="business_name" placeholder="Type Here" className="border-slate-700" />
                  </div>
                </div>
                <div className="grid w-full items-center gap-1">
                  <Label htmlFor="message" className="text-xs">Your message</Label>
                  <Textarea placeholder="Type your message here." id="message" className="border-slate-700" />
                </div>
                <Button className="bg-white text-black hover:bg-gray-200 active:scale-95 focus-visible:ring-2 focus-visible:ring-white transition-all w-full">Submit</Button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 border-t border-slate-700">
        <div className="mx-auto w-full max-w-7xl p-4 py-6 lg:py-8">
          <div className="md:flex md:justify-between">
            <div className="mb-6 md:mb-0">
              <div className="flex flex-col justify-start items-start gap-5">
                {/* A11y fix: Changed from <h1> to <p> with same styling — footer brand is not a page heading */}
                <p className="text-2xl font-semibold whitespace-nowrap text-white">Pak AI Lab</p>
                <div className="flex w-full max-w-sm items-center gap-2">
                  {/* A11y fix: Added visually-hidden label for footer email input */}
                  <label htmlFor="footer-email" className="sr-only">Email address for newsletter</label>
                  <Input type="email" id="footer-email" className="rounded-none border-slate-800" placeholder="Email" />
                  <Button type="submit" size={"sm"} className="bg-white hover:bg-gray-200 rounded-none text-black">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
              <div>
                <h2 className="mb-6 text-sm font-semibold uppercase text-white">Resources</h2>
                <ul className="text-gray-400 font-medium">
                  <li className="mb-4">
                    <Link href="/" className="hover:underline">Home</Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:underline">About</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="mb-6 text-sm font-semibold uppercase text-white">Follow us</h2>
                <ul className="text-gray-400 font-medium">
                  <li className="mb-4">
                    <Link href="#" className="hover:underline">Github</Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:underline">Discord</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="mb-6 text-sm font-semibold uppercase text-white">Legal</h2>
                <ul className="text-gray-400 font-medium">
                  <li className="mb-4">
                    <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
                  </li>
                  <li>
                    <Link href="/terms-and-conditions" className="hover:underline">Terms &amp; Conditions</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <hr className="my-6 sm:mx-auto border-gray-700 lg:my-8" />
          <div className="sm:flex sm:items-center sm:justify-between">
            <span className="text-sm sm:text-center text-gray-400" ><span className="font-serif">&copy; {new Date().getFullYear()}</span> <Link href="/" className="hover:underline">Pak AI Lab</Link>. All Rights Reserved.
            </span>
            {/* A11y fix: Added aria-labels to icon-only social links */}
            <div className="flex mt-4 sm:justify-center sm:mt-0">
              <a href="https://www.facebook.com/profile.php?id=61581997796466" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white" aria-label="Follow us on Facebook">
                <FaFacebookF />
              </a>
              <a href="https://www.linkedin.com/in/muhammad-noman-akram-39b248167/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white ms-5" aria-label="Connect with us on LinkedIn">
                <LiaLinkedinIn />
              </a>
              <a href="https://www.instagram.com/pakistan_ai_lab/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white ms-5" aria-label="Follow us on Instagram">
                <PiInstagramLogoFill />
              </a>
            </div>
          </div>
        </div>
      </footer>

    </Fragment >
  );
}
