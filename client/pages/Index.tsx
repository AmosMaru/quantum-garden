import React, { useState } from 'react';

// Navigation Component
const Navigation = () => {
  return (
    <nav className="flex w-full justify-between items-center px-[100px] py-4">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.9986 5.53472L35.5997 0.349121L30.464 18.0001L35.5997 35.6012L17.9986 30.4655L0.347656 35.6012L5.53325 18.0001L0.347656 0.349121L17.9986 5.53472Z" fill="black"/>
        </svg>
        <svg width="172" height="29" viewBox="0 0 172 29" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.919922 28V0H12.0399C13.7466 0 15.2666 0.346667 16.5999 1.04C17.9599 1.70667 19.0133 2.66667 19.7599 3.92C20.5333 5.14667 20.9199 6.62667 20.9199 8.36V8.88C20.9199 10.6133 20.5199 12.1067 19.7199 13.36C18.9466 14.6133 17.8933 15.5733 16.5599 16.24C15.2266 16.9067 13.7199 17.24 12.0399 17.24H5.23992V28H0.919922ZM5.23992 13.32H11.5999C13.1199 13.32 14.3333 12.92 15.2399 12.12C16.1466 11.32 16.5999 10.2267 16.5999 8.84V8.44C16.5999 7.02667 16.1466 5.92 15.2399 5.12C14.3333 4.32 13.1199 3.92 11.5999 3.92H5.23992V13.32Z" fill="black"/>
          <path d="M33.8346 28.56C31.8613 28.56 30.1013 28.16 28.5546 27.36C27.0346 26.5333 25.8346 25.36 24.9546 23.84C24.0746 22.32 23.6346 20.52 23.6346 18.44V17.84C23.6346 15.76 24.0746 13.9733 24.9546 12.48C25.8346 10.96 27.0346 9.78667 28.5546 8.96C30.1013 8.13333 31.8613 7.72 33.8346 7.72C35.8079 7.72 37.5679 8.13333 39.1146 8.96C40.6613 9.78667 41.8746 10.96 42.7546 12.48C43.6346 13.9733 44.0746 15.76 44.0746 17.84V18.44C44.0746 20.52 43.6346 22.32 42.7546 23.84C41.8746 25.36 40.6613 26.5333 39.1146 27.36C37.5679 28.16 35.8079 28.56 33.8346 28.56ZM33.8346 24.88C35.6479 24.88 37.1146 24.3067 38.2346 23.16C39.3813 21.9867 39.9546 20.3733 39.9546 18.32V17.96C39.9546 15.9067 39.3946 14.3067 38.2746 13.16C37.1546 11.9867 35.6746 11.4 33.8346 11.4C32.0479 11.4 30.5813 11.9867 29.4346 13.16C28.3146 14.3067 27.7546 15.9067 27.7546 17.96V18.32C27.7546 20.3733 28.3146 21.9867 29.4346 23.16C30.5813 24.3067 32.0479 24.88 33.8346 24.88Z" fill="black"/>
          <path d="M57.284 28.56C54.7773 28.56 52.6973 28 51.044 26.88C49.3907 25.76 48.3773 24.0667 48.004 21.8L51.844 20.88C52.0573 21.9733 52.4173 22.84 52.924 23.48C53.4307 24.12 54.0573 24.5733 54.804 24.84C55.5773 25.1067 56.404 25.24 57.284 25.24C58.5907 25.24 59.5906 24.9867 60.284 24.48C61.004 23.9733 61.364 23.32 61.364 22.52C61.364 21.72 61.0307 21.1333 60.364 20.76C59.6973 20.3867 58.7107 20.08 57.404 19.84L56.044 19.6C54.7107 19.36 53.4973 19.0133 52.404 18.56C51.3106 18.1067 50.444 17.48 49.804 16.68C49.164 15.88 48.844 14.8533 48.844 13.6C48.844 11.7333 49.5373 10.2933 50.924 9.28C52.3106 8.24 54.1506 7.72 56.444 7.72C58.6573 7.72 60.4706 8.22667 61.884 9.24C63.324 10.2267 64.2573 11.5733 64.684 13.28L60.844 14.36C60.604 13.16 60.0973 12.32 59.324 11.84C58.5506 11.3333 57.5906 11.08 56.444 11.08C55.324 11.08 54.444 11.2933 53.804 11.72C53.164 12.12 52.844 12.6933 52.844 13.44C52.844 14.24 53.1507 14.8267 53.764 15.2C54.404 15.5733 55.2573 15.8533 56.324 16.04L57.724 16.28C59.1373 16.52 60.4306 16.8533 61.604 17.28C62.7773 17.7067 63.6973 18.32 64.364 19.12C65.0573 19.92 65.404 20.9867 65.404 22.32C65.404 24.2933 64.6707 25.8267 63.204 26.92C61.7373 28.0133 59.764 28.56 57.284 28.56Z" fill="black"/>
          <path d="M70.2196 28V8.28H74.3396V28H70.2196ZM72.2996 5.6C71.4996 5.6 70.8196 5.34667 70.2596 4.84C69.7263 4.30667 69.4596 3.62667 69.4596 2.8C69.4596 1.97333 69.7263 1.30667 70.2596 0.800001C70.8196 0.266667 71.4996 0 72.2996 0C73.1263 0 73.8063 0.266667 74.3396 0.800001C74.8729 1.30667 75.1396 1.97333 75.1396 2.8C75.1396 3.62667 74.8729 4.30667 74.3396 4.84C73.8063 5.34667 73.1263 5.6 72.2996 5.6Z" fill="black"/>
          <path d="M87.854 28C86.654 28 85.694 27.64 84.974 26.92C84.2806 26.2 83.934 25.24 83.934 24.04V11.76H78.494V8.28H83.934V1.76H88.054V8.28H93.934V11.76H88.054V23.32C88.054 24.12 88.4273 24.52 89.174 24.52H93.294V28H87.854Z" fill="black"/>
          <path d="M98.7743 28V8.28H102.894V28H98.7743ZM100.854 5.6C100.054 5.6 99.3743 5.34667 98.8143 4.84C98.281 4.30667 98.0143 3.62667 98.0143 2.8C98.0143 1.97333 98.281 1.30667 98.8143 0.800001C99.3743 0.266667 100.054 0 100.854 0C101.681 0 102.361 0.266667 102.894 0.800001C103.428 1.30667 103.694 1.97333 103.694 2.8C103.694 3.62667 103.428 4.30667 102.894 4.84C102.361 5.34667 101.681 5.6 100.854 5.6Z" fill="black"/>
          <path d="M113.569 28L106.929 8.28H111.289L116.529 24.96H117.169L122.409 8.28H126.769L120.129 28H113.569Z" fill="black"/>
          <path d="M138.326 28.36C136.833 28.36 135.5 28.0267 134.326 27.36C133.153 26.6933 132.233 25.7467 131.566 24.52C130.9 23.2933 130.566 21.8267 130.566 20.12V8.28H134.686V19.84C134.686 21.5467 135.113 22.8133 135.966 23.64C136.82 24.44 138.006 24.84 139.526 24.84C141.206 24.84 142.553 24.28 143.566 23.16C144.606 22.0133 145.126 20.3733 145.126 18.24V8.28H149.246V28H145.206V25.04H144.566C144.193 25.84 143.526 26.6 142.566 27.32C141.606 28.0133 140.193 28.36 138.326 28.36Z" fill="black"/>
          <path d="M163.417 28.56C160.91 28.56 158.83 28 157.177 26.88C155.523 25.76 154.51 24.0667 154.137 21.8L157.977 20.88C158.19 21.9733 158.55 22.84 159.057 23.48C159.563 24.12 160.19 24.5733 160.937 24.84C161.71 25.1067 162.537 25.24 163.417 25.24C164.723 25.24 165.723 24.9867 166.417 24.48C167.137 23.9733 167.497 23.32 167.497 22.52C167.497 21.72 167.163 21.1333 166.497 20.76C165.83 20.3867 164.843 20.08 163.537 19.84L162.177 19.6C160.843 19.36 159.63 19.0133 158.537 18.56C157.443 18.1067 156.577 17.48 155.937 16.68C155.297 15.88 154.977 14.8533 154.977 13.6C154.977 11.7333 155.67 10.2933 157.057 9.28C158.443 8.24 160.283 7.72 162.577 7.72C164.79 7.72 166.603 8.22667 168.017 9.24C169.457 10.2267 170.39 11.5733 170.817 13.28L166.977 14.36C166.737 13.16 166.23 12.32 165.457 11.84C164.683 11.3333 163.723 11.08 162.577 11.08C161.457 11.08 160.577 11.2933 159.937 11.72C159.297 12.12 158.977 12.6933 158.977 13.44C158.977 14.24 159.283 14.8267 159.897 15.2C160.537 15.5733 161.39 15.8533 162.457 16.04L163.857 16.28C165.27 16.52 166.563 16.8533 167.737 17.28C168.91 17.7067 169.83 18.32 170.497 19.12C171.19 19.92 171.537 20.9867 171.537 22.32C171.537 24.2933 170.803 25.8267 169.337 26.92C167.87 28.0133 165.897 28.56 163.417 28.56Z" fill="black"/>
        </svg>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-10">
        <a href="#" className="text-xl text-black hover:text-green transition-colors">About us</a>
        <a href="#" className="text-xl text-black hover:text-green transition-colors">Services</a>
        <a href="#" className="text-xl text-black hover:text-green transition-colors">Use Cases</a>
        <a href="#" className="text-xl text-black hover:text-green transition-colors">Pricing</a>
        <a href="#" className="text-xl text-black hover:text-green transition-colors">Blog</a>
        <button className="px-[35px] py-5 border border-dark rounded-[14px] text-xl text-black hover:bg-dark hover:text-white transition-colors">
          Request a quote
        </button>
      </div>
    </nav>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="flex w-full justify-between items-start px-[100px] py-16">
      <div className="flex flex-col gap-[35px] max-w-[531px]">
        <h1 className="text-6xl font-medium text-black leading-tight">
          Navigating the digital landscape for success
        </h1>
        <p className="text-xl text-black leading-7 max-w-[498px]">
          Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
        </p>
        <button className="px-[35px] py-5 bg-dark rounded-[14px] text-xl text-white hover:bg-black transition-colors w-fit">
          Book a consultation
        </button>
      </div>
      <div className="flex-shrink-0">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/8bbf77b40b9601e987bca5299efa43e822d6e66f?width=1201" 
          alt="Digital marketing illustration" 
          className="w-[600px] h-[515px] object-contain"
        />
      </div>
    </section>
  );
};

