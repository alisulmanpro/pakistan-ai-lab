import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | Pakistan Artificial Intelligence Lab",
    description: "Privacy Policy of Pakistan Artificial Intelligence Lab.",
};

export default function PrivacyPolicyPage() {
    return (
        <main className="flex flex-col items-center mx-auto gap-5 min-h-screen pt-32 pb-20 px-10">
            <div className="max-w-container-max w-full">
                <h1 className="text-display-lg font-display-lg font-bold text-white mb-6">Privacy Policy</h1>
                <div className="bg-slate-950 border border-slate-700 rounded-2xl p-10 text-white font-body-lg space-y-6">
                    <p><strong>Effective Date:</strong> January 1, 2024</p>
                    
                    <p>At the <strong>Pakistan Artificial Intelligence Lab (Pak AI Lab)</strong>, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or enroll in our programs.</p>

                    <h2 className="text-headline-md font-bold mt-8 mb-4 text-primary">Information We Collect</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Personal Data:</strong> Name, email address, phone number, and professional details when you register for courses or contact us.</li>
                        <li><strong>Usage Data:</strong> Information on how you navigate our site, IP addresses, and browser details to improve our services.</li>
                    </ul>

                    <h2 className="text-headline-md font-bold mt-8 mb-4 text-primary">How We Use Your Information</h2>
                    <p>We use your data to:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Process course enrollments and manage your account.</li>
                        <li>Respond to your inquiries and support requests.</li>
                        <li>Send periodic emails regarding updates, new courses, and tech news (you may opt-out at any time).</li>
                        <li>Improve our website&apos;s functionality and user experience.</li>
                    </ul>

                    <h2 className="text-headline-md font-bold mt-8 mb-4 text-primary">Data Security</h2>
                    <p>We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure. We strive to use commercially acceptable means to protect your data but cannot guarantee its absolute security.</p>

                    <h2 className="text-headline-md font-bold mt-8 mb-4 text-primary">Contact Us</h2>
                    <p>If you have any questions about this Privacy Policy, please contact us at:</p>
                    <p><strong>Email:</strong> privacy@pakailab.pk</p>
                </div>
            </div>
        </main>
    );
}
