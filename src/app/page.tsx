import { Aboutus, PraiseGrid } from "@/components/layout/aboutSection";
import ShowcaseSection from "@/components/layout/Showcase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/ui/Navbar";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@radix-ui/react-label";
import Image from "next/image";
import { Fragment } from "react";
import { FaArrowRight} from "react-icons/fa";

type Service = {
  title: string;
  description: string;
  icon: string;
}

export default function Home() {
  const services: Service[] = [
    {
      title: "AI & Machine Learning Training",
      description: "Comprehensive courses from basics to advanced, equipping learners with practical skills for the AI era. Hands-on projects and certifications included.",
      icon: "/education.svg",
    },
    {
      title: "Corporate Upskilling Programs",
      description: "Customized workshops for professionals, focusing on AI integration, data analytics, and ethical tech deployment to boost organizational efficiency.",
      icon: "/building.svg",
    },
    {
      title: "Youth & Community Outreach",
      description: "Engaging initiatives for students and underserved groups, introducing AI fundamentals through interactive sessions and mentorship for inclusive growth.",
      icon: "/community.svg",
    },
    {
      title: "Software Development & Consulting",
      description: "Expert guidance on building scalable AI applications, from web development to full-stack solutions, with agile methodologies for seamless delivery.",
      icon: "/software.svg",
    },
    {
      title: "Research & Innovation Labs",
      description: "Collaborative R&D in IoT and emerging tech, offering access to state-of-the-art tools and funding pathways for groundbreaking discoveries.",
      icon: "/microscope.svg",
    },
    {
      title: "Startup Incubation & Support",
      description: "Accelerator programs with cloud AI services, seminars, and networking to launch and scale tech ventures in Pakistan's vibrant ecosystem.",
      icon: "/rocket.svg",
    },
  ]
  return (
    <Fragment>

      <header className="p-4 md:p-6">
        <Navbar />
      </header>

      <main className="flex flex-col items-center p-4 md:p-8 mx-auto gap-5">
        <ShowcaseSection />
        <PraiseGrid />
        <Aboutus />
        <section className="max-w-7xl w-full py-10 space-y-10">
          <div className="flex flex-col justify-center items-center gap-5 md:gap-0 md:flex-row md:justify-between">
            <div className="space-y-4 text-center md:text-start md:w-1/3">
              <h5 className="inline-block uppercase text-xs bg-slate-950 border border-slate-700 py-1 px-3 rounded">Our Services</h5>
              <h2 className="text-4xl md:text-6xl">What we deliver?</h2>
            </div>
            <div className="flex flex-col justify-center items-center gap-5 md:flex-row md:w-2/3">
              <p className="text-xs text-center md:text-sm md:text-start ">At Pakistan Artificial Intelligence Laboratory, we deliver world-class AI solutions tailored to empower individuals, businesses, and communities. Partnering with NAVTTC, our programs blend cutting-edge training with real-world application, ensuring transformative results for Pakistan&apos;s digital future.</p>
              <Button className="bg-white text-black hover:bg-gray-200 rounded-none">More Services <FaArrowRight /></Button>
            </div>
          </div>
          <hr className="border-slate-700 mx-40" />
          <div className="grid grid-col-1 md:grid-cols-2 gap-10 lg:grid-cols-3 justify-center">
            {services && services.map((service, index) => (
              <article
                className="border text-center md:text-start border-gray-700 bg-gray-950 rounded-lg space-y-5 md:space-y-10 cursor-pointer hover:bg-slate-900 p-8 w-full"
                role="article"
                aria-labelledby="card2-heading"
                key={index}
              >
                <Image
                  src={service.icon}
                  alt="Gear icon symbolizing innovation and transformation"
                  width={130}
                  height={130}
                  aria-hidden="true"
                  className="mx-auto md:mx-0"
                />
                <header>
                  <h3 id="card2-heading" className="text-xl h-16">
                    {service.title}
                  </h3>
                </header>
                <p className="text-sm text-center h-28" id="card2-desc">
                  {service.description}
                </p>
                <Button className="bg-white text-black hover:bg-gray-200 rounded-none w-full">Learn More</Button>
              </article>
            ))}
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
              className="block md:hidden object-cover object-center size-full aspect-[16/9]"
              priority
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center px-4 py-20 md:px-14 md:py-24 text-center space-y-4 md:space-y-6 h-full">
            <h1 className="text-2xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg tracking-tight">
              Let&apos;s Plan Your AI Journey Together!
            </h1>
            <p className="text-sm md:text-base text-gray-200 max-w-md md:max-w-6xl mx-auto leading-relaxed drop-shadow-md">
              At Pakistan AI Laboratory, we design custom training paths sparking innovation and careers. Students dive into machine learning; professionals upskill with expert, hands-on guidance to certification.
            </p>
            <Button
              className="bg-white text-black hover:bg-gray-200 rounded-none px-8 py-3 font-semibold shadow-lg md:shadow-xl transition-shadow"
              aria-label="Start a conversation about your AI training needs"
            >
              Let&apos;s Talk
            </Button>
          </div>
        </section>
        <section className="flex flex-col md:flex-row gap-3 md:gap-10 size-full max-w-7xl">
          <div className="size-full space-y-5 p-10">
            <h5 className="inline-block uppercase text-xs bg-slate-950 border border-slate-700 py-1 px-3 rounded">Contact us</h5>
            <h2 className="text-5xl">Have any Question?</h2>
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d6760.140144379605!2d74.8670718!3d32.094391800000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1760948995449!5m2!1sen!2s" className="w-full" height={300} allowFullScreen={false} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
          <div className="w-full p-4 md:p-10">
            <form className="bg-slate-950 border border-slate-700 shadow-xl w-full p-10 rounded-2xl">
              <div className="grid gap-6 mb-6 grid-cols-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="grid w-full items-center gap-1">
                    <Label htmlFor="fullname" className="text-xs">Full Name</Label>
                    <Input type="text" id="fullname" placeholder="Type Here" required className="border-slate-700 placeholder-text-sm md:placeholder-text-base" />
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
                <Button className="bg-white text-black hover:bg-gray-200 w-full">Submit</Button>
              </div>
            </form>
          </div>
        </section>
      </main>
      
      <footer className="bg-slate-950 border-t border-slate-700">
        <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
          <div className="md:flex md:justify-between">
            <div className="mb-6 md:mb-0">
              <div className="flex flex-col justify-start items-start gap-5">
                <h1 className="text-2xl font-semibold whitespace-nowrap text-white">Pak AI Lab</h1>
                <div className="flex w-full max-w-sm items-center gap-2">
                  <Input type="email" className="rounded-none border-slate-800" placeholder="Email" />
                  <Button type="submit" size={"sm"} className="bg-white hover:bg-gray-gray-200 rounded-none text-black">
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
                    <a href="https://pakai.lab/" className="hover:underline">Home</a>
                  </li>
                  <li>
                    <a href="https://tailwindcss.com/" className="hover:underline">About</a>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="mb-6 text-sm font-semibold uppercase text-white">Follow us</h2>
                <ul className="text-gray-400 font-medium">
                  <li className="mb-4">
                    <a href="https://github.com/themesberg/flowbite" className="hover:underline ">Github</a>
                  </li>
                  <li>
                    <a href="https://discord.gg/4eeurUVvTy" className="hover:underline">Discord</a>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="mb-6 text-sm font-semibold uppercase text-white">Legal</h2>
                <ul className="text-gray-400 font-medium">
                  <li className="mb-4">
                    <a href="#" className="hover:underline">Privacy Policy</a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">Terms &amp; Conditions</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <hr className="my-6 sm:mx-auto border-gray-700 lg:my-8" />
          <div className="sm:flex sm:items-center sm:justify-between">
            <span className="text-sm sm:text-center text-gray-400" ><span className="font-serif">&copy; {new Date().getFullYear()}</span> <a href="https://flowbite.com/" className="hover:underline">Pak AI Lab</a>. All Rights Reserved.
            </span>
            <div className="flex mt-4 sm:justify-center sm:mt-0">
              <a href="#" className="text-gray-500 hover:text-white">
                <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 8 19">
                  <path fill-rule="evenodd" d="M6.135 3H8V0H6.135a4.147 4.147 0 0 0-4.142 4.142V6H0v3h2v9.938h3V9h2.021l.592-3H5V3.591A.6.6 0 0 1 5.592 3h.543Z" clip-rule="evenodd" />
                </svg>
                <span className="sr-only">Facebook page</span>
              </a>
              <a href="#" className="text-gray-500 hover:text-white ms-5">
                <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 21 16">
                  <path d="M16.942 1.556a16.3 16.3 0 0 0-4.126-1.3 12.04 12.04 0 0 0-.529 1.1 15.175 15.175 0 0 0-4.573 0 11.585 11.585 0 0 0-.535-1.1 16.274 16.274 0 0 0-4.129 1.3A17.392 17.392 0 0 0 .182 13.218a15.785 15.785 0 0 0 4.963 2.521c.41-.564.773-1.16 1.084-1.785a10.63 10.63 0 0 1-1.706-.83c.143-.106.283-.217.418-.33a11.664 11.664 0 0 0 10.118 0c.137.113.277.224.418.33-.544.328-1.116.606-1.71.832a12.52 12.52 0 0 0 1.084 1.785 16.46 16.46 0 0 0 5.064-2.595 17.286 17.286 0 0 0-2.973-11.59ZM6.678 10.813a1.941 1.941 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.919 1.919 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Zm6.644 0a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.918 1.918 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Z" />
                </svg>
                <span className="sr-only">Discord community</span>
              </a>
              <a href="#" className="text-gray-500 hover:text-white ms-5">
                <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 17">
                  <path fill-rule="evenodd" d="M20 1.892a8.178 8.178 0 0 1-2.355.635 4.074 4.074 0 0 0 1.8-2.235 8.344 8.344 0 0 1-2.605.98A4.13 4.13 0 0 0 13.85 0a4.068 4.068 0 0 0-4.1 4.038 4 4 0 0 0 .105.919A11.705 11.705 0 0 1 1.4.734a4.006 4.006 0 0 0 1.268 5.392 4.165 4.165 0 0 1-1.859-.5v.05A4.057 4.057 0 0 0 4.1 9.635a4.19 4.19 0 0 1-1.856.07 4.108 4.108 0 0 0 3.831 2.807A8.36 8.36 0 0 1 0 14.184 11.732 11.732 0 0 0 6.291 16 11.502 11.502 0 0 0 17.964 4.5c0-.177 0-.35-.012-.523A8.143 8.143 0 0 0 20 1.892Z" clip-rule="evenodd" />
                </svg>
                <span className="sr-only">Twitter page</span>
              </a>
              <a href="#" className="text-gray-500 hover:text-white ms-5">
                <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 .333A9.911 9.911 0 0 0 6.866 19.65c.5.092.678-.215.678-.477 0-.237-.01-1.017-.014-1.845-2.757.6-3.338-1.169-3.338-1.169a2.627 2.627 0 0 0-1.1-1.451c-.9-.615.07-.6.07-.6a2.084 2.084 0 0 1 1.518 1.021 2.11 2.11 0 0 0 2.884.823c.044-.503.268-.973.63-1.325-2.2-.25-4.516-1.1-4.516-4.9A3.832 3.832 0 0 1 4.7 7.068a3.56 3.56 0 0 1 .095-2.623s.832-.266 2.726 1.016a9.409 9.409 0 0 1 4.962 0c1.89-1.282 2.717-1.016 2.717-1.016.366.83.402 1.768.1 2.623a3.827 3.827 0 0 1 1.02 2.659c0 3.807-2.319 4.644-4.525 4.889a2.366 2.366 0 0 1 .673 1.834c0 1.326-.012 2.394-.012 2.72 0 .263.18.572.681.475A9.911 9.911 0 0 0 10 .333Z" clip-rule="evenodd" />
                </svg>
                <span className="sr-only">GitHub account</span>
              </a>
              <a href="#" className="text-gray-500 hover:text-white ms-5">
                <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 0a10 10 0 1 0 10 10A10.009 10.009 0 0 0 10 0Zm6.613 4.614a8.523 8.523 0 0 1 1.93 5.32 20.094 20.094 0 0 0-5.949-.274c-.059-.149-.122-.292-.184-.441a23.879 23.879 0 0 0-.566-1.239 11.41 11.41 0 0 0 4.769-3.366ZM8 1.707a8.821 8.821 0 0 1 2-.238 8.5 8.5 0 0 1 5.664 2.152 9.608 9.608 0 0 1-4.476 3.087A45.758 45.758 0 0 0 8 1.707ZM1.642 8.262a8.57 8.57 0 0 1 4.73-5.981A53.998 53.998 0 0 1 9.54 7.222a32.078 32.078 0 0 1-7.9 1.04h.002Zm2.01 7.46a8.51 8.51 0 0 1-2.2-5.707v-.262a31.64 31.64 0 0 0 8.777-1.219c.243.477.477.964.692 1.449-.114.032-.227.067-.336.1a13.569 13.569 0 0 0-6.942 5.636l.009.003ZM10 18.556a8.508 8.508 0 0 1-5.243-1.8 11.717 11.717 0 0 1 6.7-5.332.509.509 0 0 1 .055-.02 35.65 35.65 0 0 1 1.819 6.476 8.476 8.476 0 0 1-3.331.676Zm4.772-1.462A37.232 37.232 0 0 0 13.113 11a12.513 12.513 0 0 1 5.321.364 8.56 8.56 0 0 1-3.66 5.73h-.002Z" clip-rule="evenodd" />
                </svg>
                <span className="sr-only">Dribbble account</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

    </Fragment >
  );
}
