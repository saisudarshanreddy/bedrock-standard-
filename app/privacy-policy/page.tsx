import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — Bedrock Standard',
  description:
    'Read the Bedrock Standard Privacy Policy. Learn how we collect, use, store and protect your personal information in accordance with the Digital Personal Data Protection Act, 2023.',
  openGraph: {
    title: 'Privacy Policy — Bedrock Standard',
    description:
      'How Bedrock Standard handles your personal information — collection, use, sharing, retention and your rights.',
    type: 'website',
    siteName: 'Bedrock Standard',
  },
  alternates: {
    canonical: '/privacy-policy',
  },
};

const LAST_UPDATED = '2 October 2026';

// Structured data for Google (WebPage + BreadcrumbList)
function JsonLd() {
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Privacy Policy',
      description:
        'Bedrock Standard Privacy Policy — how we collect, use and protect personal information.',
      dateModified: '2026-10-02',
      publisher: {
        '@type': 'Organization',
        name: 'Bedrock Standard',
        url: 'https://www.bedrockstandard.com',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bedrockstandard.com' },
        { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://www.bedrockstandard.com/privacy-policy' },
      ],
    },
  ];

  return (
    <>
      {data.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }}
        />
      ))}
    </>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd />
      <main className="pp-main">
        <article className="pp-article" itemScope itemType="https://schema.org/WebPage">
          {/* ---- Header ---- */}
          <header className="pp-header">
            <nav className="pp-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Privacy Policy</span>
            </nav>
            <h1 className="pp-title">Privacy Policy</h1>
            <p className="pp-meta">
              Last Updated: <time dateTime="2026-10-02">{LAST_UPDATED}</time>
            </p>
          </header>

          {/* ---- Table of Contents ---- */}
          <nav className="pp-toc" aria-label="Table of contents">
            <h2 className="pp-toc-heading">Contents</h2>
            <ol>
              <li><a href="#approach">Our Approach to Privacy</a></li>
              <li><a href="#responsible">Who Is Responsible</a></li>
              <li><a href="#collect">Information We May Collect</a></li>
              <li><a href="#use">How We Use Personal Information</a></li>
              <li><a href="#lawful-basis">Lawful Basis for Processing</a></li>
              <li><a href="#contact-enquiry">Contact &amp; Enquiry Information</a></li>
              <li><a href="#diagnostics">Business Diagnostics &amp; Audits</a></li>
              <li><a href="#cookies">Cookies &amp; Similar Technologies</a></li>
              <li><a href="#analytics">Analytics</a></li>
              <li><a href="#marketing">Marketing Communications</a></li>
              <li><a href="#sharing">Sharing Personal Information</a></li>
              <li><a href="#transfers">International Data Transfers</a></li>
              <li><a href="#security">Data Security</a></li>
              <li><a href="#retention">Data Retention</a></li>
              <li><a href="#rights">Your Rights</a></li>
              <li><a href="#withdrawing">Withdrawing Consent</a></li>
              <li><a href="#request">How to Make a Privacy Request</a></li>
              <li><a href="#grievance">Grievance Redressal</a></li>
              <li><a href="#children">Children&apos;s Data</a></li>
              <li><a href="#third-party">Third-Party Websites</a></li>
              <li><a href="#client-data">Client Data</a></li>
              <li><a href="#confidential">Confidential Business Information</a></li>
              <li><a href="#changes">Changes to This Policy</a></li>
              <li><a href="#contact-us">Contact Us</a></li>
            </ol>
          </nav>

          {/* ---- Sections ---- */}
          <div className="pp-body">

            <section id="approach">
              <h2><span className="pp-num">1.</span> Our Approach to Privacy</h2>
              <p>At Bedrock Standard, we believe information should be handled deliberately.</p>
              <p>This Privacy Policy explains what personal information we collect, why we collect it, how we use it, when we may share it, how long we retain it and the choices available to you.</p>
              <p>This Privacy Policy applies to personal information collected through the Bedrock Standard website, enquiry forms, diagnostic tools, communications and other digital interactions operated by us.</p>
              <p>Where a separate client agreement or specific privacy notice applies, that document may provide additional information.</p>
            </section>

            <section id="responsible">
              <h2><span className="pp-num">2.</span> Who Is Responsible for Your Information?</h2>
              <p>For personal data processed through this Website, the relevant data fiduciary / controller is:</p>
              <address className="pp-address">
                <strong>[LEGAL ENTITY NAME]</strong><br />
                trading as Bedrock Standard<br />
                Address: [REGISTERED ADDRESS]<br />
                Email: <a href="mailto:[PRIVACY EMAIL]">[PRIVACY EMAIL]</a>
              </address>
              <p>For privacy-related enquiries, please contact:</p>
              <p>Privacy Contact: [NAME / ROLE] — <a href="mailto:[PRIVACY EMAIL]">[PRIVACY EMAIL]</a></p>
            </section>

            <section id="collect">
              <h2><span className="pp-num">3.</span> Information We May Collect</h2>
              <p>Depending on how you interact with us, we may collect:</p>

              <h3>Information you provide directly</h3>
              <ul>
                <li>Name</li>
                <li>Email address</li>
                <li>Telephone number</li>
                <li>Company name</li>
                <li>Job title</li>
                <li>Website address</li>
                <li>Business information</li>
                <li>Information about your business objectives</li>
                <li>Information provided through an enquiry</li>
                <li>Information provided through a diagnostic or audit</li>
                <li>Project requirements</li>
                <li>Communications with us</li>
                <li>Documents or files you voluntarily submit</li>
                <li>Any other information you choose to provide</li>
              </ul>

              <h3>Information collected automatically</h3>
              <ul>
                <li>IP address</li>
                <li>Browser type</li>
                <li>Device type</li>
                <li>Operating system</li>
                <li>Pages visited</li>
                <li>Referring website</li>
                <li>Approximate geographic information</li>
                <li>Interaction information</li>
                <li>Access times</li>
                <li>Diagnostic information</li>
                <li>Other technical information necessary for Website operation, security and analytics</li>
              </ul>
              <p>We will only collect and process categories of information that are actually enabled or used by the Website.</p>
            </section>

            <section id="use">
              <h2><span className="pp-num">4.</span> How We Use Personal Information</h2>
              <p>We may use personal information to:</p>
              <ul>
                <li>Respond to enquiries</li>
                <li>Understand your business requirements</li>
                <li>Assess potential engagements</li>
                <li>Prepare proposals</li>
                <li>Provide requested services</li>
                <li>Communicate regarding projects</li>
                <li>Administer client relationships</li>
                <li>Provide customer support</li>
                <li>Operate and improve the Website</li>
                <li>Maintain Website security</li>
                <li>Prevent fraud, abuse and unauthorised activity</li>
                <li>Understand Website usage</li>
                <li>Send communications where permitted</li>
                <li>Comply with legal obligations</li>
                <li>Establish, exercise or defend legal claims</li>
                <li>Perform other purposes disclosed at the point of collection</li>
              </ul>
              <p>We will not use personal information for materially incompatible purposes without an appropriate legal basis or notice where required.</p>
            </section>

            <section id="lawful-basis">
              <h2><span className="pp-num">5.</span> Lawful Basis for Processing</h2>
              <p>Where applicable, we process personal data in accordance with the <strong>Digital Personal Data Protection Act, 2023</strong> and applicable rules and regulations.</p>
              <p>Depending on the circumstances, processing may be based on:</p>
              <ul>
                <li>Your consent</li>
                <li>Your request for a service or response</li>
                <li>Performance of an agreement</li>
                <li>Certain legitimate uses recognised by applicable law</li>
                <li>Compliance with legal obligations</li>
                <li>Another lawful basis available under applicable law</li>
              </ul>
              <p>Where consent is required, we will request it in the manner required by applicable law.</p>
            </section>

            <section id="contact-enquiry">
              <h2><span className="pp-num">6.</span> Contact &amp; Enquiry Information</h2>
              <p>When you contact Bedrock Standard, we use the information you provide to understand your enquiry and respond appropriately.</p>
              <p>For example, if you use our contact or &ldquo;Start a Conversation&rdquo; interface, we may process:</p>
              <ul>
                <li>Your name</li>
                <li>Email</li>
                <li>Company</li>
                <li>Role</li>
                <li>Business requirements</li>
                <li>Project information</li>
                <li>Information you voluntarily include in your message</li>
              </ul>
              <p>We do not require you to provide information that is unnecessary for the stated purpose.</p>
            </section>

            <section id="diagnostics">
              <h2><span className="pp-num">7.</span> Business Diagnostics &amp; Audits</h2>
              <p>If you use a Bedrock Standard diagnostic, audit or assessment tool, we may process information submitted as part of that assessment.</p>
              <p>Such information may include business information, website information, commercial information and other information necessary to produce the requested assessment.</p>
              <p>The purpose may include:</p>
              <ul>
                <li>Generating an assessment</li>
                <li>Identifying areas of opportunity</li>
                <li>Communicating results</li>
                <li>Recommending relevant services</li>
                <li>Understanding potential engagement requirements</li>
              </ul>
              <p>Any specific diagnostic may contain additional notices concerning the information it collects.</p>
            </section>

            <section id="cookies">
              <h2><span className="pp-num">8.</span> Cookies &amp; Similar Technologies</h2>
              <p>The Website may use cookies or similar technologies for:</p>
              <ul>
                <li>Essential Website functionality</li>
                <li>Security</li>
                <li>Remembering preferences</li>
                <li>Analytics</li>
                <li>Performance measurement</li>
                <li>Other functions described at the time of collection</li>
              </ul>
              <p>Where applicable law requires consent for non-essential cookies or similar technologies, we will provide an appropriate mechanism for obtaining and managing that consent.</p>
            </section>

            <section id="analytics">
              <h2><span className="pp-num">9.</span> Analytics</h2>
              <p>If analytics technologies are used, they may collect information about how visitors interact with the Website, including:</p>
              <ul>
                <li>Pages visited</li>
                <li>Time spent</li>
                <li>Traffic sources</li>
                <li>Device information</li>
                <li>Browser information</li>
                <li>Approximate location</li>
                <li>Interaction events</li>
              </ul>
              <p>Analytics data may be processed by third-party technology providers acting on our behalf or independently under their own terms.</p>
            </section>

            <section id="marketing">
              <h2><span className="pp-num">10.</span> Marketing Communications</h2>
              <p>Where permitted by law, we may send information relating to Bedrock Standard, our services, insights, events, publications, and other relevant business information.</p>
              <p>Where consent is required, we will obtain it before sending such communications.</p>
              <p>You may opt out of marketing communications at any time by using the unsubscribe mechanism provided or by contacting us. Opting out of marketing communications will not necessarily stop service-related or transactional communications.</p>
            </section>

            <section id="sharing">
              <h2><span className="pp-num">11.</span> Sharing Personal Information</h2>
              <p>We may share personal information where reasonably necessary with:</p>
              <ul>
                <li>Employees and authorised personnel</li>
                <li>Contractors</li>
                <li>Professional advisers</li>
                <li>Technology providers</li>
                <li>Hosting providers</li>
                <li>Analytics providers</li>
                <li>Communication platforms</li>
                <li>CRM providers</li>
                <li>Payment providers</li>
                <li>Cloud service providers</li>
                <li>Specialist service providers</li>
                <li>Legal or regulatory authorities where required</li>
                <li>Other parties where you have authorised or requested such disclosure</li>
              </ul>
              <p><strong>We do not sell personal information as a commercial data product.</strong></p>
              <p>Where third parties process information on our behalf, we seek to use appropriate contractual, technical and organisational safeguards.</p>
            </section>

            <section id="transfers">
              <h2><span className="pp-num">12.</span> International Data Transfers</h2>
              <p>Some service providers or technology infrastructure used by Bedrock Standard may process information outside India.</p>
              <p>Where personal data is transferred or processed internationally, we will take the steps required by applicable law.</p>
              <p>The DPDP Act expressly contemplates processing outside India in connection with offering goods or services to individuals in India, subject to applicable restrictions and requirements.</p>
            </section>

            <section id="security">
              <h2><span className="pp-num">13.</span> Data Security</h2>
              <p>We take reasonable technical and organisational measures designed to protect personal information against unauthorised access, loss, misuse, alteration, disclosure, and destruction.</p>
              <p>However, no digital system can be guaranteed to be completely secure. You should therefore avoid submitting passwords, payment-card information, authentication credentials or other highly sensitive information through general enquiry forms unless specifically requested through a secure process.</p>
            </section>

            <section id="retention">
              <h2><span className="pp-num">14.</span> Data Retention</h2>
              <p>We retain personal information only for as long as reasonably necessary for the purposes for which it was collected, including:</p>
              <ul>
                <li>Providing services</li>
                <li>Maintaining business records</li>
                <li>Complying with legal obligations</li>
                <li>Resolving disputes</li>
                <li>Enforcing agreements</li>
                <li>Maintaining security</li>
                <li>Establishing or defending legal claims</li>
              </ul>
              <p>When information is no longer required, it will be deleted, anonymised or otherwise disposed of in accordance with applicable requirements and our internal practices.</p>
            </section>

            <section id="rights">
              <h2><span className="pp-num">15.</span> Your Rights</h2>
              <p>Subject to applicable law, you may have rights concerning your personal data, including rights to:</p>
              <ul>
                <li>Obtain information about processing</li>
                <li>Request access to personal data</li>
                <li>Request correction of inaccurate information</li>
                <li>Request erasure where applicable</li>
                <li>Withdraw consent where processing is based on consent</li>
                <li>Raise a grievance</li>
                <li>Nominate another individual where provided for by applicable law</li>
                <li>Exercise other rights available under applicable data-protection law</li>
              </ul>
              <p>The DPDP Act provides Data Principals with rights including access to information about personal data, correction and erasure, grievance redressal and nomination, subject to the Act&apos;s conditions.</p>
            </section>

            <section id="withdrawing">
              <h2><span className="pp-num">16.</span> Withdrawing Consent</h2>
              <p>Where processing is based on consent, you may withdraw your consent subject to applicable law.</p>
              <p>Withdrawal of consent does not affect processing that occurred before withdrawal or processing that may continue on another lawful basis.</p>
              <p>Where applicable, we will provide a method for withdrawing consent that is reasonably comparable in ease to the method used to provide consent.</p>
            </section>

            <section id="request">
              <h2><span className="pp-num">17.</span> How to Make a Privacy Request</h2>
              <p>To exercise a privacy right or raise a privacy concern, contact:</p>
              <address className="pp-address">
                Privacy Contact: [NAME / ROLE]<br />
                Email: <a href="mailto:[PRIVACY EMAIL]">[PRIVACY EMAIL]</a><br />
                Address: [REGISTERED ADDRESS]
              </address>
              <p>Please provide sufficient information for us to understand and verify your request. We may need to verify your identity before responding to certain requests. We will respond within the timeframe required by applicable law.</p>
            </section>

            <section id="grievance">
              <h2><span className="pp-num">18.</span> Grievance Redressal</h2>
              <p>If you believe your personal information has been handled inappropriately, you may contact us using the details above.</p>
              <p>We will review and respond to the grievance in accordance with applicable law. Where applicable law provides a right to escalate a grievance to a competent authority or Data Protection Board, you may exercise that right after following the applicable grievance process.</p>
            </section>

            <section id="children">
              <h2><span className="pp-num">19.</span> Children&apos;s Data</h2>
              <p>The Website is intended primarily for businesses and professionals. We do not knowingly seek to collect personal information from children for independent commercial purposes.</p>
              <p>Where applicable law imposes additional requirements concerning children&apos;s personal data, we will comply with those requirements.</p>
            </section>

            <section id="third-party">
              <h2><span className="pp-num">20.</span> Third-Party Websites</h2>
              <p>Our Website may link to external websites. This Privacy Policy does not apply to third-party websites.</p>
              <p>We encourage you to review the privacy policies of any external service before providing personal information.</p>
            </section>

            <section id="client-data">
              <h2><span className="pp-num">21.</span> Client Data</h2>
              <p>Where Bedrock Standard processes personal information supplied by a client as part of a client engagement, the applicable client agreement may establish additional responsibilities concerning that information.</p>
              <p>Depending on the engagement, Bedrock Standard may process information on behalf of a client rather than for its own independent purposes. In those circumstances, the client&apos;s privacy notice and contractual instructions may also apply.</p>
            </section>

            <section id="confidential">
              <h2><span className="pp-num">22.</span> Confidential Business Information</h2>
              <p>Personal data is not the same as confidential business information. Where clients provide confidential business information, we handle that information in accordance with applicable contractual confidentiality obligations.</p>
              <p>Our Terms &amp; Conditions and client agreements may contain additional provisions concerning confidential information.</p>
            </section>

            <section id="changes">
              <h2><span className="pp-num">23.</span> Changes to This Privacy Policy</h2>
              <p>We may update this Privacy Policy from time to time to reflect changes to our services, technology, data practices, legal requirements, or other operational changes.</p>
              <p>The updated version will be published on this page with a revised &ldquo;Last Updated&rdquo; date.</p>
            </section>

            <section id="contact-us">
              <h2><span className="pp-num">24.</span> Contact Us</h2>
              <address className="pp-address">
                <strong>Bedrock Standard</strong><br />
                Legal Entity: [LEGAL ENTITY NAME]<br />
                Registered Address: [REGISTERED ADDRESS]<br />
                Privacy Email: <a href="mailto:[PRIVACY EMAIL]">[PRIVACY EMAIL]</a><br />
                General Email: <a href="mailto:[GENERAL EMAIL]">[GENERAL EMAIL]</a><br />
                Website: [WEBSITE DOMAIN]
              </address>
            </section>

          </div>
        </article>
      </main>
    </>
  );
}
