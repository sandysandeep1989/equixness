import React, { useEffect } from 'react';
import { SectionTag } from './SectionTag';
import { navigate } from '../lib/router';

export type LegalPageId = 'disclaimer' | 'privacy-policy' | 'terms-of-use' | 'cookie-policy';

interface LegalSection {
  heading?: string;
  paragraphs: string[];
}

interface LegalContent {
  title: string;
  tag: string;
  updated: string;
  sections: LegalSection[];
}

const LEGAL_CONTENT: Record<LegalPageId, LegalContent> = {
  'disclaimer': {
    title: 'Disclaimer',
    tag: 'LEGAL',
    updated: 'Last updated: September 2026',
    sections: [
      {
        paragraphs: [
          'The information presented on this website is for general informational purposes only and does not constitute an offer, invitation, solicitation, investment recommendation or guarantee of any return.',
          'Information relating to transactions, securities, companies or market opportunities is subject to applicable laws, eligibility requirements, availability and transaction-specific documentation.',
          'Any transaction or securities-related execution, where applicable, is undertaken through the relevant authorised and regulated market participant.',
          'Nothing on this website should be construed as investment advice or a recommendation to buy, sell or otherwise deal in any security.',
          'Visitors should undertake their own independent assessment and obtain appropriate professional advice before making any investment or transaction decision.',
        ],
      },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    tag: 'LEGAL',
    updated: 'Last updated: September 2026',
    sections: [
      {
        heading: 'Information We Collect',
        paragraphs: [
          'When you use the contact form on this website or communicate with us by email, we may collect personal information that you voluntarily provide, including your full name, email address, phone number and the contents of your message.',
        ],
      },
      {
        heading: 'How We Use Your Information',
        paragraphs: [
          'Information you provide is used to respond to your enquiry, communicate with you about relevant opportunities or transactions where appropriate, and maintain records of our correspondence.',
          'We do not sell, rent or trade your personal information to third parties for marketing purposes.',
        ],
      },
      {
        heading: 'Sharing of Information',
        paragraphs: [
          'We may share information with service providers who assist in operating this website and processing communications (such as email delivery services), and where required by applicable law, regulation or legal process.',
        ],
      },
      {
        heading: 'Data Retention and Security',
        paragraphs: [
          'We retain personal information only for as long as reasonably necessary for the purposes described above or as required by law. We take reasonable technical and organisational measures to protect the information you provide against unauthorised access, alteration or disclosure.',
        ],
      },
      {
        heading: 'Your Rights',
        paragraphs: [
          'You may request access to, correction of, or deletion of your personal information by contacting us at aryan@equinexx.in.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'For any questions relating to this Privacy Policy, please contact us at aryan@equinexx.in.',
        ],
      },
    ],
  },
  'terms-of-use': {
    title: 'Terms of Use',
    tag: 'LEGAL',
    updated: 'Last updated: September 2026',
    sections: [
      {
        heading: 'Acceptance of Terms',
        paragraphs: [
          'By accessing or using this website, you agree to be bound by these Terms of Use. If you do not agree with these terms, please do not use this website.',
        ],
      },
      {
        heading: 'Use of the Website',
        paragraphs: [
          'This website and its content are provided for general informational purposes only. You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of, or restrict the use of this website by, any third party.',
        ],
      },
      {
        heading: 'Content and Intellectual Property',
        paragraphs: [
          'All content on this website, including text, graphics, logos and design elements, is the property of Equinexx Wolfex LLP or its licensors and is protected by applicable intellectual property laws. No content may be reproduced, distributed or transmitted without prior written consent.',
        ],
      },
      {
        heading: 'Communications',
        paragraphs: [
          'Submitting an enquiry through this website does not create any client, advisory or fiduciary relationship. Any engagement is subject to separate documentation, eligibility requirements and applicable regulations.',
        ],
      },
      {
        heading: 'No Offer or Advice',
        paragraphs: [
          'Nothing on this website constitutes an offer, invitation, solicitation, investment advice or a recommendation to buy, sell or otherwise deal in any security. Please refer to our Disclaimer for further details.',
        ],
      },
      {
        heading: 'Limitation of Liability',
        paragraphs: [
          'To the maximum extent permitted by applicable law, Equinexx Wolfex LLP shall not be liable for any direct, indirect, incidental, consequential or other loss or damage arising from your use of, or reliance on, this website or its content.',
        ],
      },
      {
        heading: 'Changes to These Terms',
        paragraphs: [
          'We may update these Terms of Use from time to time. Continued use of the website after changes are published constitutes acceptance of the revised terms.',
        ],
      },
      {
        heading: 'Governing Law',
        paragraphs: [
          'These Terms of Use are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the courts at Delhi.',
        ],
      },
    ],
  },
  'cookie-policy': {
    title: 'Cookie Policy',
    tag: 'LEGAL',
    updated: 'Last updated: September 2026',
    sections: [
      {
        heading: 'What Are Cookies',
        paragraphs: [
          'Cookies are small text files stored on your device when you visit a website. They are widely used to make websites work efficiently and to provide information to website operators.',
        ],
      },
      {
        heading: 'How We Use Cookies',
        paragraphs: [
          'This website is designed to operate with minimal use of cookies. We do not use cookies for advertising or cross-site tracking.',
          'Third-party services used by this website (such as font delivery services) may set their own cookies or collect limited technical information. These are governed by the respective providers\u2019 policies.',
        ],
      },
      {
        heading: 'Managing Cookies',
        paragraphs: [
          'Most web browsers allow you to control cookies through browser settings, including blocking or deleting cookies. Restricting cookies may affect the functionality of some websites.',
        ],
      },
      {
        heading: 'Changes to This Policy',
        paragraphs: [
          'If we introduce analytics, tracking technologies or additional cookies in the future, this policy will be updated accordingly.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'For any questions relating to this Cookie Policy, please contact us at aryan@equinexx.in.',
        ],
      },
    ],
  },
};

interface LegalPageProps {
  page: LegalPageId;
}

export const LegalPage: React.FC<LegalPageProps> = ({ page }) => {
  const content = LEGAL_CONTENT[page];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [page]);

  return (
    <section className="relative min-h-screen pt-36 sm:pt-40 pb-24 px-6 md:px-12 lg:px-20 xl:px-[100px] bg-[#F9F0E1] border-b border-[#242323]/10">
      {/* Background Architectural Grid Lines */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-80"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(36, 35, 35, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(36, 35, 35, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '90px 90px',
        }}
      />

      <div className="relative z-10 max-w-[900px] mx-auto">
        <div className="mb-8">
          <SectionTag label={content.tag} />
        </div>

        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#242323] mb-4">
          {content.title}
        </h1>

        <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#242323]/50 mb-12">
          {content.updated}
        </p>

        <div className="space-y-10">
          {content.sections.map((section, idx) => (
            <div key={idx} className="space-y-4">
              {section.heading && (
                <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#74251F]">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm sm:text-base leading-relaxed text-[#242323]/80 font-sans-editorial"
                >
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-[#242323]/15">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
              window.scrollTo({ top: 0 });
            }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#74251F] hover:bg-[#5A1C17] text-[#FFFFFF] text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer"
          >
            <span>&larr;</span>
            <span>BACK TO HOME</span>
          </a>
        </div>
      </div>
    </section>
  );
};
