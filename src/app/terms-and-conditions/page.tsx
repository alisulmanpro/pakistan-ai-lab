import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `Terms and Conditions | ${site.name}`,
  description: `Terms and Conditions of ${site.name}.`,
  path: "/terms-and-conditions/",
});

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHeader title="Terms and Conditions" current="Terms" />
      <div className="section">
        <article className="wrap prose">
          <p>
            <strong>Effective Date:</strong> January 1, 2024
          </p>

          <p>
            Welcome to the{" "}
            <strong>Pakistan Artificial Intelligence Lab (Pak AI Lab)</strong>.
            By accessing our website and utilizing our services, you agree to
            comply with and be bound by the following terms and conditions.
          </p>

          <h2>1. Acceptance of Terms</h2>
          <p>
            By registering for our courses, attending our workshops, or using
            our website, you signify your acceptance of these Terms. If you do
            not agree, please do not use our services.
          </p>

          <h2>2. Course Enrollment and Fees</h2>
          <ul>
            <li>All course registrations are subject to availability.</li>
            <li>
              Fees must be paid in full prior to the commencement of the course
              unless an installment plan is explicitly agreed upon.
            </li>
            <li>
              Refunds are only issued in accordance with our strict refund
              policy, typically within the first 7 days of enrollment.
            </li>
          </ul>

          <h2>3. Intellectual Property</h2>
          <p>
            All content provided during our training programs, including
            lectures, slides, code repositories, and videos, are the
            intellectual property of Pak AI Lab. They are for your personal
            educational use only and may not be distributed or reproduced
            without explicit permission.
          </p>

          <h2>4. Code of Conduct</h2>
          <p>
            We foster an inclusive and respectful learning environment. Any form
            of harassment, discrimination, or disruptive behavior during online
            or in-person sessions may result in immediate termination of your
            enrollment without a refund.
          </p>

          <h2>5. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. Your
            continued use of the site following the posting of changes will mean
            that you accept and agree to the changes.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us at:
          </p>
          <p>
            <strong>Email:</strong> legal@pakailab.pk
          </p>
        </article>
      </div>
    </>
  );
}
