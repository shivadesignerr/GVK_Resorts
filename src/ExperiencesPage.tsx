import Footer from "./Footer";
import Navbar from "./Navbar";
import { Check, Users, Clock, Sparkles } from "lucide-react";
const assetPathPrefix = "/assets";
const imgFrame10 = `${assetPathPrefix}/82cb6.png`;
const imgRectangle40 = `${assetPathPrefix}/experience-day-outing.png`;
const imgRectangle41 = `${assetPathPrefix}/experience-friends-groups.png`;
const imgRectangle42 = `${assetPathPrefix}/experience-couples.png`;
const imgRectangle43 = `${assetPathPrefix}/experience-celebrations.png`;
const imgRectangle44 = `${assetPathPrefix}/experience-team-outing.png`;
const imgRectangle45 = `${assetPathPrefix}/experience-family-gatherings.png`;
const imgFrame125 = `${assetPathPrefix}/a2e9e.png`;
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
const imgSvgRepoIconCarrier = `${assetPathPrefix}/e4b1d.svg`;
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
const imgGroup25 = `${assetPathPrefix}/f4b60.svg`;
const imgVector21 = `${assetPathPrefix}/11b77.svg`;
const imgLine17 = `${assetPathPrefix}/bd251.svg`;
const imgLine18 = `${assetPathPrefix}/b2877.svg`;
const imgVector16 = `${assetPathPrefix}/95049.svg`;
const imgVector558 = `${assetPathPrefix}/44ef7.svg`;
const imgVector17 = `${assetPathPrefix}/feedc.svg`;
const imgRectangle46 = `${assetPathPrefix}/9739d.svg`;
const imgRectangle47 = `${assetPathPrefix}/98714.svg`;
const imgRectangle48 = `${assetPathPrefix}/24062.svg`;
const imgRectangle49 = `${assetPathPrefix}/d87c8.svg`;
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
const imgSvgRepoIconCarrier1 = `${assetPathPrefix}/2b85c.svg`;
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
const imgRectangle50 = `${assetPathPrefix}/fa8d4.svg`;
const imgRectangle51 = `${assetPathPrefix}/b97eb.svg`;
const imgRectangle52 = `${assetPathPrefix}/46169.svg`;
const imgRectangle53 = `${assetPathPrefix}/38460.svg`;
const imgRectangle54 = `${assetPathPrefix}/a0708.svg`;
const imgRectangle55 = `${assetPathPrefix}/8f1e3.svg`;
const imgEllipse18 = `${assetPathPrefix}/9382c.svg`;
const imgEllipse19 = `${assetPathPrefix}/51246.svg`;
const imgVector555 = `${assetPathPrefix}/9bd95.svg`;
const imgVector559 = `${assetPathPrefix}/4b5dc.svg`;
const imgGroup319 = `${assetPathPrefix}/6b846.svg`;
const imgGroup320 = `${assetPathPrefix}/d0eef.svg`;
const imgGroup321 = `${assetPathPrefix}/50d69.svg`;
const imgGroup868 = `${assetPathPrefix}/b1ebf.svg`;

