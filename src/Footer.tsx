import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const assetPathPrefix = "/assets";
const imgGroup24 = `${assetPathPrefix}/11e3b.svg`;
const imgVector18 = `${assetPathPrefix}/11b77.svg`;
const imgLine15 = `${assetPathPrefix}/bd251.svg`;
const imgLine16 = `${assetPathPrefix}/b2877.svg`;
const imgVector13 = `${assetPathPrefix}/95049.svg`;
const imgVector557 = `${assetPathPrefix}/44ef7.svg`;
const imgVector11 = `${assetPathPrefix}/feedc.svg`;
const imgRectangle41 = `${assetPathPrefix}/9739d.svg`;
const imgRectangle42 = `${assetPathPrefix}/98714.svg`;
const imgRectangle43 = `${assetPathPrefix}/24062.svg`;
const imgRectangle44 = `${assetPathPrefix}/d87c8.svg`;
const imgVector12 = `${assetPathPrefix}/064c0.svg`;
const imgGroup1114 = `${assetPathPrefix}/71b92.svg`;
const imgVector = `${assetPathPrefix}/4b43c.svg`;
const imgVector1 = `${assetPathPrefix}/0ce58.svg`;
const imgVector2 = `${assetPathPrefix}/54ca5.svg`;
const imgVector3 = `${assetPathPrefix}/a0f5c.svg`;
const imgVector4 = `${assetPathPrefix}/90329.svg`;
const imgVector5 = `${assetPathPrefix}/f34df.svg`;
const imgVector6 = `${assetPathPrefix}/d30b1.svg`;
const imgVector7 = `${assetPathPrefix}/564f4.svg`;
const imgVector553 = `${assetPathPrefix}/fc634.svg`;
const imgGroup1122 = `${assetPathPrefix}/15852.svg`;
const imgSvgRepoIconCarrier = `${assetPathPrefix}/2b85c.svg`;
const imgVector19 = `${assetPathPrefix}/e9069.svg`;
const imgGroup1123 = `${assetPathPrefix}/8faea.svg`;
const imgVector544 = `${assetPathPrefix}/b58ec.svg`;
const imgVector8 = `${assetPathPrefix}/3e69d.svg`;
const imgVector9 = `${assetPathPrefix}/f490e.svg`;
const imgVector10 = `${assetPathPrefix}/8914b.svg`;
const imgVector14 = `${assetPathPrefix}/9a8e6.svg`;
const imgVector15 = `${assetPathPrefix}/3451f.svg`;
const imgVector20 = `${assetPathPrefix}/cd25b.svg`;
const imgRectangle45 = `${assetPathPrefix}/ec225.svg`;
const imgRectangle48 = `${assetPathPrefix}/46169.svg`;
const imgRectangle49 = `${assetPathPrefix}/38460.svg`;
const imgRectangle50 = `${assetPathPrefix}/a0708.svg`;
const imgEllipse16 = `${assetPathPrefix}/9382c.svg`;
const imgEllipse17 = `${assetPathPrefix}/51246.svg`;
const imgVector552 = `${assetPathPrefix}/9bd95.svg`;
const imgVector556 = `${assetPathPrefix}/4b5dc.svg`;
const imgGroup319 = `${assetPathPrefix}/6b846.svg`;
const imgGroup320 = `${assetPathPrefix}/d0eef.svg`;
const imgGroup321 = `${assetPathPrefix}/50d69.svg`;
const imgGroup868 = `${assetPathPrefix}/b1ebf.svg`;

interface FooterProps {
  className?: string;
  dataNodeId?: string;
  id?: string;
}

