import Image from "next/image";
import { FaCheck } from "react-icons/fa";
import { Button } from "../ui/button";

const PraiseGrid = () => {
    return (
        <section
            className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl w-full py-10"
            role="region"
            aria-label="Institutional Praise Highlights"
        >
            <article
                className="border border-gray-700 bg-gray-950 rounded-lg space-y-10 p-8"
                role="article"
                aria-labelledby="card1-heading"
            >
                <Image
                    src="/idea.svg"
                    alt="Lightbulb icon representing excellence in education"
                    width={130}
                    height={130}
                    aria-hidden="true"
                />
                <header>
                    <h3 id="card1-heading" className="text-xl">
                        Beacon of Excellence
                    </h3>
                </header>
                <p className="text-sm" id="card1-desc">
                    This institution teaches modern skills to students, laying the foundation for future successes.
                </p>
            </article>

            <article
                className="border border-gray-700 bg-gray-950 rounded-lg space-y-10 p-8"
                role="article"
                aria-labelledby="card2-heading"
            >
                <Image
                    src="/gear.svg"
                    alt="Gear icon symbolizing innovation and transformation"
                    width={130}
                    height={130}
                    aria-hidden="true"
                />
                <header>
                    <h3 id="card2-heading" className="text-xl">
                        Hub of Innovation
                    </h3>
                </header>
                <p className="text-sm" id="card2-desc">
                    The rigorous training here guarantees jobs, transforming the lives of thousands of learners.
                </p>
            </article>

            <article
                className="border border-gray-700 bg-gray-950 rounded-lg space-y-10 p-8"
                role="article"
                aria-labelledby="card3-heading"
            >
                <Image
                    src="/revolution.svg"
                    alt="Hand icon denoting revolutionary change in education"
                    width={130}
                    height={130}
                    aria-hidden="true"
                />
                <header>
                    <h3 id="card3-heading" className="text-xl">
                        Pakistan&apos;s Educational Revolution
                    </h3>
                </header>
                <p className="text-sm" id="card3-desc">
                    Partnership with NAVTTC is preparing a new generation of skilled youth in Pakistan.
                </p>
            </article>
        </section>
    )
}

const Aboutus = () => {
    return (
        <section className="flex flex-col justify-center items-center max-w-7xl w-full gap-5 md:flex-row md:justify-between">
            <div className="w-full h-96 md:w-auto md:h-full">
                <Image
                    src="/about-us.jpg"
                    alt="developer image"
                    width={390}
                    height={590}
                    aria-hidden="true"
                    className="w-full h-96 object-cover object-bottom md:h-auto md:w-auto md:object-none"
                />
            </div>
            <div className="space-y-10 w-full h-full py-10">
                <span className="inline-block uppercase text-xs bg-slate-950 border border-slate-700 py-1 px-3 rounded">About Pakistan AI Lab</span>
                <h2 className="text-4xl md:text-6xl font-bold leading-12 md:leading-18">Empowering Pakistan&apos;s Digital Future</h2>
                <p className="text-sm leading-5 tracking-wide">At Pakistan Artificial Intelligence Lab, we&apos;re at the forefront of accessible AI education and ignite innovation. From hands-on youth programs to corporate upskilling, we equip individuals and organizations with cutting-edge expertise, driving sustainable growth in Pakistan&apos;s tech ecosystem.</p>
                <ul className="text-sm [&>*]:space-x-2 space-y-2 ">
                    <li><FaCheck className="inline-block" /> <b>AI & Machine Learning Training:</b> Immersive courses with real-world projects for beginners to experts.</li>
                    <li><FaCheck className="inline-block" /> <b>Corporate & Professional Upskilling:</b> Tailored programs in IoT, emerging tech, and web development.</li>
                    <li><FaCheck className="inline-block" /> <b>Youth & School Initiatives:</b> Age-inclusive workshops fostering creativity and foundational skills.</li>
                    <li><FaCheck className="inline-block" /> <b>Research & Innovation Services:</b> Cutting-edge R&D, software consulting, and cloud AI solutions.</li>
                    <li><FaCheck className="inline-block" /> <b>Hands-On & Community Support:</b> Events, certifications, incubation, and outreach for startups.</li>
                </ul>
                <Button className="bg-white text-black hover:bg-gray-300 rounded-none">Read More</Button>
            </div>
        </section>
    )
}

export { PraiseGrid, Aboutus }