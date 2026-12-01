import Footer from "./Footer";
import Navbar from "./Navbar";
import { CheckCircle2, Tag, Clock, Users, CalendarCheck, Key, CreditCard } from "lucide-react";
const assetPathPrefix = "/assets";
const imgFrame10 = `${assetPathPrefix}/f261f.png`;
const imgFrame125 = `${assetPathPrefix}/3ae7c.png`;
const imgGroup24 = `${assetPathPrefix}/f4b60.svg`;
const imgVector18 = `${assetPathPrefix}/d7f35.svg`;
const imgLine15 = `${assetPathPrefix}/a39dc.svg`;
const imgLine16 = `${assetPathPrefix}/3e60c.svg`;
const imgVector13 = `${assetPathPrefix}/f4b60.svg`;
const imgVector557 = `${assetPathPrefix}/8b331.svg`;
const imgVector11 = `${assetPathPrefix}/fa336.svg`;
const imgRectangle32 = `${assetPathPrefix}/96093.svg`;
const imgRectangle33 = `${assetPathPrefix}/fa58e.svg`;
const imgRectangle34 = `${assetPathPrefix}/e3449.svg`;
const imgRectangle35 = `${assetPathPrefix}/d0909.svg`;
const imgVector12 = `${assetPathPrefix}/25a7e.svg`;
const imgGroup1114 = `${assetPathPrefix}/18fdc.svg`;
const imgVector = `${assetPathPrefix}/f69c7.svg`;
const imgVector1 = `${assetPathPrefix}/71042.svg`;
const imgVector2 = `${assetPathPrefix}/8c89f.svg`;
const imgVector3 = `${assetPathPrefix}/4d43d.svg`;
const imgVector4 = `${assetPathPrefix}/185d3.svg`;
const imgVector5 = `${assetPathPrefix}/5dc26.svg`;
const imgVector6 = `${assetPathPrefix}/29101.svg`;
const imgVector7 = `${assetPathPrefix}/6e524.svg`;
const imgVector553 = `${assetPathPrefix}/988d8.svg`;
const imgGroup1122 = `${assetPathPrefix}/3bbb6.svg`;
const imgSvgRepoIconCarrier = `${assetPathPrefix}/5f8c6.svg`;
const imgVector19 = `${assetPathPrefix}/f51e1.svg`;
const imgVector527 = `${assetPathPrefix}/08b6a.svg`;
const imgVector524 = `${assetPathPrefix}/9f53c.svg`;
const imgVector521 = `${assetPathPrefix}/3bf09.svg`;
const imgGroup1123 = `${assetPathPrefix}/d4dd5.svg`;
const imgVector544 = `${assetPathPrefix}/89ede.svg`;
const imgVector8 = `${assetPathPrefix}/3cff1.svg`;
const imgVector9 = `${assetPathPrefix}/48241.svg`;
const imgVector10 = `${assetPathPrefix}/216b6.svg`;
const imgVector14 = `${assetPathPrefix}/01098.svg`;
const imgVector15 = `${assetPathPrefix}/6ce32.svg`;
const imgVector20 = `${assetPathPrefix}/d167b.svg`;
const imgRectangle28 = `${assetPathPrefix}/56b30.svg`;
const imgRectangle29 = `${assetPathPrefix}/58190.svg`;
const imgRectangle30 = `${assetPathPrefix}/85523.svg`;
const imgRectangle36 = `${assetPathPrefix}/c71f6.svg`;
const imgRectangle37 = `${assetPathPrefix}/a6def.svg`;
const imgRectangle38 = `${assetPathPrefix}/d7d76.svg`;
const imgRectangle39 = `${assetPathPrefix}/c3b0c.svg`;
const imgEllipse16 = `${assetPathPrefix}/dd108.svg`;
const imgEllipse17 = `${assetPathPrefix}/6b779.svg`;
const imgVector552 = `${assetPathPrefix}/9782e.svg`;
const imgVector556 = `${assetPathPrefix}/ff367.svg`;
const imgGroup25 = `${assetPathPrefix}/fa336.svg`;
const imgVector21 = `${assetPathPrefix}/11b77.svg`;
const imgLine17 = `${assetPathPrefix}/bd251.svg`;
const imgLine18 = `${assetPathPrefix}/b2877.svg`;
const imgVector16 = `${assetPathPrefix}/95049.svg`;
const imgVector558 = `${assetPathPrefix}/44ef7.svg`;
const imgVector17 = `${assetPathPrefix}/feedc.svg`;
const imgRectangle40 = `${assetPathPrefix}/9739d.svg`;
const imgRectangle41 = `${assetPathPrefix}/98714.svg`;
const imgRectangle42 = `${assetPathPrefix}/24062.svg`;
const imgRectangle43 = `${assetPathPrefix}/d87c8.svg`;
const imgVector22 = `${assetPathPrefix}/064c0.svg`;
const imgGroup1115 = `${assetPathPrefix}/fa336.svg`;
const imgVector23 = `${assetPathPrefix}/4b43c.svg`;
const imgVector24 = `${assetPathPrefix}/0ce58.svg`;
const imgVector25 = `${assetPathPrefix}/54ca5.svg`;
const imgVector26 = `${assetPathPrefix}/a0f5c.svg`;
const imgVector27 = `${assetPathPrefix}/90329.svg`;
const imgVector28 = `${assetPathPrefix}/f34df.svg`;
const imgVector29 = `${assetPathPrefix}/d30b1.svg`;
const imgVector30 = `${assetPathPrefix}/564f4.svg`;
const imgVector554 = `${assetPathPrefix}/fc634.svg`;
const imgGroup1124 = `${assetPathPrefix}/fa336.svg`;
const imgSvgRepoIconCarrier1 = `${assetPathPrefix}/fa336.svg`;
const imgVector31 = `${assetPathPrefix}/e9069.svg`;
const imgVector528 = `${assetPathPrefix}/c7ae8.svg`;
const imgVector525 = `${assetPathPrefix}/ffe9e.svg`;
const imgVector522 = `${assetPathPrefix}/9c696.svg`;
const imgGroup1125 = `${assetPathPrefix}/fa336.svg`;
const imgVector545 = `${assetPathPrefix}/b58ec.svg`;
const imgVector32 = `${assetPathPrefix}/3e69d.svg`;
const imgVector33 = `${assetPathPrefix}/f490e.svg`;
const imgVector34 = `${assetPathPrefix}/8914b.svg`;
const imgVector35 = `${assetPathPrefix}/9a8e6.svg`;
const imgVector36 = `${assetPathPrefix}/3451f.svg`;
const imgVector37 = `${assetPathPrefix}/cd25b.svg`;
const imgRectangle31 = `${assetPathPrefix}/ec225.svg`;
const imgRectangle44 = `${assetPathPrefix}/fa8d4.svg`;
const imgRectangle45 = `${assetPathPrefix}/b97eb.svg`;
const imgRectangle46 = `${assetPathPrefix}/46169.svg`;
const imgRectangle47 = `${assetPathPrefix}/38460.svg`;
const imgRectangle48 = `${assetPathPrefix}/a0708.svg`;
const imgRectangle49 = `${assetPathPrefix}/8f1e3.svg`;
const imgEllipse18 = `${assetPathPrefix}/9382c.svg`;
const imgEllipse19 = `${assetPathPrefix}/51246.svg`;
const imgVector555 = `${assetPathPrefix}/9bd95.svg`;
const imgVector559 = `${assetPathPrefix}/4b5dc.svg`;
const imgGroup319 = `${assetPathPrefix}/6b846.svg`;
const imgGroup320 = `${assetPathPrefix}/d0eef.svg`;
const imgGroup321 = `${assetPathPrefix}/50d69.svg`;
const imgGroup868 = `${assetPathPrefix}/b1ebf.svg`;

