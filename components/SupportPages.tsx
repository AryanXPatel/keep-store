import React, { useEffect } from 'react';

// Shared Layout Component
const PageLayout: React.FC<{ title: string; subtitle?: string; children: React.ReactNode }> = ({ title, subtitle, children }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white animate-fade-in flex flex-col md:flex-row">
      {/* Sticky Sidebar (Title) */}
      <div className="w-full md:w-1/3 md:h-screen md:sticky md:top-16 bg-gray-50 border-b md:border-b-0 md:border-r border-black p-8 md:p-12 flex flex-col justify-center">
        <h1 className="text-3xl md:text-4xl font-medium mb-4">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500 font-serif italic">{subtitle}</p>}
      </div>

      {/* Scrollable Content */}
      <div className="w-full md:w-2/3 p-8 md:p-20">
        <div className="max-w-2xl prose prose-sm prose-headings:font-medium prose-headings:tracking-wide prose-p:text-gray-600">
          {children}
        </div>
      </div>
    </div>
  );
};

export const Shipping: React.FC = () => (
  <PageLayout title="Shipping & Returns" subtitle="Logistics & Policies">
    <div className="space-y-12">
      <section>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Shipping Policy</h3>
        <p className="text-sm leading-relaxed text-gray-600 mb-4">
          We process orders within 1-2 business days. You will receive a shipping confirmation email with tracking information as soon as your order leaves our warehouse.
        </p>
        <p className="text-sm leading-relaxed text-gray-600">
          We offer free standard shipping on all domestic orders over $250. For orders under $250, a flat rate of $15 applies. Expedited shipping options are available at checkout.
        </p>
      </section>

      <section>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4">International Shipping</h3>
        <p className="text-sm leading-relaxed text-gray-600">
          We ship to most countries worldwide. International shipping costs are calculated based on weight and destination. Please note that international customers are responsible for all customs duties, taxes, and fees incurred upon delivery.
        </p>
      </section>

      <section>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Returns & Exchanges</h3>
        <p className="text-sm leading-relaxed text-gray-600 mb-4">
          If you are not completely satisfied with your purchase, you may return it within 30 days of receipt. Items must be unworn, unwashed, and in their original packaging with all tags attached.
        </p>
        <p className="text-sm leading-relaxed text-gray-600">
          To initiate a return, please visit our Returns Portal using your order number and email address. Once your return is received and inspected, we will notify you of the approval or rejection of your refund.
        </p>
      </section>
    </div>
  </PageLayout>
);

export const Terms: React.FC = () => (
  <PageLayout title="Terms of Service" subtitle="Last Updated: Jan 2025">
    <div className="space-y-12">
      <section>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4">1. Overview</h3>
        <p className="text-sm leading-relaxed text-gray-600">
          This website is operated by Keep Store. Throughout the site, the terms "we", "us" and "our" refer to Keep Store. Keep Store offers this website, including all information, tools and services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies and notices stated here.
        </p>
      </section>
      <section>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4">2. Online Store Terms</h3>
        <p className="text-sm leading-relaxed text-gray-600">
          By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence. You may not use our products for any illegal or unauthorized purpose nor may you, in the use of the Service, violate any laws in your jurisdiction.
        </p>
      </section>
      <section>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4">3. Products and Services</h3>
        <p className="text-sm leading-relaxed text-gray-600">
          Certain products or services may be available exclusively online through the website. These products or services may have limited quantities and are subject to return or exchange only according to our Return Policy. We have made every effort to display as accurately as possible the colors and images of our products.
        </p>
      </section>
    </div>
  </PageLayout>
);

export const Privacy: React.FC = () => (
  <PageLayout title="Privacy Policy" subtitle="Your Data & Security">
    <div className="space-y-12">
      <section>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Data Collection</h3>
        <p className="text-sm leading-relaxed text-gray-600">
          When you make a purchase from our store, as part of the buying and selling process, we collect the personal information you give us such as your name, address and email address. When you browse our store, we also automatically receive your computer’s internet protocol (IP) address.
        </p>
      </section>
      <section>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Consent</h3>
        <p className="text-sm leading-relaxed text-gray-600">
          How do you get my consent? When you provide us with personal information to complete a transaction, verify your credit card, place an order, arrange for a delivery or return a purchase, we imply that you consent to our collecting it and using it for that specific reason only.
        </p>
      </section>
      <section>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Security</h3>
        <p className="text-sm leading-relaxed text-gray-600">
          To protect your personal information, we take reasonable precautions and follow industry best practices to make sure it is not inappropriately lost, misused, accessed, disclosed, altered or destroyed.
        </p>
      </section>
    </div>
  </PageLayout>
);