export default function Footer({ className = "", dataNodeId, id }: FooterProps) {
  const pathname = typeof window !== "undefined" ? window.location.pathname.replace(/\/+$/, "") || "/" : "/";

  const isCurrent = (href: string) => {
    if (href === "/") return pathname === "" || pathname === "/";
    return pathname === href;
  };

  return (
    <footer
      id={id}
      data-node-id={dataNodeId}
      className={`gvk-footer bg-[#20242b] content-stretch flex gap-[198px] h-[269px] items-center justify-center p-[32px] w-[1440px] ${className}`}
    >
      {/* Left Column: Brand Logo, Subsidiary Logos, Description, Social Icons */}
      <div className="content-stretch flex flex-col gap-[21px] items-start relative shrink-0 w-[270px]">
        <div
          className="block shrink-0 mb-[4px] cursor-default select-none pointer-events-none"
          aria-label="GVK Resorts Logo"
        >
          <img
            src="/assets/gvk-resorts-logo-white.png"
            alt="GVK Resorts"
            className="h-[46px] w-auto object-contain pointer-events-none select-none"
          />
        </div>

        {/* Mission Statement */}
        <div className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[14px] text-white w-[min-content]">
          <p className="leading-[25px] mb-0">A private resort destination in Warangal,</p>
          <p className="leading-[25px] mb-0">Telangana, made for families, friends,</p>
          <p className="leading-[25px]">couples, and memorable group moments.</p>
        </div>

        {/* Social Icons */}
        <div className="content-center flex flex-wrap gap-[22px] items-center relative shrink-0">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="relative shrink-0 size-[25px] hover:opacity-80 transition-opacity" aria-label="GVK Resorts on Instagram">
            <img alt="Instagram" className="absolute block inset-0 max-w-none size-full" src={imgGroup319} />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="relative shrink-0 size-[25px] hover:opacity-80 transition-opacity" aria-label="GVK Resorts on Facebook">
            <img alt="Facebook" className="absolute block inset-0 max-w-none size-full" src={imgGroup320} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="relative shrink-0 size-[25px] hover:opacity-80 transition-opacity" aria-label="GVK Resorts on LinkedIn">
            <img alt="LinkedIn" className="absolute block inset-0 max-w-none size-full" src={imgGroup321} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="relative shrink-0 size-[25px] hover:opacity-80 transition-opacity" aria-label="GVK Resorts on Twitter">
            <img alt="Twitter" className="absolute block inset-0 max-w-none size-full" src={imgGroup868} />
          </a>
        </div>
      </div>

      {/* Right Column: 4 Columns of Nav Links */}
      <div className="gvk-footer-links [word-break:break-word] content-stretch flex gap-[140px] items-start relative shrink-0 text-[14px] text-white">
        {/* EXPLORE */}
        <div className="content-stretch flex flex-col font-['Lora:Regular'] font-normal gap-[4px] items-start relative shrink-0 w-[105px]">
          <p className="font-['Lora:SemiBold'] font-semibold leading-[25px] relative shrink-0 text-center whitespace-nowrap uppercase tracking-wider text-white">
            EXPLORE
          </p>
          <div className="leading-[0] min-w-full relative shrink-0 w-[min-content] whitespace-pre-wrap flex flex-col">
            <a className={`leading-[25px] block no-underline hover:underline cursor-pointer transition-colors ${isCurrent("/") ? "text-[#ffc881] font-medium" : "text-white hover:text-[#ffc881]"}`} href="/">Home</a>
            <a className={`leading-[25px] block no-underline hover:underline cursor-pointer transition-colors ${isCurrent("/resorts") ? "text-[#ffc881] font-medium" : "text-white hover:text-[#ffc881]"}`} href="/resorts">Resort</a>
            <a className={`leading-[25px] block no-underline hover:underline cursor-pointer transition-colors ${isCurrent("/experiences") ? "text-[#ffc881] font-medium" : "text-white hover:text-[#ffc881]"}`} href="/experiences">Experiences</a>
            <a className={`leading-[25px] block no-underline hover:underline cursor-pointer transition-colors ${isCurrent("/facilities") ? "text-[#ffc881] font-medium" : "text-white hover:text-[#ffc881]"}`} href="/facilities">Facilities</a>
            <a className={`leading-[25px] block no-underline hover:underline cursor-pointer transition-colors ${isCurrent("/gallery") ? "text-[#ffc881] font-medium" : "text-white hover:text-[#ffc881]"}`} href="/gallery">Gallery</a>
            <a className={`leading-[25px] block no-underline hover:underline cursor-pointer transition-colors ${isCurrent("/pricing") ? "text-[#ffc881] font-medium" : "text-white hover:text-[#ffc881]"}`} href="/pricing">Pricing</a>
          </div>
        </div>

        {/* BOOK & SUPPORT */}
        <div className="content-stretch flex flex-col font-['Lora:Regular'] font-normal gap-[4px] items-start relative shrink-0">
          <p className="font-['Lora:SemiBold'] font-semibold leading-[25px] relative shrink-0 text-center whitespace-nowrap uppercase tracking-wider text-white">
            BOOK &amp; SUPPORT
          </p>
          <div className="leading-[0] min-w-full relative shrink-0 w-[min-content] flex flex-col">
            <a href="/booking" className={`leading-[25px] block no-underline hover:underline cursor-pointer transition-colors ${isCurrent("/booking") ? "text-[#ffc881] font-medium" : "text-white hover:text-[#ffc881]"}`}>Book Now</a>
            <a href="/faqs-policies" className={`leading-[25px] block no-underline hover:underline cursor-pointer transition-colors ${isCurrent("/faqs-policies") ? "text-[#ffc881] font-medium" : "text-white hover:text-[#ffc881]"}`}>FAQ &amp; Policies</a>
            <a href="/contact" className={`leading-[25px] block no-underline hover:underline cursor-pointer transition-colors ${isCurrent("/contact") ? "text-[#ffc881] font-medium" : "text-white hover:text-[#ffc881]"}`}>Contact Us</a>
          </div>
        </div>

        {/* FIND US */}
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[187px] whitespace-nowrap">
          <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0">
            <p className="font-['Lora:SemiBold'] font-semibold leading-[25px] relative shrink-0 text-center uppercase tracking-wider text-white flex items-center gap-[6px]">
              <MapPin className="size-[14px] text-[#ffc881] shrink-0" />
              FIND US
            </p>
            <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0">
              <p className="leading-[25px] mb-0 text-white">
                GVK Resorts
                <br aria-hidden />
                Warangal, Telangana, India
              </p>
              <a
                className="leading-[25px] no-underline hover:underline text-[#ffc881] font-medium"
                href="https://www.google.com/maps/dir/?api=1&destination=Survey%20No.%2042%2F2%2C%20Warangal%20-%20Mulugu%20Road%2C%20Near%20Ghanpur%2C%20Warangal%2C%20Telangana%20506002%2C%20India"
                target="_blank"
                rel="noreferrer"
              >
                GET DIRECTIONS →
              </a>
            </div>
          </div>

          {/* CONTACT */}
          <div className="content-stretch flex flex-col font-['Lora:Regular'] font-normal gap-[4px] items-start relative shrink-0 w-full">
            <p className="font-['Lora:SemiBold'] font-semibold leading-[25px] relative shrink-0 text-center uppercase tracking-wider text-white flex items-center gap-[6px]">
              <Phone className="size-[14px] text-[#ffc881] shrink-0" />
              CONTACT
            </p>
            <p className="leading-[0] relative shrink-0">
              <span className="leading-[25px] text-white flex items-center gap-[6px]">
                Phone:{" "}
                <a href="tel:+916302848001" className="text-white hover:text-[#ffc881] no-underline hover:underline transition-colors">
                  +91 63028 48001
                </a>
              </span>
              <span className="leading-[25px] text-white flex items-center gap-[6px] mt-[2px]">
                <Mail className="size-[12px] text-[#ffc881] shrink-0" />
                Email:{" "}
                <a
                  className="cursor-pointer leading-[25px] underline text-white hover:text-[#ffc881] transition-colors"
                  href="mailto:hello@gvkresorts.com"
                >
                  hello@gvkresorts.com
                </a>
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
