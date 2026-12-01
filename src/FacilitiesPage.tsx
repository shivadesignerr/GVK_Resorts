import Footer from "./Footer";
import Navbar from "./Navbar";
import { Waves, Sparkles, BedDouble, Gamepad2, Smile, PartyPopper, UtensilsCrossed, Music } from "lucide-react";
const assetPathPrefix = "/assets";
const imgFrame10 = `${assetPathPrefix}/3ae7c.png`;
const imgRectangle40 = `${assetPathPrefix}/facility-swimming-pool.png`;
const imgRectangle41 = `${assetPathPrefix}/facility-water-slide.png`;
const imgRectangle42 = `${assetPathPrefix}/facility-guest-rooms.png`;
const imgRectangle43 = `${assetPathPrefix}/facility-indoor-games.png`;
const imgRectangle44 = `${assetPathPrefix}/facility-kids-recreation.png`;
const imgRectangle45 = `${assetPathPrefix}/facility-event-lawn.png`;
const imgRectangle46 = `${assetPathPrefix}/facility-bbq-kitchen.png`;
const imgRectangle47 = `${assetPathPrefix}/facility-music-setup.png`;
const imgFrame125 = `${assetPathPrefix}/3cc88.png`;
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
const imgGroup25 = `${assetPathPrefix}/f4b60.svg`;
const imgVector21 = `${assetPathPrefix}/11b77.svg`;
const imgLine17 = `${assetPathPrefix}/bd251.svg`;
const imgLine18 = `${assetPathPrefix}/b2877.svg`;
const imgVector16 = `${assetPathPrefix}/95049.svg`;
const imgVector558 = `${assetPathPrefix}/44ef7.svg`;
const imgVector17 = `${assetPathPrefix}/feedc.svg`;
const imgRectangle48 = `${assetPathPrefix}/9739d.svg`;
const imgRectangle49 = `${assetPathPrefix}/98714.svg`;
const imgRectangle50 = `${assetPathPrefix}/24062.svg`;
const imgRectangle51 = `${assetPathPrefix}/d87c8.svg`;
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
const imgRectangle52 = `${assetPathPrefix}/fa8d4.svg`;
const imgRectangle53 = `${assetPathPrefix}/b97eb.svg`;
const imgRectangle54 = `${assetPathPrefix}/46169.svg`;
const imgRectangle55 = `${assetPathPrefix}/38460.svg`;
const imgRectangle56 = `${assetPathPrefix}/a0708.svg`;
const imgRectangle57 = `${assetPathPrefix}/8f1e3.svg`;
const imgEllipse18 = `${assetPathPrefix}/9382c.svg`;
const imgEllipse19 = `${assetPathPrefix}/51246.svg`;
const imgVector555 = `${assetPathPrefix}/9bd95.svg`;
const imgVector559 = `${assetPathPrefix}/4b5dc.svg`;
const imgGroup319 = `${assetPathPrefix}/6b846.svg`;
const imgGroup320 = `${assetPathPrefix}/d0eef.svg`;
const imgGroup321 = `${assetPathPrefix}/50d69.svg`;
const imgGroup868 = `${assetPathPrefix}/b1ebf.svg`;

