import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF } from "react-icons/fa";
import { PiInstagramLogoFill } from "react-icons/pi";
import { LiaLinkedinIn } from "react-icons/lia";

export const metadata: Metadata = {
    title: "Services | Pakistan Artificial Intelligence Lab",
    description: "Explore the comprehensive AI and Machine Learning services we offer at Pakistan Artificial Intelligence Lab.",
};

type Service = {
    title: string;
    description: string;
    image: string;
}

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
];

export default function ServicesPage() {
    return (
        <>
            <main className="flex flex-col items-center mx-auto gap-5 min-h-screen pt-32 pb-20 px-10">
                <div className="max-w-container-max w-full">
                    <div className="text-center max-w-3xl mx-auto flex flex-col gap-4 mb-16">
                        <h1 className="text-display-lg font-display-lg font-bold text-white">Our Services</h1>
                        <p className="font-body-lg text-body-lg text-slate-300">World-class AI solutions and education tailored for your success. We provide the tools, mentorship, and environment you need to thrive.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="rounded-2xl bg-slate-950 border border-slate-700 hover:shadow-xl hover:border-slate-500 transition-all flex flex-col overflow-hidden group">
                                <div className="overflow-hidden h-48 w-full">
                                    <Image width={1000} height={1000} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={service.image} />
                                </div>
                                <div className="p-8 flex flex-col gap-4 grow">
                                    <h3 className="font-headline-md text-headline-md font-bold text-white">{service.title}</h3>
                                    <p className="font-body-md text-slate-300">{service.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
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
        </>
    );
}