// Company Logos Section
const CompanyLogos = () => {
  const logos = [
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/amazon-logo", alt: "Amazon", width: "124px" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/dribbble-logo", alt: "Dribbble", width: "126px" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/hubspot-logo", alt: "HubSpot", width: "129px" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/notion-logo", alt: "Notion", width: "146px" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/netflix-logo", alt: "Netflix", width: "125px" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/zoom-logo", alt: "Zoom", width: "111px" },
  ];

  return (
    <section className="flex w-full justify-between items-center px-[100px] py-8 grayscale">
      {logos.map((logo, index) => (
        <div key={index} className="flex items-center justify-center" style={{ width: logo.width }}>
          {/* Using placeholder colored blocks since actual logos aren't available */}
          <div className="bg-gray-200 h-12 rounded" style={{ width: logo.width }}>
            <span className="sr-only">{logo.alt}</span>
          </div>
        </div>
      ))}
    </section>
  );
};

// Service Card Component
const ServiceCard = ({ title, bgColor, textColor, linkColor, illustration, shadow = true }) => {
  return (
    <div className={`flex w-[600px] p-[50px] justify-between items-center rounded-45 border border-dark ${bgColor} ${shadow ? 'shadow-card' : ''}`}>
      <div className="flex flex-col gap-[93px]">
        <div className="flex flex-col">
          <div className={`inline-block px-2 py-1 rounded-lg ${textColor === 'text-white' ? 'bg-white' : 'bg-green'} w-fit`}>
            <span className={`text-3xl font-medium ${textColor === 'text-white' ? 'text-black' : 'text-black'}`}>
              {title.split(' ')[0]} {title.split(' ')[1]}
            </span>
          </div>
          <div className={`inline-block px-2 py-1 rounded-lg ${textColor === 'text-white' ? 'bg-white' : 'bg-green'} w-fit mt-1`}>
            <span className={`text-3xl font-medium ${textColor === 'text-white' ? 'text-black' : 'text-black'}`}>
              {title.split(' ').slice(2).join(' ')}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className={`w-10 h-10 rounded-full ${linkColor === 'bg-white' ? 'bg-white' : 'bg-dark'} flex items-center justify-center`}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.25 13.701C0.532561 14.1152 0.286748 15.0326 0.700962 15.75C1.11518 16.4674 2.03256 16.7133 2.75 16.299L1.25 13.701ZM20.7694 5.38823C20.9838 4.58803 20.5089 3.76552 19.7087 3.55111L6.66874 0.0570541C5.86854 -0.157359 5.04603 0.317515 4.83162 1.11771C4.61721 1.91791 5.09208 2.74042 5.89228 2.95483L17.4834 6.06066L14.3776 17.6518C14.1631 18.452 14.638 19.2745 15.4382 19.4889C16.2384 19.7033 17.0609 19.2284 17.2753 18.4282L20.7694 5.38823ZM2.75 16.299L20.0705 6.29904L18.5705 3.70096L1.25 13.701L2.75 16.299Z" fill={linkColor === 'bg-white' ? '#B9FF66' : '#B9FF66'}/>
            </svg>
          </div>
          <span className={`text-xl ${linkColor === 'bg-white' ? 'text-white' : 'text-black'}`}>Learn more</span>
        </div>
      </div>
      <div className="w-[210px] h-[170px] flex items-center justify-center">
        <img src={illustration} alt={title} className="w-full h-full object-contain" />
      </div>
    </div>
  );
};

