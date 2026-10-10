import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Bedrock Standard',
  description:
    'Read the Bedrock Standard Terms & Conditions. Understand the terms governing your use of our website, services, intellectual property, fees, liability and more.',
  openGraph: {
    title: 'Terms & Conditions — Bedrock Standard',
    description:
      'Terms governing your use of the Bedrock Standard website and services.',
    type: 'website',
    siteName: 'Bedrock Standard',
  },
  alternates: {
    canonical: '/terms',
  },
};

const LAST_UPDATED = '2 October 2026';

function JsonLd() {
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Terms & Conditions',
      description:
        'Bedrock Standard Terms & Conditions — terms governing access to and use of the website and services.',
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
        { '@type': 'ListItem', position: 2, name: 'Terms & Conditions', item: 'https://www.bedrockstandard.com/terms' },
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

export default function TermsPage() {
  return (
    <>
      <JsonLd />
      <main className="pp-main">
        <article className="pp-article" itemScope itemType="https://schema.org/WebPage">

          <header className="pp-header">
            <nav className="pp-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Terms &amp; Conditions</span>
            </nav>
            <h1 className="pp-title">Terms &amp; Conditions</h1>
            <p className="pp-meta">
              Last Updated: <time dateTime="2026-10-02">{LAST_UPDATED}</time>
            </p>
          </header>

          <nav className="pp-toc" aria-label="Table of contents">
            <h2 className="pp-toc-heading">Contents</h2>
            <ol>
              <li><a href="#about-terms">About These Terms</a></li>
              <li><a href="#about-bs">About Bedrock Standard</a></li>
              <li><a href="#use">Use of the Website</a></li>
              <li><a href="#info">Information on the Website</a></li>
              <li><a href="#no-guarantee">No Guarantee of Business Results</a></li>
              <li><a href="#engagements">Services &amp; Engagements</a></li>
              <li><a href="#fees">Fees &amp; Payment</a></li>
              <li><a href="#third-party">Third-Party Services</a></li>
              <li><a href="#ip">Intellectual Property</a></li>
              <li><a href="#client-work">Client Work &amp; Ownership</a></li>
              <li><a href="#portfolio">Portfolio &amp; Case Studies</a></li>
              <li><a href="#confidential">Confidential Information</a></li>
              <li><a href="#submissions">User Submissions</a></li>
              <li><a href="#availability">Website Availability</a></li>
              <li><a href="#third-party-links">Links to Third-Party Websites</a></li>
              <li><a href="#warranties">Warranties</a></li>
              <li><a href="#liability">Limitation of Liability</a></li>
              <li><a href="#indemnification">Indemnification</a></li>
              <li><a href="#suspension">Suspension &amp; Termination</a></li>
              <li><a href="#governing-law">Governing Law</a></li>
              <li><a href="#changes">Changes to These Terms</a></li>
              <li><a href="#severability">Severability</a></li>
              <li><a href="#entire-agreement">Entire Agreement</a></li>
              <li><a href="#contact">Contact</a></li>
            </ol>
          </nav>

          <div className="pp-body">

            <section id="about-terms">
              <h2><span className="pp-num">1.</span> About These Terms</h2>
              <p>These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the website operated by [LEGAL ENTITY NAME], trading as Bedrock Standard (&ldquo;Bedrock Standard&rdquo;, &ldquo;Bedrock&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;), including the website, its pages, content, digital experiences, tools, forms and other materials made available through it (collectively, the &ldquo;Website&rdquo;).</p>
              <p>By accessing or using the Website, you acknowledge that you have read, understood and agreed to these Terms.</p>
              <p><strong>If you do not agree with these Terms, you should not use the Website.</strong></p>
              <p>These Terms apply to the Website only. Specific services provided by Bedrock Standard are governed by the applicable proposal, statement of work, engagement letter, master services agreement or other written commercial agreement between Bedrock Standard and the relevant client. Where such an agreement conflicts with these Terms, the specific client agreement will prevail for that engagement.</p>
            </section>

            <section id="about-bs">
              <h2><span className="pp-num">2.</span> About Bedrock Standard</h2>
              <p>Bedrock Standard is a growth enterprise focused on helping businesses make better decisions and build enduring businesses.</p>
              <p>Our work may include, depending on the engagement:</p>
              <ul>
                <li>Business strategy</li>
                <li>Market and customer research</li>
                <li>Growth and opportunity strategy</li>
                <li>Strategic roadmapping</li>
                <li>Brand strategy and positioning</li>
                <li>Brand identity</li>
                <li>Messaging and copywriting</li>
                <li>Personal brand strategy</li>
                <li>Content strategy and production</li>
                <li>Social media</li>
                <li>Photography and videography</li>
                <li>SEO and discoverability</li>
                <li>Performance marketing</li>
                <li>Lead generation</li>
                <li>Conversion optimisation</li>
                <li>Websites and web applications</li>
                <li>Digital platforms</li>
                <li>CRM and automation</li>
                <li>Workflow and process automation</li>
                <li>Financial operations</li>
                <li>Business transformation</li>
                <li>Digital transformation</li>
                <li>Experience innovation</li>
                <li>Cybersecurity and digital protection</li>
                <li>Related advisory, implementation, creative, technology and business services</li>
              </ul>
              <p>The exact scope of any engagement is determined by the applicable commercial agreement.</p>
            </section>

            <section id="use">
              <h2><span className="pp-num">3.</span> Use of the Website</h2>
              <p>You agree to use the Website only for lawful purposes and in a manner that does not:</p>
              <ul>
                <li>Violate any applicable law or regulation</li>
                <li>Infringe the rights of another person or organisation</li>
                <li>Interfere with the operation or security of the Website</li>
                <li>Attempt to gain unauthorised access to systems, accounts, data or networks</li>
                <li>Introduce malicious code, malware or other harmful material</li>
                <li>Scrape, crawl, reproduce or systematically extract Website content without our written permission</li>
                <li>Impersonate another person or misrepresent your relationship with Bedrock Standard</li>
                <li>Use the Website to transmit spam, unsolicited communications or fraudulent material</li>
                <li>Otherwise misuse the Website</li>
              </ul>
              <p>We reserve the right to restrict or terminate access where we reasonably believe these Terms have been violated.</p>
            </section>

            <section id="info">
              <h2><span className="pp-num">4.</span> Information on the Website</h2>
              <p>We make reasonable efforts to ensure that information published on the Website is accurate and current. However, the Website is provided as an informational and promotional resource and may contain:</p>
              <ul>
                <li>General information</li>
                <li>Opinions</li>
                <li>Examples</li>
                <li>Illustrative materials</li>
                <li>Case studies</li>
                <li>Projections</li>
                <li>Descriptions of services</li>
                <li>Third-party references</li>
                <li>Information that may change over time</li>
              </ul>
              <p>Nothing on the Website constitutes professional, legal, tax, accounting, investment, financial or other regulated advice unless expressly stated otherwise and provided under a separate professional engagement.</p>
              <p>You should not rely solely on Website content when making a material business, financial, legal or investment decision.</p>
            </section>

            <section id="no-guarantee">
              <h2><span className="pp-num">5.</span> No Guarantee of Business Results</h2>
              <p>Bedrock Standard works to improve the strategic, operational, commercial and growth conditions of the businesses we work with. However, business outcomes depend on numerous factors outside our control.</p>
              <p>Accordingly, unless expressly guaranteed in a written agreement:</p>
              <ul>
                <li>We do not guarantee revenue</li>
                <li>We do not guarantee profit</li>
                <li>We do not guarantee investment returns</li>
                <li>We do not guarantee customer acquisition</li>
                <li>We do not guarantee rankings or advertising performance</li>
                <li>We do not guarantee funding</li>
                <li>We do not guarantee market acceptance</li>
                <li>We do not guarantee business valuation</li>
                <li>We do not guarantee any particular commercial outcome</li>
              </ul>
              <p>Any forecasts, projections, estimates or strategic recommendations are based on information and assumptions available at the relevant time and are not guarantees of future performance.</p>
            </section>

            <section id="engagements">
              <h2><span className="pp-num">6.</span> Services &amp; Engagements</h2>
              <p>A request made through the Website does not automatically create a client relationship.</p>
              <p>Submitting a contact form, sending an email, completing a diagnostic, requesting a proposal or communicating with Bedrock Standard does not obligate either party to enter into an engagement.</p>
              <p>An engagement becomes binding only when the parties enter into an applicable written agreement, proposal, statement of work, engagement letter or other arrangement accepted by both parties.</p>
              <p>The applicable engagement documentation may specify:</p>
              <ul>
                <li>Scope</li>
                <li>Deliverables</li>
                <li>Milestones</li>
                <li>Timelines</li>
                <li>Responsibilities</li>
                <li>Fees</li>
                <li>Taxes</li>
                <li>Payment terms</li>
                <li>Intellectual property</li>
                <li>Confidentiality</li>
                <li>Third-party costs</li>
                <li>Revision limits</li>
                <li>Termination rights</li>
                <li>Acceptance criteria</li>
                <li>Other commercial terms</li>
              </ul>
            </section>

            <section id="fees">
              <h2><span className="pp-num">7.</span> Fees &amp; Payment</h2>
              <p>Fees for services are determined by the applicable commercial agreement. Depending on the mandate, Bedrock Standard may structure engagements as:</p>
              <ul>
                <li>Fixed Fee</li>
                <li>Retainer</li>
                <li>Performance</li>
                <li>Equity</li>
                <li>Hybrid</li>
              </ul>
              <p>Unless otherwise agreed in writing:</p>
              <ul>
                <li>Invoices are payable within the period stated on the applicable invoice or agreement</li>
                <li>Applicable taxes, including GST where applicable, are charged in addition to fees</li>
                <li>Third-party costs may be charged separately</li>
                <li>Advertising spend, software subscriptions, hosting, domains, production expenses, travel, specialist vendors and similar external costs are not included unless expressly stated</li>
                <li>Delayed payments may result in suspension of work</li>
                <li>Work may resume once outstanding amounts have been resolved</li>
                <li>Payment obligations accrued before termination remain payable</li>
              </ul>
              <p>Where an engagement is structured around performance, equity or a hybrid arrangement, the specific agreement will govern the calculation, measurement, timing and conditions of any consideration.</p>
            </section>

            <section id="third-party">
              <h2><span className="pp-num">8.</span> Third-Party Services</h2>
              <p>Some work may require the use of third-party platforms, software, advertising networks, hosting providers, APIs, payment processors, analytics systems, cloud services or specialist suppliers.</p>
              <p>Third-party services are subject to their own terms and policies. Bedrock Standard is not responsible for:</p>
              <ul>
                <li>Changes to third-party platforms</li>
                <li>Outages</li>
                <li>Suspension of third-party accounts</li>
                <li>Algorithm changes</li>
                <li>API changes</li>
                <li>Third-party pricing</li>
                <li>Third-party security incidents</li>
                <li>Third-party policies</li>
              </ul>
              <p>Where reasonably possible, we may assist clients in addressing issues involving third-party providers, but such assistance does not make Bedrock Standard responsible for the third party&apos;s conduct or performance.</p>
            </section>

            <section id="ip">
              <h2><span className="pp-num">9.</span> Intellectual Property</h2>
              <p>Unless otherwise agreed in writing, the Website and its underlying materials remain the property of Bedrock Standard or its licensors. This includes, where applicable:</p>
              <ul>
                <li>Trademarks</li>
                <li>Logos</li>
                <li>Brand assets</li>
                <li>Written content</li>
                <li>Visual systems</li>
                <li>Graphics</li>
                <li>Photographs</li>
                <li>Videos</li>
                <li>Layouts</li>
                <li>Designs</li>
                <li>Software</li>
                <li>Source code</li>
                <li>Methodologies</li>
                <li>Frameworks</li>
                <li>Templates</li>
                <li>Processes</li>
                <li>Systems</li>
                <li>Documentation</li>
                <li>Other proprietary materials</li>
              </ul>
              <p>You may not reproduce, distribute, modify, sell, licence, publish or commercially exploit Website materials without our prior written permission.</p>
            </section>

            <section id="client-work">
              <h2><span className="pp-num">10.</span> Client Work &amp; Ownership</h2>
              <p>Ownership of work created specifically for a client is governed by the applicable engagement agreement.</p>
              <p>Unless otherwise agreed, payment of applicable fees does not automatically transfer ownership of:</p>
              <ul>
                <li>Bedrock Standard&apos;s pre-existing intellectual property</li>
                <li>Proprietary frameworks</li>
                <li>Methodologies</li>
                <li>Templates</li>
                <li>Systems</li>
                <li>Reusable components</li>
                <li>Know-how</li>
                <li>Internal processes</li>
                <li>Software libraries</li>
                <li>Tools</li>
                <li>Concepts not ultimately selected</li>
                <li>Unused proposals</li>
                <li>Materials licensed from third parties</li>
              </ul>
              <p>Where client ownership is granted, such transfer is subject to payment of all amounts due under the applicable engagement.</p>
            </section>

            <section id="portfolio">
              <h2><span className="pp-num">11.</span> Portfolio &amp; Case Studies</h2>
              <p>Unless the applicable client agreement states otherwise, Bedrock Standard may identify a client relationship and display completed work for portfolio, credentials, marketing, presentation or case-study purposes.</p>
              <p>We will not knowingly disclose confidential information as part of such use.</p>
              <p>A client may request reasonable restrictions on public disclosure through the applicable engagement agreement.</p>
            </section>

            <section id="confidential">
              <h2><span className="pp-num">12.</span> Confidential Information</h2>
              <p>Information disclosed by a client to Bedrock Standard that is identified as confidential or that a reasonable person would understand to be confidential will be treated as confidential, subject to the terms of the applicable engagement.</p>
              <p>Confidential information does not include information that:</p>
              <ul>
                <li>Is publicly available without breach</li>
                <li>Was already lawfully known to us</li>
                <li>Is independently developed without use of confidential information</li>
                <li>Is lawfully received from another source without confidentiality restrictions</li>
                <li>Is required to be disclosed by law or lawful authority</li>
              </ul>
              <p>More detailed confidentiality obligations may be contained in a separate NDA or client agreement.</p>
            </section>

            <section id="submissions">
              <h2><span className="pp-num">13.</span> User Submissions</h2>
              <p>If you submit information, ideas, feedback, enquiries, documents or other material through the Website, you confirm that:</p>
              <ul>
                <li>You have the right to provide that material</li>
                <li>Providing it does not violate another person&apos;s rights</li>
                <li>It does not contain unlawful or malicious material</li>
                <li>The information is reasonably accurate</li>
              </ul>
              <p>We may use information submitted to us for the purpose for which it was provided and as otherwise described in our <a href="/privacy-policy">Privacy Policy</a>.</p>
            </section>

            <section id="availability">
              <h2><span className="pp-num">14.</span> Website Availability</h2>
              <p>We do not guarantee that the Website will:</p>
              <ul>
                <li>Always be available</li>
                <li>Operate without interruption</li>
                <li>Be error-free</li>
                <li>Be completely secure</li>
                <li>Be compatible with every device or browser</li>
                <li>Remain unchanged</li>
              </ul>
              <p>We may modify, suspend or discontinue any part of the Website without prior notice.</p>
            </section>

            <section id="third-party-links">
              <h2><span className="pp-num">15.</span> Links to Third-Party Websites</h2>
              <p>The Website may contain links to third-party websites or services. Such links are provided for convenience.</p>
              <p>Bedrock Standard does not control and is not responsible for third-party websites, their content, availability, security, privacy practices or terms. Your use of third-party websites is subject to their own terms and policies.</p>
            </section>

            <section id="warranties">
              <h2><span className="pp-num">16.</span> Warranties</h2>
              <p>To the maximum extent permitted by applicable law, the Website and its content are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis.</p>
              <p>We disclaim warranties that cannot lawfully be excluded, and otherwise disclaim implied warranties relating to:</p>
              <ul>
                <li>Merchantability</li>
                <li>Fitness for a particular purpose</li>
                <li>Non-infringement</li>
                <li>Uninterrupted availability</li>
                <li>Accuracy or completeness</li>
              </ul>
              <p>Nothing in these Terms excludes a warranty or right that cannot legally be excluded.</p>
            </section>

            <section id="liability">
              <h2><span className="pp-num">17.</span> Limitation of Liability</h2>
              <p>To the maximum extent permitted by law, Bedrock Standard and its directors, officers, employees, contractors and affiliates will not be liable for indirect, incidental, special, consequential or punitive losses arising from your use of the Website.</p>
              <p>This includes, where legally permissible:</p>
              <ul>
                <li>Loss of profits</li>
                <li>Loss of revenue</li>
                <li>Loss of business opportunity</li>
                <li>Loss of anticipated savings</li>
                <li>Loss of goodwill</li>
                <li>Loss of data</li>
                <li>Business interruption</li>
              </ul>
              <p>For client engagements, liability will be governed primarily by the applicable engagement agreement. Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited.</p>
            </section>

            <section id="indemnification">
              <h2><span className="pp-num">18.</span> Indemnification</h2>
              <p>To the extent permitted by law, you agree to indemnify and hold harmless Bedrock Standard and its directors, officers, employees, contractors and affiliates from claims, losses, liabilities, damages and reasonable expenses arising from:</p>
              <ul>
                <li>Your unlawful use of the Website</li>
                <li>Your breach of these Terms</li>
                <li>Your violation of another person&apos;s rights</li>
                <li>Information or material you knowingly provide in violation of applicable law or third-party rights</li>
              </ul>
            </section>

            <section id="suspension">
              <h2><span className="pp-num">19.</span> Suspension &amp; Termination</h2>
              <p>We may suspend or terminate your access to the Website where reasonably necessary, including where we believe you have breached these Terms or used the Website unlawfully.</p>
              <p>Termination will not affect rights or obligations that accrued before termination.</p>
              <p>Client engagements may be terminated only in accordance with the applicable engagement agreement.</p>
            </section>

            <section id="governing-law">
              <h2><span className="pp-num">20.</span> Governing Law</h2>
              <p>These Terms shall be governed by and interpreted in accordance with the <strong>laws of India</strong>.</p>
              <p>Subject to any mandatory statutory rights or applicable dispute-resolution provisions, courts having appropriate jurisdiction in <strong>Hyderabad, Telangana, India</strong> shall have jurisdiction over disputes arising from these Terms.</p>
              <p>For client engagements containing an arbitration clause, the dispute-resolution mechanism contained in that agreement will apply.</p>
            </section>

            <section id="changes">
              <h2><span className="pp-num">21.</span> Changes to These Terms</h2>
              <p>We may update these Terms from time to time. The updated version will be published on this Website with a revised &ldquo;Last Updated&rdquo; date.</p>
              <p>Your continued use of the Website following an update constitutes acceptance of the revised Terms to the extent permitted by law.</p>
            </section>

            <section id="severability">
              <h2><span className="pp-num">22.</span> Severability</h2>
              <p>If any provision of these Terms is found to be invalid, unlawful or unenforceable, that provision will be modified or severed to the minimum extent necessary, and the remaining provisions will continue in effect.</p>
            </section>

            <section id="entire-agreement">
              <h2><span className="pp-num">23.</span> Entire Agreement</h2>
              <p>These Terms constitute the agreement governing your use of the Website.</p>
              <p>For client services, the applicable proposal, statement of work, engagement letter, master services agreement or other written agreement will govern the relevant engagement.</p>
            </section>

            <section id="contact">
              <h2><span className="pp-num">24.</span> Contact</h2>
              <p>For questions regarding these Terms:</p>
              <address className="pp-address">
                <strong>Bedrock Standard</strong><br />
                Legal Entity: [LEGAL ENTITY NAME]<br />
                Registered Address: [REGISTERED ADDRESS]<br />
                Email: <a href="mailto:[LEGAL/GENERAL EMAIL]">[LEGAL/GENERAL EMAIL]</a><br />
                Website: [WEBSITE DOMAIN]
              </address>
            </section>

          </div>
        </article>
      </main>
    </>
  );
}