export default function PricingPage() {
  return (
    <div className="pricing-page bg-[#f7f5ef] relative size-full" data-node-id="538:2806" data-name="pricing page">
      <Navbar />
      <div className="absolute border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex flex-col gap-[32px] h-[763px] items-center justify-center left-0 px-[32px] py-[16px] top-0 w-[1440px]" data-node-id="538:2807">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame10} fetchPriority="high" loading="eager" />
          <div className="absolute bg-[rgba(0,0,0,0.7)] inset-0" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-normal items-center justify-center relative shrink-0 text-center text-white w-full" data-node-id="538:2808">
          <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[13px] text-center w-full whitespace-nowrap gvk-hero-anim-subtitle" data-node-id="538:2809">
            PLAN YOUR VISIT
          </p>
          <div className="font-['Playfair_Display:Regular'] leading-[0] relative shrink-0 text-[66px] whitespace-nowrap gvk-hero-anim-title" data-node-id="538:2810">
            <p className="leading-[normal] mb-0 whitespace-pre">ONE RESORT. THREE WAYS TO</p>
            <p className="leading-[normal] whitespace-pre">{` ENJOY IT.`}</p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[18px] text-center text-white whitespace-nowrap gvk-hero-anim-desc" data-node-id="538:2811">
          Compare our day outing, celebration, and overnight options to understand what each experience includes before you book.
        </p>
        <div className="content-stretch flex items-center relative shrink-0 gvk-hero-anim-btn">
          <a aria-label="Book your stay at GVK Resorts" href="/booking" className="bg-white border border-solid border-white content-stretch flex h-[52px] items-center px-[32px] py-[24px] relative rounded-[2px] shrink-0 gvk-button-52 cursor-pointer no-underline shadow-md hover:shadow-lg transition-all group" data-node-id="538:2812">
            <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[#20242b] group-hover:text-[#7c510a] whitespace-nowrap transition-colors" data-node-id="538:2813">
              BOOK YOUR STAY →
            </p>
          </a>
        </div>
        
      </div>
      <div className="absolute content-stretch flex flex-col gap-[64px] items-center left-[100px] top-[843px] w-[1240px]" id="pricing" data-node-id="538:2941">
        <div id="day-outing" className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex gap-[64px] items-center px-[8px] py-[32px] relative rounded-[6px] shrink-0 w-full" data-node-id="538:2942">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[32px] items-start px-[8px] relative shrink-0 w-[583px]" data-node-id="538:2943">
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full whitespace-nowrap" data-node-id="538:2944">
              <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] text-left" data-node-id="538:2945">
                01 — DAY OUTING
              </p>
              <div className="font-['Playfair_Display:Medium'] font-medium leading-[0] relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)]" data-node-id="538:2946">
                <p className="leading-[normal] mb-0 whitespace-pre">A DAY MADE FOR YOUR</p>
                <p className="leading-[normal] whitespace-pre">KIND OF FUN</p>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)]" data-node-id="538:2947">
                <p className="leading-[25px] mb-0">Enjoy the entire resort for a full day with your family, friends, or group. Spend your time</p>
                <p className="leading-[25px] mb-0">{`swimming, playing, relaxing, and enjoying the resort's open spaces together, without the`}</p>
                <p className="leading-[25px]">need for an overnight stay.</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="538:2948">
              <p className="font-['Lora:Medium'] font-medium leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-[min-content]" data-node-id="538:2949">{`WHAT'S INCLUDED`}</p>
              <div className="font-['Lora:Regular'] font-normal relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] flex flex-col gap-[8px]" data-node-id="538:2950">
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Enjoy exclusive use of the resort during your selected day outing.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Spend time swimming, relaxing, and enjoying the private pool with your group.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Enjoy the water slide and additional pool activities during your visit.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Spend time playing indoor games and enjoying recreational activities beyond the pool.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Children can enjoy their own dedicated recreation area during the outing.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Use the resort's open areas for sitting, relaxing, and spending time together.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Use the available dining and hall spaces for preparing, serving, and enjoying meals.</span>
                </p>
              </div>
            </div>
          </div>
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="538:2951">
            <div className="[word-break:break-word] col-1 font-['Lora:Medium'] font-medium grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="538:2952">
              <div className="bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid col-1 content-stretch flex flex-col gap-[9px] items-center justify-center ml-0 mt-0 px-[16px] py-[8px] relative rounded-[3px] row-1 w-[272px]" data-node-id="538:2953">
                <p className="leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--charcoal-headings,#20242b)] text-center w-[min-content] flex items-center justify-center gap-[6px]" data-node-id="538:2954">
                  <Tag className="size-[16px] text-[#7c510a] shrink-0" />
                  PRICE
                </p>
                <p className="leading-[0] relative shrink-0 text-[0px] text-[color:var(--brown-accent,#7c510a)] whitespace-pre" data-node-id="538:2955">
                  <span className="leading-[normal] text-[#7c510a] text-[48px]">₹ 15,000</span>
                  <span className="leading-[normal] text-[#7c510a] text-[30px]">{` `}</span>
                  <span className="leading-[normal] text-[#7c510a] text-[14px]">{`/Day  `}</span>
                </p>
              </div>
              <div className="bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid col-1 content-stretch flex flex-col gap-[9px] items-center justify-center leading-[normal] ml-[295px] mt-[128px] p-[8px] relative rounded-[3px] row-1 text-center w-[272px]" data-node-id="538:2956">
                <p className="min-w-full relative shrink-0 text-[18px] text-black w-[min-content] flex items-center justify-center gap-[6px]" data-node-id="538:2957">
                  <Clock className="size-[16px] text-[#7c510a] shrink-0" />
                  DURATION
                </p>
                <p className="relative shrink-0 text-[48px] text-[color:var(--brown-accent,#7c510a)] whitespace-nowrap" data-node-id="538:2958">
                  DAY TIME
                </p>
              </div>
              <div className="bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid col-1 content-stretch flex flex-col gap-[9px] items-center justify-center ml-0 mt-[274px] p-[8px] relative rounded-[3px] row-1 w-[272px] whitespace-nowrap" data-node-id="538:2959">
                <p className="leading-[normal] relative shrink-0 text-[18px] text-black text-center flex items-center justify-center gap-[6px]" data-node-id="538:2960">
                  <Users className="size-[16px] text-[#7c510a] shrink-0" />
                  GUEST CAPACITY
                </p>
                <p className="leading-[0] relative shrink-0 text-[0px] text-[color:var(--brown-accent,#7c510a)]" data-node-id="538:2961">
                  <span className="leading-[normal] text-[#7c510a] text-[14px]">Up to</span>
                  <span className="leading-[normal] text-[#7c510a] text-[30px]">{` `}</span>
                  <span className="leading-[normal] text-[#7c510a] text-[48px]">25</span>
                  <span className="leading-[normal] text-[#7c510a] text-[30px]">{` `}</span>
                  <span className="leading-[normal] text-[#7c510a] text-[14px]">Guests</span>
                </p>
              </div>
            </div>
            <a aria-label="Book day outing at GVK Resorts" href="/booking?experience=day-outing" className="bg-[var(--charcoal-headings,#20242b)] col-1 content-stretch flex h-[52px] items-center justify-center ml-[163px] mt-[432px] p-[8px] relative rounded-[4px] row-1 w-[245px] gvk-button-52 cursor-pointer no-underline hover:bg-[#7c510a] transition-colors" data-node-id="538:2962">
              <div className="content-stretch flex items-center px-[32px] py-[16px] relative rounded-[5px] shrink-0" data-node-id="538:2963">
                <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="538:2964">
                  BOOK DAY OUTING →
                </p>
              </div>
            </a>
          </div>
        </div>
        <div id="celebrations" className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex gap-[64px] items-center justify-center px-[8px] py-[32px] relative rounded-[6px] shrink-0" data-node-id="538:2965">
          <div className="content-stretch flex flex-col gap-[32px] items-start px-[8px] relative shrink-0 w-[583px]" data-node-id="538:2966">
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="538:2967">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="538:2968">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-node-id="538:2969">
                  <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:2970">{`02 — BIRTHDAYS & CELEBRATIONS`}</p>
                  <div className="font-['Playfair_Display:Medium'] font-medium leading-[0] relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full whitespace-nowrap" data-node-id="538:2971">
                    <p className="leading-[normal] mb-0 whitespace-pre">TURN YOUR MOMENTS</p>
                    <p className="leading-[normal] whitespace-pre">INTO MEMORIES</p>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:2972">
                Bring your family and friends together for a memorable celebration in a private resort setting. Enjoy a spacious event lawn, dedicated stage, sound system, and gathering spaces designed to make your special occasion comfortable, enjoyable, and memorable.
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:2973">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="538:2974">
                <p className="font-['Lora:Medium'] font-medium leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-[min-content]" data-node-id="538:2975">{`WHAT'S INCLUDED`}</p>
                <div className="font-['Lora:Regular'] font-normal relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] flex flex-col gap-[8px]" data-node-id="538:2976">
                  <p className="mb-0 flex items-center gap-[8px]">
                    <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                    <span className="leading-[25px]">Enjoy the entire private resort setting for your special occasion and invited guests.</span>
                  </p>
                  <p className="mb-0 flex items-center gap-[8px]">
                    <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                    <span className="leading-[25px]">Use the spacious outdoor lawn as the main gathering area for your celebration.</span>
                  </p>
                  <p className="mb-0 flex items-center gap-[8px]">
                    <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                    <span className="leading-[25px]">Use the dedicated stage for cake cutting, performances, and special moments.</span>
                  </p>
                  <p className="mb-0 flex items-center gap-[8px]">
                    <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                    <span className="leading-[25px]">Use the available sound system for music, entertainment, and celebration activities.</span>
                  </p>
                  <p className="mb-0 flex items-center gap-[8px]">
                    <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                    <span className="leading-[25px]">Enjoy comfortable spaces for guests to gather, interact, celebrate, and spend time.</span>
                  </p>
                  <p className="mb-0 flex items-center gap-[8px]">
                    <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                    <span className="leading-[25px]">Enjoy swimming and available water recreation with family, friends, and invited guests.</span>
                  </p>
                  <p className="mb-0 flex items-center gap-[8px]">
                    <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                    <span className="leading-[25px]">Enjoy indoor games and recreational activities throughout your celebration.</span>
                  </p>
                  <p className="mb-0 flex items-center gap-[8px]">
                    <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                    <span className="leading-[25px]">Use the dining and hall spaces to prepare, serve, and enjoy meals.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="538:2977">
            <a aria-label="Plan your celebration at GVK Resorts" href="/booking?experience=celebrations" className="bg-[var(--charcoal-headings,#20242b)] col-1 content-stretch flex h-[52px] items-center justify-center ml-[155.5px] mt-[442.25px] p-[8px] relative rounded-[4px] row-1 w-[245px] gvk-button-52 cursor-pointer no-underline hover:bg-[#7c510a] transition-colors" data-node-id="538:2978">
              <div className="content-stretch flex items-center px-[32px] py-[16px] relative rounded-[5px] shrink-0" data-node-id="538:2979">
                <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="538:2980">
                  PLAN YOUR CELEBRATION →
                </p>
              </div>
            </a>
            <div className="[word-break:break-word] bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid col-1 content-stretch flex flex-col font-['Lora:Medium'] font-medium gap-[9px] items-center justify-center ml-0 mt-0 p-[8px] relative rounded-[3px] row-1" data-node-id="538:2981">
              <p className="leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--charcoal-headings,#20242b)] text-center w-[min-content] flex items-center justify-center gap-[6px]" data-node-id="538:2982">
                <Tag className="size-[16px] text-[#7c510a] shrink-0" />
                PRICE
              </p>
              <p className="leading-[0] relative shrink-0 text-[0px] text-[color:var(--brown-accent,#7c510a)] whitespace-nowrap" data-node-id="538:2983">
                <span className="leading-[normal] text-[#7c510a] text-[48px]">₹ 50,000</span>
                <span className="leading-[normal] text-[#7c510a] text-[30px]">{` `}</span>
                <span className="leading-[normal] text-[#7c510a] text-[14px]">{`/Event `}</span>
              </p>
            </div>
            <div className="[word-break:break-word] bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid col-1 content-stretch flex flex-col font-['Lora:Medium'] font-medium gap-[9px] items-center justify-center leading-[normal] ml-[288px] mt-[135px] py-[8px] relative rounded-[3px] row-1 text-center w-[272px]" data-node-id="538:2984">
              <p className="min-w-full relative shrink-0 text-[18px] text-[color:var(--charcoal-headings,#20242b)] w-[min-content] flex items-center justify-center gap-[6px]" data-node-id="538:2985">
                <Clock className="size-[16px] text-[#7c510a] shrink-0" />
                DURATION
              </p>
              <p className="relative shrink-0 text-[48px] text-[color:var(--brown-accent,#7c510a)] uppercase whitespace-nowrap" data-node-id="538:2986">
                Full Day
              </p>
            </div>
            <div className="[word-break:break-word] bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid col-1 content-stretch flex flex-col font-['Lora:Medium'] font-medium gap-[9px] items-center justify-center ml-0 mt-[274px] py-[8px] relative rounded-[3px] row-1 w-[272px]" data-node-id="538:2987">
              <p className="leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--charcoal-headings,#20242b)] text-center w-[min-content] flex items-center justify-center gap-[6px]" data-node-id="538:2988">
                <Users className="size-[16px] text-[#7c510a] shrink-0" />
                GUEST CAPACITY
              </p>
              <p className="leading-[0] relative shrink-0 text-[0px] text-[color:var(--brown-accent,#7c510a)] whitespace-nowrap" data-node-id="538:2989">
                <span className="leading-[normal] text-[#7c510a] text-[14px]">Up to</span>
                <span className="leading-[normal] text-[#7c510a] text-[48px]">{` 100`}</span>
                <span className="leading-[normal] text-[#7c510a] text-[30px]">{` `}</span>
                <span className="leading-[normal] text-[#7c510a] text-[14px]">Guests</span>
              </p>
            </div>
          </div>
        </div>
        <div id="overnight" className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex gap-[50px] items-center justify-center px-[8px] py-[32px] relative rounded-[6px] shrink-0 w-full" data-node-id="538:2990">
          <div className="content-stretch flex flex-col gap-[32px] items-start px-[8px] relative shrink-0 w-[610px]" data-node-id="538:2991">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[575px]" data-node-id="538:2992">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="538:2993">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-node-id="538:2994">
                  <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-[min-content]" data-node-id="538:2995">
                    03 — OVERNIGHT STAY
                  </p>
                  <div className="font-['Playfair_Display:Medium'] font-medium leading-[0] relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] whitespace-nowrap" data-node-id="538:2996">
                    <p className="leading-[normal] mb-0 whitespace-pre">{`STAY LONGER, ENJOY `}</p>
                    <p className="leading-[normal] whitespace-pre">MORE TOGETHER</p>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:2997">
                Make the resort your private stay for the night and enjoy more time together without rushing your day. With six bedrooms, recreation, dining spaces, a BBQ setup, and music, you can relax comfortably and enjoy the resort well into the evening.
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="538:2998">
              <p className="font-['Lora:Medium'] font-medium leading-[normal] min-w-full relative shrink-0 text-[18px] text-[#7c510a] w-[min-content]" data-node-id="538:2999">{`WHAT'S INCLUDED`}</p>
              <div className="font-['Lora:Regular'] font-normal relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] flex flex-col gap-[8px]" data-node-id="538:3000">
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Enjoy the entire private resort setting throughout selected overnight booking period.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Stay comfortably across six bedrooms within the private resort during your visit.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Rest comfortably overnight with your family, friends, or group together.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Make use of the private pool for swimming, relaxation, and quality time together.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Add excitement to your stay with the water slide and available recreation.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Spend time playing indoor games and enjoying recreational activities together.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Give children their own dedicated space to play and have fun.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Prepare meals using the available BBQ setup for relaxed outdoor gatherings.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Set the mood with the available music setup during your stay.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Prepare, serve, and share meals using the available dining and hall spaces.</span>
                </p>
                <p className="mb-0 flex items-center gap-[8px]">
                  <CheckCircle2 className="size-[15px] text-[#7c510a] shrink-0" />
                  <span className="leading-[25px]">Relax outdoors in the open areas while spending quality time together.</span>
                </p>
              </div>
            </div>
          </div>
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="538:3001">
            <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[150px] mt-[129px] place-items-start relative row-1" data-node-id="538:3002">
              <a aria-label="Book overnight stay at GVK Resorts" href="/booking?experience=overnight-stay" className="bg-[var(--charcoal-headings,#20242b)] col-1 content-stretch flex h-[52px] items-center justify-center ml-0 mt-[308.75px] p-[8px] relative rounded-[4px] row-1 w-[245px] gvk-button-52 cursor-pointer no-underline hover:bg-[#7c510a] transition-colors" data-node-id="538:3003">
                <div className="content-stretch flex items-center px-[32px] py-[16px] relative rounded-[5px] shrink-0" data-node-id="538:3004">
                  <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="538:3005">
                    BOOK OVERNIGHT STAY →
                  </p>
                </div>
              </a>
              <div className="[word-break:break-word] bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid col-1 content-stretch flex flex-col font-['Lora:Medium'] font-medium gap-[9px] items-center justify-center leading-[normal] ml-[140px] mt-0 py-[8px] relative rounded-[3px] row-1 text-center w-[272px]" data-node-id="538:3006">
                <p className="min-w-full relative shrink-0 text-[18px] text-[color:var(--charcoal-headings,#20242b)] w-[min-content] flex items-center justify-center gap-[6px]" data-node-id="538:3007">
                  <Clock className="size-[16px] text-[#7c510a] shrink-0" />
                  DURATION
                </p>
                <p className="relative shrink-0 text-[48px] text-[color:var(--brown-accent,#7c510a)] whitespace-nowrap" data-node-id="538:3008">
                  24 Hours
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] col-1 font-['Lora:Medium'] font-medium grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="538:3009">
              <div className="bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid col-1 content-stretch flex flex-col gap-[9px] items-center justify-center ml-0 mt-0 py-[8px] relative rounded-[3px] row-1 w-[272px]" data-node-id="538:3010">
                <p className="leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--charcoal-headings,#20242b)] text-center w-[min-content] flex items-center justify-center gap-[6px]" data-node-id="538:3011">
                  <Tag className="size-[16px] text-[#7c510a] shrink-0" />
                  PRICE
                </p>
                <p className="leading-[0] relative shrink-0 text-[0px] text-[color:var(--brown-accent,#7c510a)] whitespace-nowrap" data-node-id="538:3012">
                  <span className="leading-[normal] text-[#7c510a] text-[48px]">₹ 22,000</span>
                  <span className="leading-[normal] text-[#7c510a] text-[14px]">{`/ Full Day `}</span>
                </p>
              </div>
              <div className="bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid col-1 content-stretch flex flex-col gap-[9px] items-center justify-center ml-0 mt-[274px] py-[8px] relative rounded-[3px] row-1 w-[272px]" data-node-id="538:3013">
                <p className="leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--charcoal-headings,#20242b)] text-center w-[min-content] flex items-center justify-center gap-[6px]" data-node-id="538:3014">
                  <Users className="size-[16px] text-[#7c510a] shrink-0" />
                  GUEST CAPACITY
                </p>
                <p className="leading-[0] relative shrink-0 text-[0px] text-[color:var(--brown-accent,#7c510a)] whitespace-nowrap" data-node-id="538:3015">
                  <span className="leading-[normal] text-[#7c510a] text-[14px]">Up to</span>
                  <span className="leading-[normal] text-[#7c510a] text-[30px]">{` `}</span>
                  <span className="leading-[normal] text-[#7c510a] text-[48px]">25</span>
                  <span className="leading-[normal] text-[#7c510a] text-[30px]">{` `}</span>
                  <span className="leading-[normal] text-[#7c510a] text-[14px]">Guests</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="before-you-book" className="absolute content-stretch flex flex-col gap-[32px] items-start left-[114px] top-[2833px] w-[1240px]" data-node-id="538:3016">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="538:3017">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0 w-full" data-node-id="538:3018">
            <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:3019">
              BEFORE YOU BOOK
            </p>
            <p className="font-['Playfair_Display:Medium'] font-medium relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full" data-node-id="538:3020">
              A FEW IMPORTANT DETAILS
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[1087px]" data-node-id="538:3021">
          <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[17px] items-start p-[8px] relative rounded-[5px] shrink-0 w-full" data-node-id="538:3022">
            <p className="capitalize font-['Lora:Medium'] font-medium leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--charcoal-headings,#20242b)] w-[min-content] flex items-center gap-[10px]" data-node-id="538:3023">
              <CalendarCheck className="size-[20px] text-[#7c510a] shrink-0" />
              01 — Check your date before booking
            </p>
            <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] whitespace-nowrap" data-node-id="538:3024">
              <p className="leading-[25px] mb-0 whitespace-pre">{`Select your preferred date during the booking process and the system will automatically check whether GVK Resorts is available. If your selected date is unavailable, `}</p>
              <p className="leading-[25px] whitespace-pre">you can choose another date before continuing.</p>
            </div>
          </div>
          <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[17px] items-start p-[8px] relative rounded-[5px] shrink-0 w-full" data-node-id="538:3025">
            <p className="capitalize font-['Lora:Medium'] font-medium leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--charcoal-headings,#20242b)] w-[min-content] flex items-center gap-[10px]" data-node-id="538:3026">
              <Key className="size-[20px] text-[#7c510a] shrink-0" />
              02 — The entire resort is yours
            </p>
            <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] whitespace-nowrap" data-node-id="538:3027">
              <p className="leading-[25px] mb-0 whitespace-pre">{`Every booking is made for the entire private resort rather than individual rooms. Your selected package, date, and booking duration determine the access and `}</p>
              <p className="leading-[25px] whitespace-pre">experience available to your group.</p>
            </div>
          </div>
          <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[17px] items-start p-[8px] relative shrink-0 w-full" data-node-id="538:3028">
            <p className="capitalize font-['Lora:Medium'] font-medium leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--charcoal-headings,#20242b)] w-[min-content] flex items-center gap-[10px]" data-node-id="538:3029">
              <Users className="size-[20px] text-[#7c510a] shrink-0" />
              03 — Plan your group accordingly
            </p>
            <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] whitespace-nowrap" data-node-id="538:3030">
              <p className="leading-[25px] mb-0 whitespace-pre">{`Guest capacity varies depending on the selected package. The applicable capacity will be clearly displayed during the booking process so you can choose the option `}</p>
              <p className="leading-[25px] whitespace-pre">that suits your group.</p>
            </div>
          </div>
          <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[17px] items-start p-[8px] relative rounded-[5px] shrink-0 w-full" data-node-id="538:3031">
            <p className="capitalize font-['Lora:Medium'] font-medium leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--charcoal-headings,#20242b)] w-[min-content] flex items-center gap-[10px]" data-node-id="538:3032">
              <CreditCard className="size-[20px] text-[#7c510a] shrink-0" />
              04 — Know your total before you pay
            </p>
            <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] whitespace-nowrap" data-node-id="538:3033">
              <p className="leading-[25px] mb-0 whitespace-pre">{`Your selected package price, applicable charges, payment amount, and any remaining balance will be displayed clearly before you proceed with payment and confirm `}</p>
              <p className="leading-[25px] whitespace-pre">your booking.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex flex-col gap-[32px] h-[616px] items-center justify-center left-[100px] px-[64px] py-[32px] top-[3512px] w-[1240px]" data-node-id="538:3034">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame125} />
          <div className="absolute bg-[rgba(0,0,0,0.7)] inset-0" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-normal gap-[12px] items-center justify-center relative shrink-0 text-center text-white w-full" data-node-id="538:3035">
          <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0" data-node-id="538:3036">
            <p className="font-['Lora:Regular'] leading-[normal] relative shrink-0 text-[14px] w-[249px]" data-node-id="538:3037">
              READY TO PLAN YOUR VISIT?
            </p>
            <div className="font-['Playfair_Display:Regular'] leading-[0] relative shrink-0 text-[48px] whitespace-nowrap" data-node-id="538:3038">
              <p className="leading-[normal] mb-0 whitespace-pre">{`CHOOSE YOUR DATE. `}</p>
              <p className="leading-[normal] whitespace-pre">{`WE'LL TAKE CARE OF THE REST.`}</p>
            </div>
          </div>
          <p className="font-['Lora:Regular'] leading-[25px] min-w-full relative shrink-0 text-[18px] w-[min-content]" data-node-id="538:3039">
            Choose your date and book the entire resort for your group.
          </p>
        </div>
        <a aria-label="Book now at GVK Resorts" href="/booking" className="bg-white border border-solid border-white content-stretch flex h-[52px] items-center px-[64px] py-[24px] relative rounded-[4px] shrink-0 gvk-button-52 cursor-pointer no-underline shadow-md hover:shadow-lg transition-all group" data-node-id="538:3040">
          <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[#20242b] group-hover:text-[#7c510a] whitespace-nowrap transition-colors" data-node-id="538:3041">
            BOOK NOW →
          </p>
        </a>
        <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="538:3042">{`SPACE TO RELAX · PLAY · CELEBRATE `}</p>
      </div>
      <Footer className="absolute left-0 top-[4208px]" dataNodeId="538:3043" />
    </div>
  );
}