// Services Section
const ServicesSection = () => {
  return (
    <section className="w-full px-[100px] py-16">
      <div className="flex items-start gap-10 mb-16">
        <div className="inline-block px-2 py-1 bg-green rounded-lg">
          <h2 className="text-4xl font-medium text-black">Services</h2>
        </div>
        <p className="text-lg text-black max-w-[580px]">
          At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
        </p>
      </div>

      <div className="flex flex-col gap-10">
        {/* Row 1 */}
        <div className="flex gap-10">
          <ServiceCard
            title="Search engine optimization"
            bgColor="bg-grey"
            textColor="text-black"
            linkColor="bg-dark"
            illustration="https://api.builder.io/api/v1/image/assets/TEMP/048387c1112c64ef93beff48c98c8623b6e77374?width=420"
          />
          <ServiceCard
            title="Pay-per-click advertising"
            bgColor="bg-green"
            textColor="text-black"
            linkColor="bg-dark"
            illustration="https://api.builder.io/api/v1/image/assets/TEMP/81679049b6179585dabbf153f07f16e67b4eb133?width=420"
          />
        </div>

        {/* Row 2 */}
        <div className="flex gap-10">
          <ServiceCard
            title="Social Media Marketing"
            bgColor="bg-dark"
            textColor="text-white"
            linkColor="bg-white"
            illustration="https://api.builder.io/api/v1/image/assets/TEMP/5ebf29965852e8a7aebd637c84d3e4e4848cef76?width=418"
          />
          <ServiceCard
            title="Email Marketing"
            bgColor="bg-grey"
            textColor="text-black"
            linkColor="bg-dark"
            illustration="https://api.builder.io/api/v1/image/assets/TEMP/89c1f66479e22453f4d25819d03acbaea69d7fbe?width=420"
          />
        </div>

        {/* Row 3 */}
        <div className="flex gap-10">
          <ServiceCard
            title="Content Creation"
            bgColor="bg-green"
            textColor="text-black"
            linkColor="bg-dark"
            illustration="https://api.builder.io/api/v1/image/assets/TEMP/476e0e5cb063bf8e40c9970af12b0b74616c2a52?width=420"
          />
          <ServiceCard
            title="Analytics and Tracking"
            bgColor="bg-dark"
            textColor="text-white"
            linkColor="bg-white"
            illustration="https://api.builder.io/api/v1/image/assets/TEMP/e8daced146910d3163262dbb7f37162a92cb64e7?width=420"
          />
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  return (
    <section className="w-full px-[100px] py-16">
      <div className="w-full bg-grey rounded-45 p-[60px] flex items-center justify-between relative overflow-hidden">
        <div className="flex flex-col gap-6 max-w-[500px]">
          <h2 className="text-3xl font-medium text-black">Let's make things happen</h2>
          <p className="text-lg text-black">
            Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
          </p>
          <button className="px-[35px] py-5 bg-dark rounded-[14px] text-xl text-white hover:bg-black transition-colors w-fit">
            Get your free proposal
          </button>
        </div>
        
        {/* Decorative illustration */}
        <div className="absolute right-0 top-0 h-full flex items-center">
          <svg width="494" height="395" viewBox="0 0 494 395" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M169 163.5C215.644 163.5 257.858 167.471 288.398 173.887C303.673 177.095 316 180.91 324.497 185.13C328.746 187.24 332.011 189.439 334.208 191.694C336.403 193.948 337.5 196.222 337.5 198.5C337.5 200.778 336.403 203.052 334.208 205.306C332.011 207.561 328.746 209.76 324.497 211.87C316 216.09 303.673 219.905 288.398 223.113C257.858 229.529 215.644 233.5 169 233.5C122.356 233.5 80.1417 229.529 49.6016 223.113C34.3275 219.905 21.9997 216.09 13.5029 211.87C9.25392 209.76 5.98872 207.561 3.79199 205.306C1.59696 203.052 0.5 200.778 0.5 198.5C0.5 196.222 1.59696 193.948 3.79199 191.694C5.98872 189.439 9.25392 187.24 13.5029 185.13C21.9997 180.91 34.3275 177.095 49.6016 173.887C80.1417 167.471 122.356 163.5 169 163.5Z" stroke="black"/>
            <circle cx="152.5" cy="186.5" r="62" fill="black" stroke="black"/>
            <ellipse cx="132" cy="173" rx="10" ry="20" fill="white"/>
            <ellipse cx="173" cy="173" rx="10" ry="20" fill="white"/>
            <path d="M277 177L294.789 222.06L341.11 207.874L316.972 249.877L356.944 277.247L309.055 284.563L312.578 332.879L277 300L241.422 332.879L244.945 284.563L197.056 277.247L237.028 249.877L212.89 207.874L259.211 222.06L277 177Z" fill="#D9D9D9"/>
            <path d="M112.194 306.102L135.134 264L158.258 306.102L200.269 329.134L158.258 352.166L135.134 394.269L112.194 352.166L70 329.134L112.194 306.102Z" fill="#B9FF66"/>
          </svg>
        </div>
      </div>
    </section>
  );
};

// Case Studies Section
const CaseStudiesSection = () => {
  const caseStudies = [
    {
      description: "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales."
    },
    {
      description: "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic."
    },
    {
      description: "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales."
    }
  ];

  return (
    <section className="w-full px-[100px] py-16">
      <div className="flex items-start gap-10 mb-16">
        <div className="inline-block px-2 py-1 bg-green rounded-lg">
          <h2 className="text-4xl font-medium text-black">Case Studies</h2>
        </div>
        <p className="text-lg text-black max-w-[580px]">
          Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies
        </p>
      </div>

      <div className="bg-dark rounded-45 p-[70px] flex items-start gap-16">
        {caseStudies.map((study, index) => (
          <React.Fragment key={index}>
            <div className="flex flex-col gap-5 min-w-[286px]">
              <p className="text-lg text-white leading-normal">{study.description}</p>
              <div className="flex items-center gap-4">
                <span className="text-xl text-green">Learn more</span>
                <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.25 13.701C0.532561 14.1152 0.286748 15.0326 0.700962 15.75C1.11518 16.4674 2.03256 16.7133 2.75 16.299L1.25 13.701ZM20.7694 5.38823C20.9838 4.58803 20.5089 3.76552 19.7087 3.55111L6.66874 0.0570541C5.86854 -0.157359 5.04603 0.317515 4.83162 1.11771C4.61721 1.91791 5.09208 2.74042 5.89228 2.95483L17.4834 6.06066L14.3776 17.6518C14.1631 18.452 14.638 19.2745 15.4382 19.4889C16.2384 19.7033 17.0609 19.2284 17.2753 18.4282L20.7694 5.38823ZM2.75 16.299L20.0705 6.29904L18.5705 3.70096L1.25 13.701L2.75 16.299Z" fill="#B9FF66"/>
                </svg>
              </div>
            </div>
            {index < caseStudies.length - 1 && (
              <div className="w-px h-[186px] bg-white"></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

// Working Process Section
const WorkingProcessSection = () => {
  const [openCard, setOpenCard] = useState(0);
  
  const processes = [
    {
      number: "01",
      title: "Consultation",
      description: "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."
    },
    {
      number: "02",
      title: "Research and Strategy Development",
      description: ""
    },
    {
      number: "03",
      title: "Implementation",
      description: ""
    },
    {
      number: "04",
      title: "Monitoring and Optimization",
      description: ""
    },
    {
      number: "05",
      title: "Reporting and Communication",
      description: ""
    },
    {
      number: "06",
      title: "Continual Improvement",
      description: ""
    }
  ];

  return (
    <section className="w-full px-[100px] py-16">
      <div className="flex items-start gap-10 mb-16">
        <div className="inline-block px-2 py-1 bg-green rounded-lg">
          <h2 className="text-4xl font-medium text-black">Our Working Process</h2>
        </div>
        <p className="text-lg text-black max-w-[292px]">
          Step-by-Step Guide to Achieving Your Business Goals
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {processes.map((process, index) => (
          <div 
            key={index}
            className={`w-full border border-dark rounded-45 shadow-card ${
              index === openCard ? 'bg-green' : 'bg-grey'
            }`}
          >
            <div className="p-[41px] pb-8">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-6">
                  <span className="text-6xl font-medium text-black">{process.number}</span>
                  <h3 className="text-3xl font-medium text-black max-w-[612px]">{process.title}</h3>
                </div>
                <button 
                  onClick={() => setOpenCard(openCard === index ? -1 : index)}
                  className="w-[58px] h-[58px] rounded-full bg-grey border border-dark flex items-center justify-center"
                >
                  {openCard === index ? (
                    <svg width="18" height="4" viewBox="0 0 18 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 3.64V-0.5H17.76V3.64H0Z" fill="black"/>
                    </svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5.6 21.58V11.86H-4V6.22H5.6V-3.5H11.48V6.22H21.08V11.86H11.48V21.58H5.6Z" fill="#191A23"/>
                    </svg>
                  )}
                </button>
              </div>
              
              {openCard === index && process.description && (
                <>
                  <div className="w-full h-px bg-black my-8"></div>
                  <p className="text-lg text-black leading-normal max-w-[1114px]">
                    {process.description}
                  </p>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Team Section
const TeamSection = () => {
  const teamMembers = [
    {
      name: "John Smith",
      role: "CEO and Founder",
      experience: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/team1"
    },
    {
      name: "Jane Doe", 
      role: "Director of Operations",
      experience: "7+ years of experience in project management and team leadership. Strong organizational and communication skills",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/team2"
    },
    {
      name: "Michael Brown",
      role: "Senior SEO Specialist",
      experience: "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/team3"
    },
    {
      name: "Emily Johnson",
      role: "PPC Manager",
      experience: "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/team4"
    },
    {
      name: "Brian Williams",
      role: "Social Media Specialist",
      experience: "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/team5"
    },
    {
      name: "Sarah Kim",
      role: "Content Creator",
      experience: "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/team6"
    }
  ];

  return (
    <section className="w-full px-[100px] py-16">
      <div className="flex items-start gap-10 mb-16">
        <div className="inline-block px-2 py-1 bg-green rounded-lg">
          <h2 className="text-4xl font-medium text-black">Team</h2>
        </div>
        <p className="text-lg text-black max-w-[473px]">
          Meet the skilled and experienced team behind our successful digital marketing strategies
        </p>
      </div>

      <div className="grid grid-cols-3 gap-10 mb-10">
        {teamMembers.map((member, index) => (
          <div key={index} className="bg-white border border-dark rounded-45 shadow-card p-[35px]">
            <div className="flex flex-col gap-7">
              <div className="flex items-end gap-5">
                {/* Avatar placeholder with green overlay */}
                <div className="w-[98px] h-[98px] rounded-full bg-black relative overflow-hidden">
                  <div className="absolute inset-0 bg-green mix-blend-multiply"></div>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-xl font-medium text-black">{member.name}</h3>
                  <p className="text-lg text-black">{member.role}</p>
                </div>
                <div className="ml-auto">
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.318 16H3.813V4.6844H0.318V16Z" fill="#B9FF66"/>
                      <path d="M0 1.0719C0 2.1875 0.9 3.0906 2.065 3.0906C3.178 3.0906 4.078 2.1875 4.078 1.0719C4.078 -0.04375 3.178 -1 2.065 -1C0.9 -1 0 -0.04375 0 1.0719Z" fill="#B9FF66"/>
                      <path d="M13.452 16H17V9.7844C17 6.7562 16.312 4.3656 12.763 4.3656C11.069 4.3656 9.903 5.3219 9.427 6.225H9.374V4.6844H6.037V16H9.533V10.4219C9.533 8.9344 9.798 7.5 11.651 7.5C13.452 7.5 13.452 9.2 13.452 10.475V16Z" fill="#B9FF66"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="w-full h-px bg-black"></div>
              <p className="text-lg text-black leading-normal">{member.experience}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button className="px-[35px] py-5 bg-dark rounded-[14px] text-xl text-white hover:bg-black transition-colors">
          See all team
        </button>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      author: "John Smith",
      role: "Marketing Director at XYZ Corp"
    }
  ];

  return (
    <section className="w-full px-[100px] py-16">
      <div className="flex items-start gap-10 mb-16">
        <div className="inline-block px-2 py-1 bg-green rounded-lg">
          <h2 className="text-4xl font-medium text-black">Testimonials</h2>
        </div>
        <p className="text-lg text-black max-w-[473px]">
          Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
        </p>
      </div>

      <div className="bg-dark rounded-45 px-[84px] py-[68px] flex items-center justify-center">
        <div className="max-w-[606px] text-center">
          <div className="relative mb-5">
            {/* Speech bubble shape */}
            <div className="bg-dark border border-green rounded-3xl p-12 relative">
              <p className="text-lg text-white leading-normal mb-0">
                "{testimonials[0].quote}"
              </p>
              {/* Arrow pointing down */}
              <div className="absolute bottom-[-20px] left-1/2 transform -translate-x-1/2">
                <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[20px] border-t-green"></div>
              </div>
            </div>
          </div>
          <div className="text-center">
            <p className="text-xl text-green font-medium">{testimonials[0].author}</p>
            <p className="text-lg text-white">{testimonials[0].role}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [selectedOption, setSelectedOption] = useState('sayHi');

  return (
    <section className="w-full px-[100px] py-16">
      <div className="flex items-start gap-10 mb-16">
        <div className="inline-block px-2 py-1 bg-green rounded-lg">
          <h2 className="text-4xl font-medium text-black">Contact Us</h2>
        </div>
        <p className="text-lg text-black max-w-[323px]">
          Connect with Us: Let's Discuss Your Digital Marketing Needs
        </p>
      </div>

      <div className="bg-grey rounded-45 p-[100px] flex items-start gap-24 relative overflow-hidden">
        <div className="flex flex-col gap-10 max-w-[556px]">
          {/* Radio buttons */}
          <div className="flex items-center gap-9">
            <label className="flex items-center gap-3 cursor-pointer">
              <div className="relative">
                <input
                  type="radio"
                  name="contactType"
                  value="sayHi"
                  checked={selectedOption === 'sayHi'}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="sr-only"
                />
                <div className="w-7 h-7 border border-black rounded-full bg-white flex items-center justify-center">
                  {selectedOption === 'sayHi' && (
                    <div className="w-4 h-4 bg-green rounded-full"></div>
                  )}
                </div>
              </div>
              <span className="text-lg text-black">Say Hi</span>
            </label>
            
            <label className="flex items-center gap-3 cursor-pointer">
              <div className="relative">
                <input
                  type="radio"
                  name="contactType"
                  value="getQuote"
                  checked={selectedOption === 'getQuote'}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="sr-only"
                />
                <div className="w-7 h-7 border border-black rounded-full bg-white flex items-center justify-center">
                  {selectedOption === 'getQuote' && (
                    <div className="w-4 h-4 bg-green rounded-full"></div>
                  )}
                </div>
              </div>
              <span className="text-lg text-black">Get a Quote</span>
            </label>
          </div>

          {/* Form fields */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <label className="text-base text-black">Name</label>
              <input
                type="text"
                placeholder="Name"
                className="w-full px-[30px] py-[18px] border border-black rounded-[14px] bg-white text-lg placeholder-gray-400"
              />
            </div>
            
            <div className="flex flex-col gap-1">
              <label className="text-base text-black">Email*</label>
              <input
                type="email"
                placeholder="Email"
                className="w-full px-[30px] py-[18px] border border-black rounded-[14px] bg-white text-lg placeholder-gray-400"
              />
            </div>
            
            <div className="flex flex-col gap-1">
              <label className="text-base text-black">Message*</label>
              <textarea
                placeholder="Message"
                rows={8}
                className="w-full px-[30px] py-[18px] border border-black rounded-[14px] bg-white text-lg placeholder-gray-400 resize-none"
              />
            </div>
          </div>

          <button className="w-full px-[35px] py-5 bg-dark rounded-[14px] text-xl text-white hover:bg-black transition-colors">
            Send Message
          </button>
        </div>

        {/* Illustration */}
        <div className="absolute right-0 top-0 h-full flex items-center">
          <svg width="692" height="649" viewBox="0 0 692 649" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="-785.721" y="-37.6172" width="1152.83" height="702.852" rx="45" fill="black"/>
            <path d="M95.7147 470.596L141.422 495.5L95.7147 520.604L70.7109 566.21L45.7072 520.604L0.000260592 495.5L45.7072 470.596L70.7109 424.789L95.7147 470.596Z" fill="#B9FF66"/>
            <path d="M217.102 244.065L298.777 288.566L217.102 333.425L172.422 414.922L127.742 333.425L46.0666 288.566L127.742 244.065L172.422 162.211L217.102 244.065Z" fill="#191A23"/>
          </svg>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="w-full px-[100px]">
      <div className="bg-dark rounded-t-45 px-[60px] py-[55px] flex flex-col gap-12">
        <div className="flex flex-col gap-16">
          {/* Header section */}
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.7573 4.95854L29.1886 0.78125L24.9778 15.0001L29.1886 29.1788L14.7573 25.0416L0.285156 29.1788L4.53687 15.0001L0.285156 0.78125L14.7573 4.95854Z" fill="white"/>
              </svg>
              <svg width="140" height="24" viewBox="0 0 140 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0.109375 23.4725V0.916992H9.22675C10.6261 0.916992 11.8723 1.19625 12.9655 1.75477C14.0806 2.29181 14.9442 3.06514 15.5564 4.07477C16.1905 5.06292 16.5075 6.25514 16.5075 7.65144V8.07033C16.5075 9.46662 16.1796 10.6696 15.5236 11.6792C14.8896 12.6888 14.0259 13.4622 12.9327 13.9992C11.8395 14.5363 10.6042 14.8048 9.22675 14.8048H3.65138V23.4725H0.109375ZM3.65138 11.647H8.86599C10.1123 11.647 11.1071 11.3248 11.8505 10.6803C12.5938 10.0359 12.9655 9.15514 12.9655 8.0381V7.71588C12.9655 6.57736 12.5938 5.68588 11.8505 5.04144C11.1071 4.39699 10.1123 4.07477 8.86599 4.07477H3.65138V11.647Z" fill="white"/>
                <path d="M27.0964 23.9237C25.4784 23.9237 24.0354 23.6014 22.7673 22.957C21.521 22.2911 20.5371 21.3459 19.8156 20.1214C19.0941 18.897 18.7333 17.447 18.7333 15.7714V15.2881C18.7333 13.6125 19.0941 12.1733 19.8156 10.9703C20.5371 9.74588 21.521 8.8007 22.7673 8.13477C24.0354 7.46884 25.4784 7.13588 27.0964 7.13588C28.7143 7.13588 30.1574 7.46884 31.4255 8.13477C32.6936 8.8007 33.6885 9.74588 34.41 10.9703C35.1315 12.1733 35.4923 13.6125 35.4923 15.2881V15.7714C35.4923 17.447 35.1315 18.897 34.41 20.1214C33.6885 21.3459 32.6936 22.2911 31.4255 22.957C30.1574 23.6014 28.7143 23.9237 27.0964 23.9237ZM27.0964 20.9592C28.5832 20.9592 29.7857 20.4974 30.704 19.5737C31.6441 18.6285 32.1142 17.3288 32.1142 15.6748V15.3848C32.1142 13.7307 31.6551 12.4418 30.7368 11.5181C29.8185 10.5729 28.605 10.1003 27.0964 10.1003C25.6315 10.1003 24.429 10.5729 23.4888 11.5181C22.5705 12.4418 22.1114 13.7307 22.1114 15.3848V15.6748C22.1114 17.3288 22.5705 18.6285 23.4888 19.5737C24.429 20.4974 25.6315 20.9592 27.0964 20.9592Z" fill="white"/>
              </svg>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-10">
              <a href="#" className="text-lg text-white underline hover:text-green transition-colors">About us</a>
              <a href="#" className="text-lg text-white underline hover:text-green transition-colors">Services</a>
              <a href="#" className="text-lg text-white underline hover:text-green transition-colors">Use Cases</a>
              <a href="#" className="text-lg text-white underline hover:text-green transition-colors">Pricing</a>
              <a href="#" className="text-lg text-white underline hover:text-green transition-colors">Blog</a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-5">
              <div className="w-[30px] h-[30px] bg-white rounded-full flex items-center justify-center">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8.22178 22.0586H11.3059V12.0742H8.22178V22.0586Z" fill="black"/>
                  <path d="M7.94141 8.88672C7.94141 9.87109 8.7358 10.668 9.76384 10.668C10.7451 10.668 11.5395 9.87109 11.5395 8.88672C11.5395 7.90234 10.7451 7.05859 9.76384 7.05859C8.7358 7.05859 7.94141 7.90234 7.94141 8.88672Z" fill="black"/>
                </svg>
              </div>
              <div className="w-[30px] h-[30px] bg-white rounded-full flex items-center justify-center">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M80 15.0913C80 6.75456 73.2863 0 65 0C56.7137 0 50 6.75456 50 15.0913C50 22.6369 55.4435 28.9047 62.6411 30V19.4726H58.8306V15.0913H62.6411V11.8053C62.6411 8.03245 64.879 5.90264 68.2661 5.90264C69.9597 5.90264 71.6532 6.2069 71.6532 6.2069V9.91886H69.7782C67.9032 9.91886 67.2984 11.0751 67.2984 12.2921V15.0913H71.4718L70.8065 19.4726H67.2984V30C74.496 28.9047 80 22.6369 80 15.0913Z" fill="black"/>
                </svg>
              </div>
              <div className="w-[30px] h-[30px] bg-white rounded-full flex items-center justify-center">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M121.996 11.4915C122.685 10.9745 123.306 10.3541 123.788 9.63028C123.168 9.90602 122.444 10.1128 121.72 10.1818C122.479 9.73369 123.03 9.04435 123.306 8.18267C122.616 8.59628 121.824 8.90648 121.031 9.07881C120.342 8.35501 119.411 7.94141 118.377 7.94141C116.378 7.94141 114.758 9.56135 114.758 11.5604C114.758 11.8362 114.793 12.1119 114.861 12.3876C111.863 12.2153 109.174 10.7677 107.382 8.59628C107.072 9.11328 106.9 9.73369 106.9 10.423C106.9 11.6638 107.52 12.7668 108.52 13.4216C107.934 13.3872 107.348 13.2493 106.865 12.9736V13.008C106.865 14.7659 108.106 16.2135 109.76 16.5581C109.485 16.6271 109.14 16.696 108.83 16.696C108.588 16.696 108.382 16.6615 108.14 16.6271C108.588 18.0747 109.933 19.1087 111.518 19.1432C110.277 20.1082 108.726 20.6942 107.037 20.6942C106.727 20.6942 106.452 20.6597 106.176 20.6252C107.761 21.6592 109.657 22.2452 111.725 22.2452C118.377 22.2452 121.996 16.7649 121.996 11.974C121.996 11.8017 121.996 11.6638 121.996 11.4915Z" fill="black"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Contact and subscription section */}
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-7">
              <div className="inline-block px-2 py-1 bg-green rounded-lg">
                <span className="text-xl font-medium text-black">Contact us:</span>
              </div>
              <div className="flex flex-col gap-5">
                <p className="text-lg text-white">Email: info@positivus.com</p>
                <p className="text-lg text-white">Phone: 555-567-8901</p>
                <p className="text-lg text-white">Address: 1234 Main St<br />Moonstone City, Stardust State 12345</p>
              </div>
            </div>

            <div className="bg-[#292A32] rounded-[14px] p-[58px] flex items-center gap-5">
              <input
                type="email"
                placeholder="Email"
                className="px-[35px] py-[22px] border border-white rounded-[14px] bg-transparent text-lg text-white placeholder-white min-w-[285px]"
              />
              <button className="px-[35px] py-5 bg-green rounded-[14px] text-xl text-black hover:bg-opacity-90 transition-colors">
                Subscribe to news
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-12">
          <div className="w-full h-px bg-white"></div>
          <div className="flex items-center gap-10">
            <p className="text-lg text-white">© 2023 Positivus. All Rights Reserved.</p>
            <a href="#" className="text-lg text-white underline hover:text-green transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Index Component
export default function Index() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation />
      <HeroSection />
      <CompanyLogos />
      <ServicesSection />
      <CTASection />
      <CaseStudiesSection />
      <WorkingProcessSection />
      <TeamSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
