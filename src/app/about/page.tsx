import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Metadata } from "next";
import Link from "next/link";
import { FaFacebookF } from "react-icons/fa";
import { PiInstagramLogoFill } from "react-icons/pi";
import { LiaLinkedinIn } from "react-icons/lia";

export const metadata: Metadata = {
    title: "About Us | Pakistan Artificial Intelligence Lab",
    description: "Learn more about our mission, vision, and the team at Pakistan Artificial Intelligence Lab.",
};

export default function AboutPage() {
    return (
        <>
            <main className="flex flex-col items-center mx-auto gap-5 min-h-screen pt-32 pb-20 px-10">
                <div className="max-w-container-max w-full">
                    <h1 className="text-display-lg font-display-lg font-bold text-white mb-6">About Us</h1>
                    <div className="bg-slate-950 border border-slate-700 rounded-2xl p-10 text-white font-body-lg space-y-6">
                        <p>
                            Welcome to the <strong>Pakistan Artificial Intelligence Lab (Pak AI Lab)</strong>. We are a premier institute dedicated to bridging the gap between ambition and cutting-edge technology in Pakistan. Founded by <strong>Muhammad Noman Akram</strong>, our mission is to empower the youth, upskill professionals, and foster a robust ecosystem of technological innovation.
                        </p>

                        <h2 className="text-headline-md font-bold mt-8 mb-4 text-primary">Our Vision</h2>
                        <p>
                            We envision a future where Pakistan is a global hub for Artificial Intelligence, Machine Learning, and IoT development. By democratizing access to elite tech education, we aim to transform our educational landscape and equip the next generation with the tools they need to succeed in the global tech market.
                        </p>

                        <h2 className="text-headline-md font-bold mt-8 mb-4 text-primary">What We Do</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Immersive AI &amp; ML Courses:</strong> Hands-on, project-based training designed for all skill levels.</li>
                            <li><strong>Corporate Upskilling:</strong> Helping businesses integrate AI and data analytics to stay competitive.</li>
                            <li><strong>Youth Initiatives:</strong> Partnering with NAVTTC to make tech skills accessible to students across the country.</li>
                            <li><strong>Research &amp; Incubation:</strong> Turning innovative ideas into viable startups through mentorship and technical support.</li>
                        </ul>

                        <h2 className="text-headline-md font-bold mt-8 mb-4 text-primary">Connect With Us</h2>
                        <p>
                            Stay updated on our latest courses, events, and tech news by following us on social media:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><a href="https://www.facebook.com/profile.php?id=61581997796466" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Facebook</a></li>
                            <li><a href="https://www.instagram.com/pakistan_ai_lab/" target="_blank" rel="noopener noreferrer" className="text-pink-400 hover:underline">Instagram</a></li>
                            <li><a href="https://www.linkedin.com/in/muhammad-noman-akram-39b248167/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">LinkedIn (Founder)</a></li>
                        </ul>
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
