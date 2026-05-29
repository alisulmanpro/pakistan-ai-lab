import { Metadata } from "next";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FaFacebookF } from "react-icons/fa";
import { PiInstagramLogoFill } from "react-icons/pi";
import { LiaLinkedinIn } from "react-icons/lia";

export const metadata: Metadata = {
    title: "Contact Us | Pakistan Artificial Intelligence Lab",
    description: "Get in touch with Pakistan Artificial Intelligence Lab for inquiries, collaborations, and training programs.",
};

export default function ContactPage() {
    return (
        <>
            <main className="flex flex-col items-center mx-auto gap-5 min-h-screen pt-32 pb-20 px-10">
                <div className="max-w-container-max w-full flex items-start flex-col md:flex-row gap-4">
                    <div className="size-full space-y-5 p-10 bg-slate-950 border border-slate-700 rounded-2xl">
                        <span className="inline-block uppercase text-xs bg-slate-900 border border-slate-700 py-1 px-3 rounded text-white">Contact us</span>
                        <h1 className="text-display-md text-white font-bold">Have any Questions?</h1>
                        <p className="text-body-md text-slate-300">
                            Whether you are a student looking to start your AI journey, a professional looking to upskill, or a business seeking AI solutions, we are here to help. Reach out to us using the contact form or our information below.
                        </p>
                        <div className="text-slate-300 space-y-2 mt-4">
                            <p><strong>Email:</strong> info@pakailab.pk</p>
                            <p><strong>Phone:</strong> <span className="font-serif">+92 300 0000000</span></p>
                            <p><strong>Location:</strong> Narowal, Punjab, Pakistan</p>
                        </div>

                        <div className="pt-6 w-full max-w-[600px] aspect-[4/3] relative rounded-xl overflow-hidden shadow-lg border border-slate-700">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.1785627355307!2d74.8644166751637!3d32.09434977395631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919536df6f07f4b%3A0x4d46a464fe716b72!2sPakistan%20Artificial%20Intelligence%20Lab!5e1!3m2!1sen!2s!4v1779714054015!5m2!1sen!2s"
                                title="Pakistan Artificial Intelligence Lab location on Google Maps"
                                className="absolute inset-0 w-full h-full"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2 p-4 md:p-10">
                        <form className="bg-slate-950 border border-slate-700 shadow-xl w-full p-10 rounded-2xl h-full flex flex-col justify-center">
                            <h2 className="text-headline-sm font-bold text-white mb-6">Send us a Message</h2>
                            <div className="grid gap-6 mb-6 grid-cols-1">
                                <div className="grid w-full items-center gap-1">
                                    <Label htmlFor="contact-fullname" className="text-xs text-white">Full Name</Label>
                                    <Input type="text" id="contact-fullname" placeholder="Type Here" required className="border-slate-700 placeholder:text-slate-500 text-white bg-slate-900" />
                                </div>
                                <div className="grid w-full items-center gap-1">
                                    <Label htmlFor="phone_number" className="text-xs text-white">Phone Number</Label>
                                    <Input type="text" id="phone_number" placeholder="Type Here" className="border-slate-700 placeholder:text-slate-500 text-white bg-slate-900" />
                                </div>
                                <div className="grid w-full items-center gap-1">
                                    <Label htmlFor="email" className="text-xs text-white">Email</Label>
                                    <Input type="email" id="email" placeholder="Type Here" required className="border-slate-700 placeholder:text-slate-500 text-white bg-slate-900" />
                                </div>
                                <div className="grid w-full items-center gap-1">
                                    <Label htmlFor="business_name" className="text-xs text-white">Business Name</Label>
                                    <Input type="text" id="business_name" placeholder="Type Here" className="border-slate-700 placeholder:text-slate-500 text-white bg-slate-900" />
                                </div>
                                <div className="grid w-full items-center gap-1">
                                    <Label htmlFor="message" className="text-xs text-white">Your message</Label>
                                    <Textarea placeholder="Type your message here." id="message" required className="border-slate-700 min-h-[150px] placeholder:text-slate-500 text-white bg-slate-900" />
                                </div>
                                <Button className="bg-white text-black hover:bg-gray-200 active:scale-95 focus-visible:ring-2 focus-visible:ring-white transition-all w-full mt-4">Submit</Button>
                            </div>
                        </form>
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