export default function ExperiencesPage() {
  return (
    <div className="experiences-page bg-[#f7f5ef] relative size-full" data-node-id="538:1354" data-name="Experiences Page">
      <Navbar />
      <div className="absolute border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex flex-col gap-[32px] h-[763px] items-center justify-center left-0 px-[32px] py-[16px] top-0 w-[1440px]" id="top" data-node-id="538:1355">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame10} fetchPriority="high" loading="eager" />
          <div className="absolute bg-[rgba(0,0,0,0.6)] inset-0" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-normal items-center justify-center leading-[normal] relative shrink-0 text-center text-white w-full" data-node-id="538:1356">
          <p className="font-['Lora:Medium'] font-medium relative shrink-0 text-[13px] text-center w-full whitespace-nowrap gvk-hero-anim-subtitle" data-node-id="538:1357">
            EXPERIENCES AT GVK
          </p>
          <p className="font-['Playfair_Display:Regular'] relative shrink-0 text-[66px] whitespace-nowrap gvk-hero-anim-title" data-node-id="538:1358">
            MAKE TIME FOR WHAT MATTERS
          </p>
        </div>
        <div className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[18px] text-center text-white whitespace-nowrap gvk-hero-anim-desc" data-node-id="538:1359">
          <p className="leading-[25px] mb-0 whitespace-pre">From relaxed days with family and friends to celebrations and group outings, discover experiences designed around the</p>
          <p className="leading-[25px] whitespace-pre">{` way you want to spend your time.`}</p>
        </div>
        <div className="content-stretch flex gap-[25px] items-center relative shrink-0 gvk-hero-anim-btn" data-node-id="538:1360">
          <a aria-label="Book your stay at GVK Resorts" href="/booking" className="bg-white border border-solid border-white content-stretch flex items-center px-[32px] py-[16px] relative rounded-[2px] shrink-0 gvk-button-52 cursor-pointer no-underline shadow-md hover:shadow-lg transition-all group" data-node-id="538:1361">
            <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[#20242b] group-hover:text-[#7c510a] whitespace-nowrap transition-colors" data-node-id="538:1362">
              BOOK YOUR STAY →
            </p>
          </a>
          <a aria-label="Explore experiences section" href="#experiences" className="border border-solid border-white content-stretch flex items-center px-[32px] py-[16px] relative rounded-[2px] shrink-0 gvk-button-52 cursor-pointer no-underline hover:bg-white/10 transition-colors" data-node-id="538:1363">
            <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="538:1364">
              <span className="leading-[normal]">EXPLORE E</span>
              <span className="leading-[normal] uppercase">{`xperiences `}</span>
              <span className="leading-[normal]">{`→ `}</span>
            </p>
          </a>
        </div>
        
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[16px] items-center left-[100px] text-center top-[843px] w-[1240px]" data-node-id="538:1492">
        <div className="content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0 w-full" data-node-id="538:1493">
          <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1494">
            MAKE YOUR STAY YOUR OWN
          </p>
          <p className="font-['Playfair_Display:Medium'] font-medium relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full" data-node-id="538:1495">
            CHOOSE HOW YOU WANT TO SPEND YOUR TIME
          </p>
        </div>
        <p className="font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[18px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1496">
          From day outings and group get-togethers to couple moments, celebrations, corporate outings, and family gatherings, explore the different ways you can enjoy GVK Resorts.
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col h-[3736px] items-start justify-between left-[108px] px-[16px] py-[32px] top-[1076px]" id="experiences" data-node-id="538:1497">
        <div id="day-outing" className="content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-node-id="538:1498">
          <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[564px]" data-node-id="538:1499">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[505px]" data-node-id="538:1500">
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="538:1501">
                <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full whitespace-nowrap" data-node-id="538:1502">
                  01 — DAY OUTING
                </p>
                <div className="font-['Playfair_Display:Regular'] font-normal leading-[0] relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] whitespace-nowrap" data-node-id="538:1503">
                  <p className="leading-[normal] mb-0">A DAY TO RELAX, PLAY</p>
                  <p className="leading-[normal]">{`& CONNECT`}</p>
                </div>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] whitespace-nowrap" data-node-id="538:1504">
                <p className="leading-[25px] mb-0 whitespace-pre">{`Enjoy a private day at GVK Resorts with family, friends, or your group. `}</p>
                <p className="leading-[25px] mb-0 whitespace-pre">{`Make the most of the pool, recreation, games, and open spaces `}</p>
                <p className="leading-[25px] whitespace-pre">while spending quality time together.</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="538:1505">
              <div className="[word-break:break-word] bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[10px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0" data-node-id="538:1506">
                <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[#7c510a] w-full" data-node-id="538:1507">
                  <Check className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />WHAT YOU GET
                </p>
                <ul className="block font-['Lora:Regular'] font-normal leading-[0] list-disc relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1508">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">Private resort access</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Swimming pool`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Water slide & pool recreation`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Indoor games`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Kids' recreation space`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Outdoor leisure areas`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Event lawn & stage`}</span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[25px]">{` Dining & hall spaces`}</span>
                  </li>
                </ul>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-[303px]" data-node-id="538:1509">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="538:1510">
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1511">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1512">
                      <Users className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />IDEAL FOR
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1513">
                      Families · Friends · Groups · Day Trips
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1514">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1515">
                      <Clock className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />DURATION
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1516">
                      Full Day · Morning to Evening
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1517">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1518">
                      <Sparkles className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />KEY DIFFERENCE
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1519">
                      Private Resort · No Overnight Stay
                    </p>
                  </div>
                </div>
                <a aria-label="Plan your day outing at GVK Resorts" href="/booking?experience=day-outing" className="bg-[var(--charcoal-headings,#20242b)] border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex items-center justify-center p-[16px] relative rounded-[4px] shrink-0 w-full gvk-button-52 cursor-pointer no-underline hover:bg-[#7c510a] transition-colors" data-node-id="538:1520">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Lora:Medium'] font-medium leading-[20px] min-w-px relative text-[14px] text-center text-white uppercase whitespace-pre-wrap" data-node-id="538:1521">{`Plan Your Day Outing  →`}</p>
                </a>
              </div>
            </div>
          </div>
          <div className="h-[475px] relative shrink-0 w-[572px]" data-node-id="538:1522">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle40} />
          </div>
        </div>
        <div id="friends-and-groups" className="content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-node-id="538:1523">
          <div className="h-[475px] relative shrink-0 w-[572px]" data-node-id="538:1524">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle41} />
          </div>
          <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[564px]" data-node-id="538:1525">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[505px]" data-node-id="538:1526">
              <div className="content-stretch flex flex-col gap-[4px] items-start leading-[normal] relative shrink-0 w-full" data-node-id="538:1527">
                <p className="font-['Lora:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full whitespace-nowrap" data-node-id="538:1528">{`02 — FRIENDS & GROUPS`}</p>
                <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full" data-node-id="538:1529">
                  TIME TO HAVE FUN TOGETHER
                </p>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] whitespace-nowrap" data-node-id="538:1530">
                <p className="leading-[25px] mb-0 whitespace-pre">Bring your friends or group together for a private resort experience filled</p>
                <p className="leading-[25px] mb-0 whitespace-pre">{` with recreation, pool time, games, and relaxed moments away from `}</p>
                <p className="leading-[25px] whitespace-pre">the usual routine.</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="538:1531">
              <div className="[word-break:break-word] bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[10px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[234px]" data-node-id="538:1532">
                <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[#7c510a] w-full" data-node-id="538:1533">
                  <Check className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />WHAT YOU GET
                </p>
                <ul className="block font-['Lora:Regular'] font-normal leading-[0] list-disc relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1534">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">Private resort access</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Swimming pool`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Water slide & recreation`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Indoor games`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Group leisure spaces`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Outdoor seating areas`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Event lawn & stage`}</span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[25px]">{` Dining & hall spaces`}</span>
                  </li>
                </ul>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-[303px]" data-node-id="538:1535">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="538:1536">
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1537">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1538">
                      <Users className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />IDEAL FOR
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1539">
                      Friends · Peer Groups · Large Groups
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1540">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1541">
                      <Clock className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />DURATION
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1542">
                      Full Day · Overnight Options
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1543">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1544">
                      <Sparkles className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />KEY DIFFERENCE
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1545">
                      Group Recreation · Shared Experiences
                    </p>
                  </div>
                </div>
                <a aria-label="Plan your group outing at GVK Resorts" href="/booking?experience=day-outing" className="bg-[var(--charcoal-headings,#20242b)] border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex items-center justify-center px-[16px] py-[24px] relative rounded-[4px] shrink-0 w-full gvk-button-52 cursor-pointer no-underline hover:bg-[#7c510a] transition-colors" data-node-id="538:1546">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Lora:Medium'] font-medium leading-[20px] min-w-px relative text-[14px] text-center text-white uppercase" data-node-id="538:1547">
                    Plan Your Group Outing →
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div id="couple-moments" className="content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-node-id="538:1548">
          <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[564px]" data-node-id="538:1549">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[505px]" data-node-id="538:1550">
              <div className="content-stretch flex flex-col gap-[4px] items-start leading-[normal] relative shrink-0 w-full" data-node-id="538:1551">
                <p className="font-['Lora:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full whitespace-nowrap" data-node-id="538:1552">
                  03 — COUPLE MOMENTS
                </p>
                <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full" data-node-id="538:1553">
                  MAKE TIME FOR EACH OTHER
                </p>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] whitespace-nowrap" data-node-id="538:1554">
                <p className="leading-[25px] mb-0 whitespace-pre">Enjoy meaningful time together in a private resort setting, with comfortable spaces,</p>
                <p className="leading-[25px] whitespace-pre">{` peaceful surroundings, and opportunities to relax and reconnect.`}</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="538:1555">
              <div className="[word-break:break-word] bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[10px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[234px]" data-node-id="538:1556">
                <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[#7c510a] w-full" data-node-id="538:1557">
                  <Check className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />WHAT YOU GET
                </p>
                <ul className="block font-['Lora:Regular'] font-normal leading-[0] list-disc relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1558">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">Private resort setting</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Swimming pool`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Comfortable leisure spaces`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Outdoor surroundings`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Indoor recreation`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Relaxed private time`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Dining & hall spaces`}</span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[25px]">{` Overnight stay options`}</span>
                  </li>
                </ul>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-[303px]" data-node-id="538:1559">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="538:1560">
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1561">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1562">
                      <Users className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />IDEAL FOR
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1563">
                      Couples · Private Time · Relaxed Outings
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1564">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1565">
                      <Clock className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />DURATION
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1566">
                      Day Outing · Overnight Stay
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1567">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1568">
                      <Sparkles className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />KEY DIFFERENCE
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1569">
                      Privacy · Quality Time Together
                    </p>
                  </div>
                </div>
                <a aria-label="Plan your couple experience at GVK Resorts" href="/booking?experience=overnight-stay" className="bg-[var(--charcoal-headings,#20242b)] border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex items-center justify-center px-[16px] py-[24px] relative rounded-[4px] shrink-0 w-full gvk-button-52 cursor-pointer no-underline hover:bg-[#7c510a] transition-colors" data-node-id="538:1570">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Lora:Medium'] font-medium leading-[20px] min-w-px relative text-[14px] text-center text-white uppercase" data-node-id="538:1571">
                    Plan Your Couple Experience →
                  </p>
                </a>
              </div>
            </div>
          </div>
          <div className="h-[475px] relative shrink-0 w-[572px]" data-node-id="538:1572">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle42} />
          </div>
        </div>
        <div id="celebrations" className="content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-node-id="538:1573">
          <div className="h-[475px] relative shrink-0 w-[572px]" data-node-id="538:1574">
            <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgRectangle43} />
          </div>
          <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[564px]" data-node-id="538:1575">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[505px]" data-node-id="538:1576">
              <div className="content-stretch flex flex-col gap-[4px] items-start leading-[normal] relative shrink-0 w-full" data-node-id="538:1577">
                <p className="font-['Lora:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full whitespace-nowrap" data-node-id="538:1578">{`04 — BIRTHDAYS & CELEBRATIONS `}</p>
                <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full" data-node-id="538:1579">
                  MAKE YOUR SPECIAL DAY MEMORABLE
                </p>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] whitespace-nowrap" data-node-id="538:1580">
                <p className="leading-[25px] mb-0 whitespace-pre">Celebrate birthdays and special occasions in a private resort setting with</p>
                <p className="leading-[25px] whitespace-pre">{` spacious gathering areas, recreation, and room to enjoy the occasion with your guests.`}</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="538:1581">
              <div className="[word-break:break-word] bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[10px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[234px]" data-node-id="538:1582">
                <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[#7c510a] w-full" data-node-id="538:1583">
                  <Check className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />WHAT YOU GET
                </p>
                <ul className="block font-['Lora:Regular'] font-normal leading-[0] list-disc relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1584">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">Private celebration setting</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Event lawn`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Stage`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Swimming pool`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Indoor games`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Outdoor gathering spaces`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Dining & hall spaces`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Leisure areas`}</span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[25px]">{` Sound system`}</span>
                  </li>
                </ul>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-[303px]" data-node-id="538:1585">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="538:1586">
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1587">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1588">
                      <Users className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />IDEAL FOR
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1589">
                      Birthdays · Celebrations · Special Occasions
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1590">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1591">
                      <Clock className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />DURATION
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1592">
                      Full Day · Celebration Access
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1593">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1594">
                      <Sparkles className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />KEY DIFFERENCE
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1595">
                      Private Space · Special Celebrations
                    </p>
                  </div>
                </div>
                <a aria-label="Plan your celebration at GVK Resorts" href="/booking?experience=celebrations" className="bg-[var(--charcoal-headings,#20242b)] border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex items-center justify-center px-[16px] py-[24px] relative rounded-[4px] shrink-0 w-full gvk-button-52 cursor-pointer no-underline hover:bg-[#7c510a] transition-colors" data-node-id="538:1596">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Lora:Medium'] font-medium leading-[20px] min-w-px relative text-[14px] text-center text-white uppercase" data-node-id="538:1597">
                    Plan Your Celebration →
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div id="corporate-outings" className="content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-node-id="538:1598">
          <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[564px]" data-node-id="538:1599">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[505px]" data-node-id="538:1600">
              <div className="content-stretch flex flex-col gap-[4px] items-start leading-[normal] relative shrink-0 w-full" data-node-id="538:1601">
                <p className="font-['Lora:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full whitespace-nowrap" data-node-id="538:1602">
                  05 — CORPORATE OUTINGS
                </p>
                <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full" data-node-id="538:1603">
                  STEP AWAY FROM THE WORK ROUTINE
                </p>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] whitespace-nowrap" data-node-id="538:1604">
                <p className="leading-[25px] mb-0 whitespace-pre">Give your team a refreshing change of environment with space to relax, enjoy recreation,</p>
                <p className="leading-[25px] whitespace-pre">{` interact with colleagues, and spend quality time together.`}</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="538:1605">
              <div className="[word-break:break-word] bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[10px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[234px]" data-node-id="538:1606">
                <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[#7c510a] w-full" data-node-id="538:1607">
                  <Check className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />WHAT YOU GET
                </p>
                <ul className="block font-['Lora:Regular'] font-normal leading-[0] list-disc relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1608">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">Private resort setting</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Swimming pool`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Indoor games`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Water recreation`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Outdoor gathering spaces`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Group leisure areas`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Dining & hall spaces`}</span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[25px]">{` Event lawn & stage`}</span>
                  </li>
                </ul>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-[303px]" data-node-id="538:1609">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="538:1610">
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1611">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1612">
                      <Users className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />IDEAL FOR
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1613">
                      Office Teams · Companies · Corporate Groups
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1614">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1615">
                      <Clock className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />DURATION
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1616">
                      Full Day · Overnight Options
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1617">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1618">
                      <Sparkles className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />KEY DIFFERENCE
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1619">
                      Team Time · Outside The Workplace
                    </p>
                  </div>
                </div>
                <a aria-label="Plan your team outing at GVK Resorts" href="/booking?experience=day-outing" className="bg-[var(--charcoal-headings,#20242b)] border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex items-center justify-center px-[16px] py-[24px] relative rounded-[4px] shrink-0 w-full gvk-button-52 cursor-pointer no-underline hover:bg-[#7c510a] transition-colors" data-node-id="538:1620">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Lora:Medium'] font-medium leading-[20px] min-w-px relative text-[14px] text-center text-white uppercase" data-node-id="538:1621">
                    Plan Your Team Outing →
                  </p>
                </a>
              </div>
            </div>
          </div>
          <div className="h-[475px] relative shrink-0 w-[572px]" data-node-id="538:1622">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle44} />
          </div>
        </div>
        <div id="family-gatherings" className="content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-node-id="538:1623">
          <div className="h-[475px] relative shrink-0 w-[572px]" data-node-id="538:1624">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle45} />
          </div>
          <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[564px]" data-node-id="538:1625">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[505px]" data-node-id="538:1626">
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="538:1627">
                <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full whitespace-nowrap" data-node-id="538:1628">
                  06 — FAMILY GATHERINGS
                </p>
                <div className="font-['Playfair_Display:Regular'] font-normal leading-[0] relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] whitespace-nowrap" data-node-id="538:1629">
                  <p className="leading-[normal] mb-0 whitespace-pre">{`BRING EVERYONE `}</p>
                  <p className="leading-[normal] whitespace-pre">TOGETHER IN ONE PLACE</p>
                </div>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] whitespace-nowrap" data-node-id="538:1630">
                <p className="leading-[25px] mb-0 whitespace-pre">Create meaningful family moments in a spacious private setting where multiple</p>
                <p className="leading-[25px] whitespace-pre">{` households can relax, enjoy recreation, share meals, and spend time together.`}</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="538:1631">
              <div className="[word-break:break-word] bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[10px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[234px]" data-node-id="538:1632">
                <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[#7c510a] w-full" data-node-id="538:1633">
                  <Check className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />WHAT YOU GET
                </p>
                <ul className="block font-['Lora:Regular'] font-normal leading-[0] list-disc relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1634">
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">Private resort access</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Swimming pool`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Indoor games`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Kids' recreation`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Outdoor leisure spaces`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Dining & hall spaces`}</span>
                  </li>
                  <li className="mb-0 ms-[21px]">
                    <span className="leading-[25px]">{` Gathering areas`}</span>
                  </li>
                  <li className="ms-[21px]">
                    <span className="leading-[25px]">{` Overnight accommodation`}</span>
                  </li>
                </ul>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-[303px]" data-node-id="538:1635">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="538:1636">
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1637">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1638">
                      <Users className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />IDEAL FOR
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1639">
                      Extended Families · Multiple Households · Gatherings
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1640">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1641">
                      <Clock className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />DURATION
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1642">
                      Full Day · Overnight Options
                    </p>
                  </div>
                  <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[6px] items-start px-[16px] py-[4px] relative rounded-[3px] shrink-0 w-full" data-node-id="538:1643">
                    <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1644">
                      <Sparkles className="size-4 text-[#7c510a] shrink-0 inline-block mr-1.5" />KEY DIFFERENCE
                    </p>
                    <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:1645">
                      Larger Groups · Family Togetherness
                    </p>
                  </div>
                </div>
                <a aria-label="Plan your family gathering at GVK Resorts" href="/booking?experience=overnight-stay" className="bg-[var(--charcoal-headings,#20242b)] border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex items-center justify-center px-[16px] py-[24px] relative rounded-[4px] shrink-0 w-full gvk-button-52 cursor-pointer no-underline hover:bg-[#7c510a] transition-colors" data-node-id="538:1646">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Lora:Medium'] font-medium leading-[20px] min-w-px relative text-[14px] text-center text-white uppercase" data-node-id="538:1647">
                    Plan Your Family Gathering →
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer className="absolute left-0 top-[5588px]" dataNodeId="538:1648" />
      <div className="absolute border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex flex-col gap-[32px] h-[616px] items-center justify-center left-[100px] px-[64px] py-[32px] top-[4892px] w-[1240px]" id="contact" data-node-id="538:1803">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame125} />
          <div className="absolute bg-[rgba(0,0,0,0.6)] inset-0" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-normal gap-[12px] items-center justify-center relative shrink-0 text-white w-full" data-node-id="538:1804">
          <div className="content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0 whitespace-nowrap" data-node-id="538:1805">
            <p className="font-['Lora:Regular'] relative shrink-0 text-[14px] text-center" data-node-id="538:1806">
              READY TO PLAN YOUR EXPERIENCE?
            </p>
            <p className="font-['Playfair_Display:Regular'] relative shrink-0 text-[48px]" data-node-id="538:1807">
              YOUR TIME. YOUR PEOPLE. YOUR PLACE.
            </p>
          </div>
          <p className="font-['Lora:Regular'] leading-[25px] min-w-full relative shrink-0 text-[18px] text-center w-[min-content]" data-node-id="538:1808">
            Choose your experience, select your date, and book the entire resort for your group.
          </p>
        </div>
        <div className="bg-white border border-solid border-white content-stretch flex items-center px-[32px] py-[16px] relative rounded-[4px] shrink-0 gvk-button-52 group" data-node-id="538:1809">
          <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[#20242b] group-hover:text-[#7c510a] whitespace-nowrap transition-colors" data-node-id="538:1810">
            BOOK NOW →
          </p>
        </div>
        <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="538:1811">
          MADE FOR RELAXATION · FUN · TOGETHERNESS
        </p>
      </div>
    </div>
  );
}