export default function FacilitiesPage() {
  return (
    <div className="facilities-page bg-[#f7f5ef] relative size-full" data-node-id="538:1812" data-name="facilities page">
      <Navbar />
      <div className="absolute border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex flex-col gap-[32px] h-[763px] items-center justify-center left-0 px-[32px] py-[16px] top-0 w-[1440px]" data-node-id="538:1813">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-full left-[-1.9%] max-w-none top-[0.01%] w-[118.23%]" src={imgFrame10} fetchPriority="high" loading="eager" />
          </div>
          <div className="absolute bg-[rgba(0,0,0,0.75)] inset-0" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-normal items-center justify-center relative shrink-0 text-center text-white w-full" data-node-id="538:1814">
          <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[13px] text-center w-full whitespace-nowrap gvk-hero-anim-subtitle" data-node-id="538:1815">
            FACILITIES AT GVK
          </p>
          <div className="font-['Playfair_Display:Regular'] leading-[0] relative shrink-0 text-[66px] whitespace-nowrap gvk-hero-anim-title" data-node-id="538:1816">
            <p className="leading-[normal] mb-0 whitespace-pre">EVERYTHING YOU NEED TO</p>
            <p className="leading-[normal] whitespace-pre">{` ENJOY YOUR STAY`}</p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[18px] text-center text-white whitespace-nowrap gvk-hero-anim-desc" data-node-id="538:1817">
          Discover the spaces and facilities at GVK Resorts, created for relaxation, recreation, comfortable stays, and memorable time together.
        </p>
        <div className="content-stretch flex gap-[25px] items-center relative shrink-0 gvk-hero-anim-btn" data-node-id="538:1818">
          <a aria-label="Book your stay at GVK Resorts" href="/booking" className="bg-white border border-solid border-white content-stretch flex items-center px-[32px] py-[16px] relative rounded-[2px] shrink-0 gvk-button-52 cursor-pointer no-underline shadow-md hover:shadow-lg transition-all group" data-node-id="538:1819">
            <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[#20242b] group-hover:text-[#7c510a] whitespace-nowrap transition-colors" data-node-id="538:1820">
              BOOK YOUR STAY →
            </p>
          </a>
          <a aria-label="Explore facilities section" href="#facilities" className="border border-solid border-white content-stretch flex items-center px-[32px] py-[16px] relative rounded-[2px] shrink-0 gvk-button-52 cursor-pointer no-underline hover:bg-white/10 transition-colors" data-node-id="538:1821">
            <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="538:1822">{`EXPLORE FACILITIES → `}</p>
          </a>
        </div>
        
      </div>
      <div className="absolute content-stretch flex flex-col gap-[100px] items-start left-[103px] top-[843px]" id="facilities" data-node-id="538:1950">
        <div className="content-stretch flex gap-[40px] items-center relative shrink-0 w-full" data-node-id="538:1951">
          <div className="border border-[var(--wireframe,#8b8b8b)] border-solid h-[419px] relative rounded-[6px] shrink-0 w-[606px]" data-node-id="538:1952">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[6px]">
              <img alt="" className="absolute h-[148%] left-[-36.51%] max-w-none top-[-33.85%] w-[136.44%]" src={imgRectangle40} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[590px]" data-node-id="538:1953">
            <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[581px]" data-node-id="538:1954">
              <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1955"><Waves className="size-4 text-[#7c510a] shrink-0 inline-block mr-2" />SWIMMING POOL</p>
              <div className="font-['Playfair_Display:Regular'] font-normal leading-[0] relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full whitespace-pre-wrap" data-node-id="538:1956">
                <p className="leading-[normal] mb-0">{`A REFRESHING SPACE TO `}</p>
                <p className="leading-[normal]">{`SWIM & UNWIND`}</p>
              </div>
            </div>
            <div className="font-['Lora:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-[min-content] whitespace-pre-wrap" data-node-id="538:1957">
              <p className="leading-[25px] mb-0">{`Enjoy the resort's private swimming pool during your visit. The pool offers ample space for`}</p>
              <p className="leading-[25px] mb-0">swimming and relaxation. Spend quality time with family, friends, or your group.</p>
              <p className="leading-[25px] mb-0">{`Enjoy refreshing pool time in a comfortable setting. A dedicated space for leisure, `}</p>
              <p className="leading-[25px]">recreation, and fun.</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[40px] items-center relative shrink-0" data-node-id="538:1958">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="538:1959">
            <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-node-id="538:1960">
              <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-[min-content]" data-node-id="538:1961"><Sparkles className="size-4 text-[#7c510a] shrink-0 inline-block mr-2" />WATER SLIDE</p>
              <div className="font-['Playfair_Display:Regular'] font-normal leading-[0] relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] whitespace-nowrap" data-node-id="538:1962">
                <p className="leading-[normal] mb-0">BRING MORE EXCITEMENT</p>
                <p className="leading-[normal]">TO THE WATER</p>
              </div>
            </div>
            <p className="font-['Lora:Regular'] font-normal leading-[25px] min-w-full relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-[min-content]" data-node-id="538:1963">{`Enjoy the resort's water slide alongside the private swimming pool. It adds more fun and excitement to your pool time. Guests can enjoy sliding, playing, and spending quality time together. The water slide brings an exciting touch to the resort's water recreation area.`}</p>
          </div>
          <div className="border border-[var(--wireframe,#8b8b8b)] border-solid h-[419px] relative rounded-[6px] shrink-0 w-[606px]" data-node-id="538:1964">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle41} />
          </div>
        </div>
        <div className="content-stretch flex gap-[40px] items-center relative shrink-0" data-node-id="538:1965">
          <div className="h-[419px] relative rounded-[6px] shrink-0 w-[606px]" data-node-id="538:1966">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle42} />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[590px]" data-node-id="538:1967">
            <div className="content-stretch flex flex-col gap-[5px] items-start leading-[normal] relative shrink-0 w-[581px]" data-node-id="538:1968">
              <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1969"><BedDouble className="size-4 text-[#7c510a] shrink-0 inline-block mr-2" />COMFORTABLE STAY</p>
              <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full" data-node-id="538:1970">
                SIX BEDROOMS FOR A RELAXED STAY
              </p>
            </div>
            <p className="font-['Lora:Regular'] font-normal leading-[25px] min-w-full relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-[min-content]" data-node-id="538:1971">
              Enjoy a comfortable overnight stay within the private resort. The property includes six bedrooms designed for families, friends, and groups. Guests can relax together and make the most of their time at the resort.
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[40px] items-center relative shrink-0 w-full" data-node-id="538:1972">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[590px]" data-node-id="538:1973">
            <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[581px]" data-node-id="538:1974">
              <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1975"><Gamepad2 className="size-4 text-[#7c510a] shrink-0 inline-block mr-2" />INDOOR GAMES</p>
              <div className="font-['Playfair_Display:Regular'] font-normal leading-[0] relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full" data-node-id="538:1976">
                <p className="leading-[normal] mb-0">{`FUN & ENTERTAINMENT`}</p>
                <p className="leading-[normal]">FOR EVERYONE TO ENJOY</p>
              </div>
            </div>
            <p className="font-['Lora:Regular'] font-normal leading-[25px] min-w-full relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-[min-content]" data-node-id="538:1977">
              Enjoy indoor games and recreational activities within the resort. The space offers a comfortable option for entertainment beyond the pool and outdoor areas. Spend time playing, relaxing, and enjoying friendly moments together.
            </p>
          </div>
          <div className="border border-[var(--wireframe,#8b8b8b)] border-solid h-[419px] relative rounded-[6px] shrink-0 w-[606px]" data-node-id="538:1978">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle43} />
          </div>
        </div>
        <div className="content-stretch flex gap-[40px] items-center relative shrink-0 w-full" data-node-id="538:1979">
          <div className="border border-[var(--wireframe,#8b8b8b)] border-solid h-[419px] relative rounded-[6px] shrink-0 w-[606px]" data-node-id="538:1980">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle44} />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[590px]" data-node-id="538:1981">
            <div className="content-stretch flex flex-col gap-[5px] items-start leading-[normal] relative shrink-0 w-[581px]" data-node-id="538:1982">
              <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1983">{`KIDS' RECREATION`}</p>
              <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full" data-node-id="538:1984">
                A DEDICATED SPACE FOR CHILDREN TO PLAY
              </p>
            </div>
            <p className="font-['Lora:Regular'] font-normal leading-[25px] min-w-full relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-[min-content]" data-node-id="538:1985">{`Give children their own space to play and enjoy during your resort visit. The kids' recreation area adds more fun to family time at GVK Resorts. It gives little ones a dedicated space for entertainment while families relax and spend time together.`}</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[40px] items-center relative shrink-0 w-full" data-node-id="538:1986">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[590px]" data-node-id="538:1987">
            <div className="content-stretch flex flex-col gap-[5px] items-start leading-[normal] relative shrink-0 w-[581px]" data-node-id="538:1988">
              <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1989">{`EVENT LAWN & STAGE`}</p>
              <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full" data-node-id="538:1990">
                A SPACIOUS SETTING FOR SPECIAL OCCASIONS
              </p>
            </div>
            <p className="font-['Lora:Regular'] font-normal leading-[25px] min-w-full relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-[min-content]" data-node-id="538:1991">
              Enjoy a spacious outdoor lawn with a dedicated stage for your events. The area provides room for guests to gather, celebrate, and spend time together. It is suitable for birthdays, small celebrations, family gatherings, and other private occasions.
            </p>
          </div>
          <div className="border border-[var(--wireframe,#8b8b8b)] border-solid h-[419px] relative rounded-[6px] shrink-0 w-[606px]" data-node-id="538:1992">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle45} />
          </div>
        </div>
        <div className="content-stretch flex gap-[40px] items-center relative shrink-0 w-full" data-node-id="538:1993">
          <div className="border border-[var(--wireframe,#8b8b8b)] border-solid h-[419px] relative rounded-[6px] shrink-0 w-[606px]" data-node-id="538:1994">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle46} />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[590px]" data-node-id="538:1995">
            <div className="content-stretch flex flex-col gap-[5px] items-start leading-[normal] relative shrink-0 w-[581px]" data-node-id="538:1996">
              <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:1997">{`BBQ & KITCHEN ACCESSORIES`}</p>
              <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[48px] text-black w-full" data-node-id="538:1998">{`Cook, Grill & Dine Together`}</p>
            </div>
            <p className="font-['Lora:Regular'] font-normal leading-[25px] min-w-full relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-[min-content]" data-node-id="538:1999">
              Enjoy your meals your way with essential kitchen accessories for preparing food and a dedicated BBQ setup for outdoor cooking. Guests can bring their own ingredients, cook together, and enjoy relaxed meals with family and friends.
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[40px] items-center relative shrink-0 w-full" data-node-id="538:2000">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[590px]" data-node-id="538:2001">
            <div className="content-stretch flex flex-col gap-[5px] items-start leading-[normal] relative shrink-0 w-[581px]" data-node-id="538:2002">
              <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:2003"><Music className="size-4 text-[#7c510a] shrink-0 inline-block mr-2" />MUSIC SETUP</p>
              <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)] w-full" data-node-id="538:2004">
                MUSIC TO KEEP THE MOMENTS GOING
              </p>
            </div>
            <p className="font-['Lora:Regular'] font-normal leading-[25px] min-w-full relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-[min-content]" data-node-id="538:2005">
              Enjoy music during your time at GVK Resorts with the available music setup. Create the right atmosphere for group outings, celebrations, and relaxed moments together. The setup adds more energy to your private resort experience.
            </p>
          </div>
          <div className="border border-[var(--wireframe,#8b8b8b)] border-solid h-[419px] relative rounded-[6px] shrink-0 w-[606px]" data-node-id="538:2006">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle47} />
          </div>
        </div>
      </div>
      <div className="absolute border border-[var(--wireframe,#8b8b8b)] border-solid content-stretch flex flex-col gap-[32px] h-[616px] items-center justify-center left-[100px] px-[64px] py-[32px] top-[4975px] w-[1240px]" data-node-id="538:2007">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame125} />
          <div className="absolute bg-[rgba(0,0,0,0.7)] inset-0" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-normal gap-[12px] items-center justify-center relative shrink-0 text-white w-full" data-node-id="538:2008">
          <div className="content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0" data-node-id="538:2009">
            <p className="font-['Lora:Regular'] relative shrink-0 text-[14px] text-center w-[249px]" data-node-id="538:2010">
              READY TO BOOK?
            </p>
            <p className="font-['Playfair_Display:Regular'] relative shrink-0 text-[48px] whitespace-nowrap" data-node-id="538:2011">
              YOUR RESORT DAY STARTS HERE
            </p>
          </div>
          <p className="font-['Lora:Regular'] leading-[25px] min-w-full relative shrink-0 text-[18px] text-center w-[min-content]" data-node-id="538:2012">
            Choose your date and book the entire resort for your group.
          </p>
        </div>
        <div className="bg-white border border-solid border-white content-stretch flex items-center px-[32px] py-[16px] relative rounded-[4px] shrink-0 group" data-node-id="538:2013">
          <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[#20242b] group-hover:text-[#7c510a] whitespace-nowrap transition-colors" data-node-id="538:2014">
            BOOK NOW →
          </p>
        </div>
        <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="538:2015">{`SPACE TO RELAX · PLAY · CELEBRATE `}</p>
      </div>
      <Footer className="absolute left-0 top-[5671px]" dataNodeId="538:2016" id="contact" />
    </div>
  );
}
