import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `Privacy Policy | ${site.name}`,
  description: `Privacy Policy of ${site.name}.`,
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" current="Privacy policy" />
      <div className="section">
        <article className="wrap prose">
          <p>
            <strong>Effective Date:</strong> January 1, 2024
          </p>

          <p>
            At the{" "}
            <strong>Pakistan Artificial Intelligence Lab (Pak AI Lab)</strong>,
            we take your privacy seriously. This Privacy Policy explains how we
            collect, use, disclose, and safeguard your information when you
            visit our website or enroll in our programs.
          </p>

          <h2>Information We Collect</h2>
          <ul>
            <li>
              <strong>Personal Data:</strong> Name, email address, phone number,
              and professional details when you register for courses or contact
              us.
            </li>
            <li>
              <strong>Usage Data:</strong> Information on how you navigate our
              site, IP addresses, and browser details to improve our services.
            </li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>We use your data to:</p>
          <ul>
            <li>Process course enrollments and manage your account.</li>
            <li>Respond to your inquiries and support requests.</li>
            <li>
              Send periodic emails regarding updates, new courses, and tech news
              (you may opt-out at any time).
            </li>
            <li>
              Improve our website&apos;s functionality and user experience.
            </li>
          </ul>

          <h2>Data Security</h2>
          <p>
            We implement a variety of security measures to maintain the safety
            of your personal information. However, no method of transmission
            over the Internet or electronic storage is 100% secure. We strive to
            use commercially acceptable means to protect your data but cannot
            guarantee its absolute security.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us at:
          </p>
          <p>
            <strong>Email:</strong> privacy@pakailab.pk
          </p>
        </article>
      </div>
    </>
  );
}
