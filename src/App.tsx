import Footer from "./Footer";
import Navbar from "./Navbar";
import { Check, Star } from "lucide-react";
const assetPathPrefix = "/assets";
const imgRectangle23 = `${assetPathPrefix}/3ae7c.png`;
const imgRectangle24 = `${assetPathPrefix}/82587.png`;
const imgRectangle25 = `${assetPathPrefix}/f261f.png`;
const imgRectangle26 = `${assetPathPrefix}/8def1.png`;
const imgRectangle27 = `${assetPathPrefix}/7c167.png`;
const imgRectangle28 = `${assetPathPrefix}/e8d6d.png`;
const imgRectangle29 = `${assetPathPrefix}/ff322.png`;
const imgRectangle30 = `${assetPathPrefix}/3cc88.png`;
const imgRectangle31 = `${assetPathPrefix}/19611.png`;
const imgRectangle32 = `${assetPathPrefix}/a2e9e.png`;
const imgRectangle33 = `${assetPathPrefix}/22a1a.png`;
const imgRectangle34 = `${assetPathPrefix}/ee01a.png`;
const imgRectangle35 = `${assetPathPrefix}/71c3e.png`;
const imgRectangle36 = `${assetPathPrefix}/a74da.png`;
const imgRectangle37 = `${assetPathPrefix}/c88e0.png`;
const imgRectangle38 = `${assetPathPrefix}/6d775.png`;
const imgRectangle39 = `${assetPathPrefix}/82cb6.png`;
const imgRectangle40 = `${assetPathPrefix}/9cca5.png`;
const heroVideoSrc = `${assetPathPrefix}/home-hero-video.mp4`;
const imgFrame = `${assetPathPrefix}/27c35.svg`;
const imgFrame1 = `${assetPathPrefix}/79563.svg`;
const imgFrame2 = `${assetPathPrefix}/92637.svg`;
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
const imgVector527 = `${assetPathPrefix}/c7ae8.svg`;
const imgVector524 = `${assetPathPrefix}/ffe9e.svg`;
const imgVector521 = `${assetPathPrefix}/9c696.svg`;
const imgGroup1123 = `${assetPathPrefix}/8faea.svg`;
const imgVector544 = `${assetPathPrefix}/b58ec.svg`;
const imgVector8 = `${assetPathPrefix}/3e69d.svg`;
const imgVector9 = `${assetPathPrefix}/f490e.svg`;
const imgVector10 = `${assetPathPrefix}/8914b.svg`;
const imgVector14 = `${assetPathPrefix}/9a8e6.svg`;
const imgVector15 = `${assetPathPrefix}/3451f.svg`;
const imgVector20 = `${assetPathPrefix}/cd25b.svg`;
const imgRectangle45 = `${assetPathPrefix}/ec225.svg`;
const imgRectangle46 = `${assetPathPrefix}/fa8d4.svg`;
const imgRectangle47 = `${assetPathPrefix}/b97eb.svg`;
const imgRectangle48 = `${assetPathPrefix}/46169.svg`;
const imgRectangle49 = `${assetPathPrefix}/38460.svg`;
const imgRectangle50 = `${assetPathPrefix}/a0708.svg`;
const imgRectangle51 = `${assetPathPrefix}/8f1e3.svg`;
const imgEllipse16 = `${assetPathPrefix}/9382c.svg`;
const imgEllipse17 = `${assetPathPrefix}/51246.svg`;
const imgVector552 = `${assetPathPrefix}/9bd95.svg`;
const imgVector556 = `${assetPathPrefix}/4b5dc.svg`;
const imgGroup319 = `${assetPathPrefix}/6b846.svg`;
const imgGroup320 = `${assetPathPrefix}/d0eef.svg`;
const imgGroup321 = `${assetPathPrefix}/50d69.svg`;
const imgGroup868 = `${assetPathPrefix}/b1ebf.svg`;
const imgGroup25 = `${assetPathPrefix}/ec05f.svg`;
const imgVector21 = `${assetPathPrefix}/d7f35.svg`;
const imgLine17 = `${assetPathPrefix}/a39dc.svg`;
const imgLine18 = `${assetPathPrefix}/3e60c.svg`;
const imgVector16 = `${assetPathPrefix}/f4b60.svg`;
const imgVector558 = `${assetPathPrefix}/8b331.svg`;
const imgVector17 = `${assetPathPrefix}/fa336.svg`;
const imgRectangle53 = `${assetPathPrefix}/96093.svg`;
const imgRectangle54 = `${assetPathPrefix}/fa58e.svg`;
const imgRectangle55 = `${assetPathPrefix}/e3449.svg`;
const imgRectangle56 = `${assetPathPrefix}/d0909.svg`;
const imgVector22 = `${assetPathPrefix}/25a7e.svg`;
const imgGroup1115 = `${assetPathPrefix}/d8f41.svg`;
const imgVector23 = `${assetPathPrefix}/f69c7.svg`;
const imgVector24 = `${assetPathPrefix}/71042.svg`;
const imgVector25 = `${assetPathPrefix}/8c89f.svg`;
const imgVector26 = `${assetPathPrefix}/4d43d.svg`;
const imgVector27 = `${assetPathPrefix}/185d3.svg`;
const imgVector28 = `${assetPathPrefix}/5dc26.svg`;
const imgVector29 = `${assetPathPrefix}/29101.svg`;
const imgVector30 = `${assetPathPrefix}/6e524.svg`;
const imgVector554 = `${assetPathPrefix}/988d8.svg`;
const imgGroup1124 = `${assetPathPrefix}/6bbe4.svg`;
const imgSvgRepoIconCarrier1 = `${assetPathPrefix}/5f8c6.svg`;
const imgVector31 = `${assetPathPrefix}/f51e1.svg`;
const imgVector528 = `${assetPathPrefix}/08b6a.svg`;
const imgVector525 = `${assetPathPrefix}/9f53c.svg`;
const imgVector522 = `${assetPathPrefix}/3bf09.svg`;
const imgGroup1125 = `${assetPathPrefix}/c70f2.svg`;
const imgVector545 = `${assetPathPrefix}/89ede.svg`;
const imgVector32 = `${assetPathPrefix}/3cff1.svg`;
const imgVector33 = `${assetPathPrefix}/48241.svg`;
const imgVector34 = `${assetPathPrefix}/216b6.svg`;
const imgVector35 = `${assetPathPrefix}/01098.svg`;
const imgVector36 = `${assetPathPrefix}/6ce32.svg`;
const imgVector37 = `${assetPathPrefix}/d167b.svg`;
const imgRectangle57 = `${assetPathPrefix}/56b30.svg`;
const imgRectangle58 = `${assetPathPrefix}/58190.svg`;
const imgRectangle59 = `${assetPathPrefix}/85523.svg`;
const imgRectangle60 = `${assetPathPrefix}/c71f6.svg`;
const imgRectangle61 = `${assetPathPrefix}/a6def.svg`;
const imgRectangle62 = `${assetPathPrefix}/d7d76.svg`;
const imgRectangle63 = `${assetPathPrefix}/c3b0c.svg`;
const imgEllipse18 = `${assetPathPrefix}/dd108.svg`;
const imgEllipse19 = `${assetPathPrefix}/6b779.svg`;
const imgVector555 = `${assetPathPrefix}/9782e.svg`;
const imgVector559 = `${assetPathPrefix}/ff367.svg`;

type BackgroundBorderProps = {
  className?: string;
  property1?: "Default";
};

function BackgroundBorder({ className, property1 = "Default" }: BackgroundBorderProps) {
  return (
    <div className={className || "bg-[#7c510a] border-[rgba(255,255,255,0.2)] border-b border-solid border-t h-[48px] overflow-clip relative w-[1277px]"} data-node-id="546:281">
      <div className="absolute h-[18px] left-0 top-[14px] w-[2531px] home-marquee-track" data-node-id="538:921" data-name="Container">
        <div className="absolute bottom-0 content-stretch flex gap-[24px] items-center left-0 pl-[12px] pr-[1370.02px] top-0 w-[1277px]" data-node-id="538:922" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:923" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['EB_Garamond:SemiBold'] font-semibold justify-center leading-[0] relative shrink-0 text-[#f5ebd7] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:924">
              <p className="leading-[18px]">PRIVATE SANCTUARY ESTATE</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:925" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['FreeSans:Semi_Bold'] justify-center leading-[0] not-italic relative shrink-0 text-[#ffc881] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:926">
              <p className="leading-[18px]">✦</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:927" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['EB_Garamond:SemiBold'] font-semibold justify-center leading-[0] relative shrink-0 text-[#f5ebd7] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:928">
              <p className="leading-[18px]">WHOLE-PROPERTY EXCLUSIVITY</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:929" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['FreeSans:Semi_Bold'] justify-center leading-[0] not-italic relative shrink-0 text-[#ffc881] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:930">
              <p className="leading-[18px]">✦</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:931" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['EB_Garamond:SemiBold'] font-semibold justify-center leading-[0] relative shrink-0 text-[#f5ebd7] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:932">
              <p className="leading-[18px]">6 HERITAGE BEDROOM SUITES</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:933" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['FreeSans:Semi_Bold'] justify-center leading-[0] not-italic relative shrink-0 text-[#ffc881] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:934">
              <p className="leading-[18px]">✦</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:935" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['EB_Garamond:SemiBold'] font-semibold justify-center leading-[0] relative shrink-0 text-[#f5ebd7] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:936">
              <p className="leading-[18px]">{`60FT PRIVATE POOL & WATER SLIDE`}</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 content-stretch flex gap-[24px] items-center left-[1277px] pl-[12px] pr-[1370.02px] top-0 w-[1277px]" data-node-id="538:937" data-name="Container">
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:938" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['EB_Garamond:SemiBold'] font-semibold justify-center leading-[0] relative shrink-0 text-[#f5ebd7] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:939">
              <p className="leading-[18px]">PRIVATE SANCTUARY ESTATE</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:940" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['FreeSans:Semi_Bold'] justify-center leading-[0] not-italic relative shrink-0 text-[#ffc881] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:941">
              <p className="leading-[18px]">✦</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:942" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['EB_Garamond:SemiBold'] font-semibold justify-center leading-[0] relative shrink-0 text-[#f5ebd7] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:943">
              <p className="leading-[18px]">WHOLE-PROPERTY EXCLUSIVITY</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:944" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['FreeSans:Semi_Bold'] justify-center leading-[0] not-italic relative shrink-0 text-[#ffc881] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:945">
              <p className="leading-[18px]">✦</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:946" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['EB_Garamond:SemiBold'] font-semibold justify-center leading-[0] relative shrink-0 text-[#f5ebd7] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:947">
              <p className="leading-[18px]">6 HERITAGE BEDROOM SUITES</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:948" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['FreeSans:Semi_Bold'] justify-center leading-[0] not-italic relative shrink-0 text-[#ffc881] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:949">
              <p className="leading-[18px]">✦</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="538:950" data-name="Container">
            <div className="[word-break:break-word] flex flex-col font-['EB_Garamond:SemiBold'] font-semibold justify-center leading-[0] relative shrink-0 text-[#f5ebd7] text-[12px] tracking-[3px] uppercase whitespace-nowrap" data-node-id="538:951">
              <p className="leading-[18px]">{`60FT PRIVATE POOL & WATER SLIDE`}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="home-page bg-[#f7f5ef] relative size-full" data-node-id="538:241" data-name="Home Page">
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[48px] items-center left-[138px] top-[997px] w-[1202px]" data-node-id="538:242">
        <div className="content-stretch flex flex-col gap-[16px] items-center leading-[normal] relative shrink-0 w-[864px]" data-node-id="538:243">
          <p className="font-['Lora:Medium'] font-medium relative shrink-0 text-[#7c510a] text-[14px] text-center w-full whitespace-nowrap" data-node-id="538:244">
            THE GVK EXPERIENCE
          </p>
          <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[#20242b] text-[48px] whitespace-nowrap" data-node-id="538:245">
            WHAT MAKES GVK DIFFERENT
          </p>
        </div>
        <div className="content-center flex flex-wrap gap-[48px] items-center relative shrink-0 text-center w-full" data-node-id="538:246">
          <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[30px] items-center px-[24px] py-[32px] relative rounded-[4px] shrink-0" data-node-id="538:247">
            <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#7c510a] text-[14px] w-full" data-node-id="538:248">
              01
            </p>
            <p className="font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] w-full" data-node-id="538:249">
              PRIVATE RESORT
            </p>
            <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] w-full whitespace-pre-wrap" data-node-id="538:250">
              <p className="leading-[20px] mb-0">Enjoy the entire property with</p>
              <p className="leading-[20px]">{` your family, friends, or group.`}</p>
            </div>
          </div>
          <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[30px] items-center px-[24px] py-[32px] relative rounded-[4px] shrink-0 w-[259px]" data-node-id="538:251">
            <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#7c510a] text-[14px] w-full" data-node-id="538:252">
              02
            </p>
            <p className="font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] w-full" data-node-id="538:253">{` PRIVATE POOL`}</p>
            <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#4f5661] text-[14px] w-full" data-node-id="538:254">
              Relax, swim, and enjoy private pool time during your stay.
            </p>
          </div>
          <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[30px] items-center px-[24px] py-[32px] relative rounded-[4px] shrink-0 w-[259px]" data-node-id="538:255">
            <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#7c510a] text-[14px] w-full" data-node-id="538:256">
              03
            </p>
            <p className="font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] w-full" data-node-id="538:257">{` MADE FOR GROUPS`}</p>
            <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#4f5661] text-[14px] w-full" data-node-id="538:258">
              Bring your people together for memorable days, celebrations.
            </p>
          </div>
          <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[30px] items-center px-[24px] py-[32px] relative rounded-[4px] shrink-0 w-[259px]" data-node-id="538:259">
            <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#7c510a] text-[14px] w-full" data-node-id="538:260">
              04
            </p>
            <p className="font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] w-full" data-node-id="538:261">{`STAY & CELEBRATE`}</p>
            <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#4f5661] text-[14px] w-full" data-node-id="538:262">
              Stay overnight, relax together, and enjoy your private getaway.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[48px] items-center left-[112px] top-[1432px]" data-node-id="538:263">
        <div className="h-[492px] relative rounded-[2px] shrink-0 w-[610px]" data-node-id="538:264">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[2px] size-full" src={imgRectangle23} />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[557px]" data-node-id="538:265">
          <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 whitespace-nowrap" data-node-id="538:266">
            <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#7c510a] text-[14px] text-center" data-node-id="538:267">
              WELCOME TO GVK RESORTS
            </p>
            <div className="font-['Playfair_Display:Regular'] font-normal leading-[0] relative shrink-0 text-[#20242b] text-[48px]" data-node-id="538:268">
              <p className="leading-[normal] mb-0 whitespace-pre">{`A PLACE TO COME `}</p>
              <p className="leading-[normal] whitespace-pre">TOGETHER</p>
            </div>
          </div>
          <div className="font-['Lora:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#4f5661] text-[14px] w-[min-content] whitespace-pre-wrap" data-node-id="538:269">
            <p className="leading-[25px] mb-0">From relaxed afternoons by the pool to lively celebrations with your favourite people, GVK Resorts gives you the space to enjoy every moment together.</p>
            <p className="leading-[25px] mb-0">​</p>
            <p className="leading-[25px]">Set in Warangal, Telangana, the resort brings together comfortable stays, open spaces, recreation, and gathering areas for families, friends, couples, and small celebrations.</p>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-center left-[130px] top-[2004px] w-[1179px]" data-node-id="538:270">
        <div className="content-stretch flex flex-col gap-[48px] items-center justify-center relative shrink-0 w-full" data-node-id="538:271">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center relative shrink-0 text-center w-full" data-node-id="538:272">
            <div className="content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0 w-full" data-node-id="538:273">
              <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[#7c510a] text-[14px] w-full" data-node-id="538:274">
                EXPERIENCES AT GVK
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[#20242b] text-[48px] w-full" data-node-id="538:275">
                MOMENTS MADE TOGETHER
              </p>
            </div>
            <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[18px] w-full whitespace-pre-wrap" data-node-id="538:276">
              <p className="leading-[25px] mb-0">{`From relaxed family days and time with friends to intimate moments and special celebrations, GVK Resorts offers the setting to make `}</p>
              <p className="leading-[25px]">every occasion feel memorable.</p>
            </div>
          </div>
          <div className="content-center flex flex-wrap gap-[48px] items-center justify-center relative shrink-0 w-full" data-node-id="538:277">
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-center justify-center p-[16px] relative rounded-[8px] shrink-0 w-[353px]" data-node-id="538:278">
              <div className="h-[173px] relative rounded-[6px] shrink-0 w-[319px] overflow-hidden" data-node-id="538:279">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle24} />
              </div>
              <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] text-center w-full whitespace-nowrap" data-node-id="538:280">
                01. DAY OUTING
              </p>
              <div className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] text-center whitespace-nowrap" data-node-id="538:281">
                <p className="leading-[normal] mb-0 whitespace-pre">Make the most of your time together with a relaxed</p>
                <p className="leading-[normal] mb-0 whitespace-pre">{`day at the resort, with spaces for swimming, `}</p>
                <p className="leading-[normal] whitespace-pre">recreation, dining, and quality family time.</p>
              </div>
              <a href="/experiences#day-outing" className="font-['Lora:Medium'] font-medium whitespace-nowrap leading-[25px] relative shrink-0 text-[#20242b] hover:text-[#7c510a] text-[14px] text-center uppercase no-underline cursor-pointer transition-colors w-full inline-block" data-node-id="538:282">
                Explore Day Outing →
              </a>
            </div>
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-center justify-center p-[16px] relative rounded-[8px] shrink-0" data-node-id="538:283">
              <div className="h-[173px] relative rounded-[6px] shrink-0 w-[319px] overflow-hidden" data-node-id="538:284">
                <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[6px] size-full" src={imgRectangle25} />
              </div>
              <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] text-center w-full whitespace-nowrap" data-node-id="538:285">{`02. FRIENDS & GROUPS`}</p>
              <div className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] text-center whitespace-nowrap" data-node-id="538:286">
                <p className="leading-[normal] mb-0 whitespace-pre">{`Bring your friends together for a fun-filled `}</p>
                <p className="leading-[normal] mb-0 whitespace-pre">outing with pool time, games, open spaces,</p>
                <p className="leading-[normal] whitespace-pre">{` and plenty of room to enjoy the day as a group.`}</p>
              </div>
              <a href="/experiences#friends-and-groups" className="font-['Lora:Medium'] font-medium whitespace-nowrap leading-[25px] relative shrink-0 text-[#20242b] hover:text-[#7c510a] text-[14px] text-center uppercase no-underline cursor-pointer transition-colors w-full inline-block" data-node-id="538:287">
                Explore GROUP EXPERIENCES →
              </a>
            </div>
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-center justify-center p-[16px] relative rounded-[8px] shrink-0" data-node-id="538:288">
              <div className="h-[173px] relative rounded-[6px] shrink-0 w-[319px] overflow-hidden" data-node-id="538:289">
                <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[6px] size-full" src={imgRectangle26} />
              </div>
              <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] text-center w-full whitespace-nowrap" data-node-id="538:290">
                03. COUPLE MOMENTS
              </p>
              <div className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] text-center whitespace-nowrap" data-node-id="538:291">
                <p className="leading-[normal] mb-0 whitespace-pre">Enjoy meaningful time together in a comfortable</p>
                <p className="leading-[normal] mb-0 whitespace-pre">{` resort setting, with space to relax, spend time`}</p>
                <p className="leading-[normal] whitespace-pre">{` by the pool, and enjoy a peaceful day together.`}</p>
              </div>
              <a href="/experiences#couple-moments" className="font-['Lora:Medium'] font-medium whitespace-nowrap leading-[25px] relative shrink-0 text-[#20242b] hover:text-[#7c510a] text-[14px] text-center uppercase no-underline cursor-pointer transition-colors w-full inline-block" data-node-id="538:292">{`Explore  COUPLE EXPERIENCES →`}</a>
            </div>
          </div>
          <div className="content-center flex flex-wrap gap-[48px] items-center justify-center relative shrink-0 w-full" data-node-id="538:293">
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-center justify-center p-[16px] relative rounded-[8px] shrink-0" data-node-id="538:294">
              <div className="h-[173px] relative rounded-[6px] shrink-0 w-[319px]" data-node-id="538:295">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle27} />
              </div>
              <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] text-center w-full whitespace-nowrap" data-node-id="538:296">{`04. BIRTHDAYS & CELEBRATIONS`}</p>
              <div className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] text-center whitespace-nowrap" data-node-id="538:297">
                <p className="leading-[normal] mb-0 whitespace-pre">Celebrate special occasions with your favourite</p>
                <p className="leading-[normal] mb-0 whitespace-pre">{` people, spacious gathering areas, and a `}</p>
                <p className="leading-[normal] whitespace-pre">setting made for memorable moments.</p>
              </div>
              <a href="/experiences#celebrations" className="font-['Lora:Medium'] font-medium whitespace-nowrap leading-[25px] relative shrink-0 text-[#20242b] hover:text-[#7c510a] text-[14px] text-center uppercase no-underline cursor-pointer transition-colors w-full inline-block" data-node-id="538:298">
                Explore CELEBRATIONS →
              </a>
            </div>
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-center justify-center p-[16px] relative rounded-[8px] shrink-0 w-[353px]" data-node-id="538:299">
              <div className="h-[173px] relative rounded-[6px] shrink-0 w-[319px]" data-node-id="538:300">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle28} />
              </div>
              <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] text-center w-full whitespace-nowrap" data-node-id="538:301">
                05. CORPORATE OUTINGS
              </p>
              <div className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] text-center whitespace-nowrap" data-node-id="538:302">
                <p className="leading-[normal] mb-0 whitespace-pre">Give your team a refreshing break from the</p>
                <p className="leading-[normal] mb-0 whitespace-pre">{` routine with space for group activities, recreation, `}</p>
                <p className="leading-[normal] whitespace-pre">conversations, and relaxed time together.</p>
              </div>
              <a href="/experiences#corporate-outings" className="font-['Lora:Medium'] font-medium whitespace-nowrap leading-[25px] relative shrink-0 text-[#20242b] hover:text-[#7c510a] text-[14px] text-center uppercase no-underline cursor-pointer transition-colors w-full inline-block" data-node-id="538:303">
                Explore CORPORATE OUTINGS →
              </a>
            </div>
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-center justify-center p-[16px] relative rounded-[8px] shrink-0 w-[353px]" data-node-id="538:304">
              <div className="h-[173px] relative rounded-[6px] shrink-0 w-[319px]" data-node-id="538:305">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle29} />
              </div>
              <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] text-center w-full whitespace-nowrap" data-node-id="538:306">
                06. FAMILY GATHERINGS
              </p>
              <div className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] text-center whitespace-nowrap" data-node-id="538:307">
                <p className="leading-[normal] mb-0 whitespace-pre">Gather your loved ones for a relaxed day of</p>
                <p className="leading-[normal] mb-0 whitespace-pre">{` quality time, shared experiences, and memorable`}</p>
                <p className="leading-[normal] whitespace-pre">{` moments together.`}</p>
              </div>
              <a href="/experiences#family-gatherings" className="font-['Lora:Medium'] font-medium whitespace-nowrap leading-[25px] relative shrink-0 text-[#20242b] hover:text-[#7c510a] text-[14px] text-center uppercase no-underline cursor-pointer transition-colors w-full inline-block" data-node-id="538:308">{`Explore FAMILY GATHERINGS →`}</a>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[52px] items-center left-[100px] top-[3051px] w-[1241px]" data-node-id="538:309">
        <div className="content-stretch flex flex-col gap-[48px] items-center relative shrink-0 w-full" data-node-id="538:310">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center relative shrink-0 text-center w-full" data-node-id="538:311">
            <div className="content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0 w-full" data-node-id="538:312">
              <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[#7c510a] text-[14px] w-full" data-node-id="538:313">
                RESORT FACILITIES
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[#20242b] text-[48px] w-full" data-node-id="538:314">
                SPACE FOR EVERY KIND OF DAY
              </p>
            </div>
            <p className="font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[#4f5661] text-[18px] w-full" data-node-id="538:315">
              From refreshing pool time and comfortable stays to recreation and celebration spaces, GVK Resorts brings together everything you need to enjoy your time together.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[48px] items-center justify-center relative shrink-0" data-node-id="538:316">
            <div className="content-center flex flex-wrap gap-[48px] items-center justify-center relative shrink-0" data-node-id="538:317">
              <div className="content-stretch flex flex-col gap-[9.033px] h-[318.866px] items-start justify-end px-[17.163px] py-[13.55px] relative shrink-0 w-[361.322px]" data-node-id="538:318">
                <div className="absolute contents left-0 top-0" data-node-id="538:319">
                  <div className="absolute border-[#d9dde3] border-[0.903px] border-solid h-[318.866px] left-0 rounded-[3.613px] top-0 w-[361.322px]" data-node-id="538:320">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[3.613px] size-full" src={imgRectangle30} />
                  </div>
                  <div className="absolute h-[136px] left-[0.48px] top-[183px] w-[361px]" data-node-id="538:321" style={{ backgroundImage: "linear-gradient(178.8805697514453deg, rgba(0, 0, 0, 0) 2.4655%, rgba(0, 0, 0, 0.5) 46.182%)" }} />
                </div>
                <div className="[word-break:break-word] absolute h-[59.517px] left-[17.16px] text-white top-[245.8px] w-[305.317px]" data-node-id="538:322">
                  <p className="absolute font-['Lora:Medium'] font-medium leading-[22.583px] left-0 text-[16.259px] top-0 whitespace-nowrap" data-node-id="538:323">
                    SWIMMING POOL
                  </p>
                  <div className="absolute font-['Lora:Regular'] font-normal leading-[0] left-0 right-0 text-[12.646px] top-[27.52px] whitespace-pre-wrap" data-node-id="538:324">
                    <p className="leading-[normal] mb-0">{`Enjoy private pool time with your family, friends, or `}</p>
                    <p className="leading-[normal]">group throughout your stay.</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[9.033px] h-[318.866px] items-start justify-end px-[17.163px] py-[13.55px] relative shrink-0 w-[361.322px]" data-node-id="538:325">
                <div className="absolute contents left-0 top-0" data-node-id="538:326">
                  <div className="absolute border-[#d9dde3] border-[0.903px] border-solid h-[318.866px] left-0 rounded-[3.613px] top-0 w-[361.322px]" data-node-id="538:327">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[3.613px] size-full" src={imgRectangle31} />
                  </div>
                  <div className="absolute h-[136px] left-[0.16px] top-[183px] w-[361px]" data-node-id="538:328" style={{ backgroundImage: "linear-gradient(178.8805697514453deg, rgba(0, 0, 0, 0) 2.4655%, rgba(0, 0, 0, 0.5) 46.182%)" }} />
                </div>
                <div className="[word-break:break-word] absolute h-[59.517px] left-[17.16px] text-white top-[245.8px] w-[305.317px]" data-node-id="538:329">
                  <p className="absolute font-['Lora:Medium'] font-medium leading-[22.583px] left-0 right-0 text-[16.259px] top-0" data-node-id="538:330">
                    WATER SLIDE
                  </p>
                  <p className="absolute font-['Lora:Regular'] font-normal leading-[normal] left-0 right-0 text-[12.646px] top-[27.52px]" data-node-id="538:331">
                    Add more excitement to your pool experience with fun water recreation for everyone.
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[9.033px] h-[318.866px] items-start justify-end px-[17.163px] py-[13.55px] relative shrink-0 w-[361.322px]" data-node-id="538:332">
                <div className="absolute contents left-[-0.16px] top-0" data-node-id="538:333">
                  <div className="absolute border-[#d9dde3] border-[0.903px] border-solid h-[318.866px] left-0 rounded-[3.613px] top-0 w-[361.322px]" data-node-id="538:334">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[3.613px] size-full" src={imgRectangle32} />
                  </div>
                  <div className="absolute h-[136px] left-[-0.16px] top-[183px] w-[361px]" data-node-id="538:335" style={{ backgroundImage: "linear-gradient(178.8805697514453deg, rgba(0, 0, 0, 0) 2.4655%, rgba(0, 0, 0, 0.5) 46.182%)" }} />
                </div>
                <div className="[word-break:break-word] absolute h-[59.517px] left-[17.16px] text-white top-[245.8px] w-[305.317px]" data-node-id="538:336">
                  <p className="absolute font-['Lora:Medium'] font-medium leading-[22.583px] left-0 right-0 text-[16.259px] top-0" data-node-id="538:337">
                    COMFORTABLE STAY
                  </p>
                  <p className="absolute font-['Lora:Regular'] font-normal leading-[normal] left-0 right-0 text-[12.646px] top-[27.52px]" data-node-id="538:338">
                    Relax overnight in comfortable accommodation designed for spending quality time together.
                  </p>
                </div>
              </div>
            </div>
            <div className="content-center flex flex-wrap gap-[48px] items-center justify-center relative shrink-0" data-node-id="538:339">
              <div className="content-stretch flex flex-col gap-[9.033px] h-[318.866px] items-start justify-end px-[17.163px] py-[13.55px] relative shrink-0 w-[361.322px]" data-node-id="538:340">
                <div className="absolute contents left-0 top-0" data-node-id="538:341">
                  <div className="absolute border-[#d9dde3] border-[0.903px] border-solid h-[318.866px] left-0 rounded-[3.613px] top-0 w-[361.322px]" data-node-id="538:342">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[3.613px] size-full" src={imgRectangle33} />
                  </div>
                  <div className="absolute h-[136px] left-[0.48px] top-[183.13px] w-[361px]" data-node-id="538:343" style={{ backgroundImage: "linear-gradient(178.8805697514453deg, rgba(0, 0, 0, 0) 2.4655%, rgba(0, 0, 0, 0.5) 46.182%)" }} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[4.517px] items-start relative shrink-0 text-white w-[305.317px]" data-node-id="538:344">
                  <p className="font-['Lora:Medium'] font-medium leading-[22.583px] relative shrink-0 text-[16.259px] whitespace-nowrap" data-node-id="538:345">
                    INDOOR GAMES
                  </p>
                  <p className="font-['Lora:Regular'] font-normal leading-[normal] min-w-full relative shrink-0 text-[12.646px] w-[min-content]" data-node-id="538:346">
                    Keep everyone entertained with indoor activities and games during your time at the resort.
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[9.033px] h-[318.866px] items-start justify-end px-[17.163px] py-[13.55px] relative shrink-0 w-[361.322px]" data-node-id="538:347">
                <div className="absolute contents left-0 top-0" data-node-id="538:348">
                  <div className="absolute border-[#d9dde3] border-[0.903px] border-solid h-[318.866px] left-0 rounded-[3.613px] top-0 w-[361.322px]" data-node-id="538:349">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[3.613px] size-full" src={imgRectangle34} />
                  </div>
                  <div className="absolute h-[136px] left-[0.16px] top-[183.13px] w-[361px]" data-node-id="538:350" style={{ backgroundImage: "linear-gradient(178.8805697514453deg, rgba(0, 0, 0, 0) 2.4655%, rgba(0, 0, 0, 0.5) 46.182%)" }} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[4.517px] items-start relative shrink-0 text-white w-[305.317px]" data-node-id="538:351">
                  <p className="font-['Lora:Medium'] font-medium leading-[22.583px] relative shrink-0 text-[16.259px] w-full" data-node-id="538:352">{`EVENT LAWN & STAGE`}</p>
                  <p className="font-['Lora:Regular'] font-normal leading-[normal] relative shrink-0 text-[12.646px] w-full" data-node-id="538:353">
                    A spacious setting for birthdays, celebrations, gatherings, and other special occasions.
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[9.033px] h-[318.866px] items-start justify-end px-[17.163px] py-[13.55px] relative shrink-0 w-[361.322px]" data-node-id="538:354">
                <div className="absolute contents left-[-0.16px] top-0" data-node-id="538:355">
                  <div className="absolute border-[#d9dde3] border-[0.903px] border-solid h-[318.866px] left-0 rounded-[3.613px] top-0 w-[361.322px]" data-node-id="538:356">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[3.613px] size-full" src={imgRectangle35} />
                  </div>
                  <div className="absolute h-[136px] left-[-0.16px] top-[183.13px] w-[361px]" data-node-id="538:357" style={{ backgroundImage: "linear-gradient(178.8805697514453deg, rgba(0, 0, 0, 0) 2.4655%, rgba(0, 0, 0, 0.5) 46.182%)" }} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[4.517px] items-start relative shrink-0 text-white w-[305.317px]" data-node-id="538:358">
                  <p className="font-['Lora:Medium'] font-medium leading-[22.583px] relative shrink-0 text-[16.259px] w-full" data-node-id="538:359">{`DINING & HALL`}</p>
                  <p className="font-['Lora:Regular'] font-normal leading-[normal] relative shrink-0 text-[12.646px] w-full" data-node-id="538:360">
                    Enjoy shared meals and comfortable indoor spaces for gatherings and time together.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <a href="/facilities" className="[word-break:break-word] font-['Lora:SemiBold'] font-semibold leading-[25px] relative shrink-0 text-[#20242b] hover:text-[#7c510a] transition-colors cursor-pointer no-underline text-[14px] text-center uppercase w-full" data-node-id="538:361">
          view all facilities →
        </a>
      </div>
      <div className="absolute content-stretch flex gap-[48px] items-center left-[105px] px-[8px] top-[4094.73px]" data-node-id="538:362">
        <div className="content-stretch flex flex-col gap-[48px] items-start px-[8px] py-[4px] relative shrink-0 w-[557px]" data-node-id="538:363">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="538:364">
            <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 whitespace-nowrap" data-node-id="538:365">
              <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#7c510a] text-[14px] text-center" data-node-id="538:366">
                WHY CHOOSE GVK
              </p>
              <div className="font-['Playfair_Display:Regular'] font-normal leading-[0] relative shrink-0 text-[#20242b] text-[48px]" data-node-id="538:367">
                <p className="leading-[normal] mb-0">WHERE EVERY MOMENT</p>
                <p className="leading-[normal]">FEELS SPECIAL</p>
              </div>
            </div>
            <p className="font-['Lora:Regular'] font-normal leading-[25px] min-w-full relative shrink-0 text-[#4f5661] text-[18px] w-[min-content]" data-node-id="538:368">
              GVK Resorts brings together private spaces, recreation, comfortable stays, and room to celebrate, giving every group the freedom to enjoy the day their way.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="538:369">
            <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="538:370">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="538:371">
                <div className="bg-white col-1 ml-0 mt-0 relative rounded-[3px] row-1 size-[60px]" data-node-id="538:372" />
                <p className="[word-break:break-word] col-1 font-['Playfair_Display:Regular'] font-normal leading-[40px] ml-[6px] mt-[1.5px] relative row-1 text-[#7c510a] text-[48px] whitespace-nowrap" data-node-id="538:373">
                  01
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-node-id="538:374">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] text-[18px] w-[min-content]" data-node-id="538:375">
                  PRIVATE RESORT EXPERIENCE
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[normal] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap" data-node-id="538:376">
                  Enjoy the entire property privately with your family or group.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="538:377">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="538:378">
                <div className="bg-white col-1 ml-0 mt-0 relative rounded-[3px] row-1 size-[60px]" data-node-id="538:379" />
                <p className="[word-break:break-word] col-1 font-['Playfair_Display:Regular'] font-normal leading-[40px] ml-[4px] mt-[2.5px] relative row-1 text-[#7c510a] text-[48px] whitespace-nowrap" data-node-id="538:380">
                  02
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-node-id="538:381">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] w-full" data-node-id="538:382">
                  EVERYTHING IN ONE PLACE
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[normal] relative shrink-0 text-[#4f5661] text-[14px] w-full" data-node-id="538:383">
                  Stay, relax, play, and celebrate without leaving the resort.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[20px] items-center relative shrink-0" data-node-id="538:384">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="538:385">
                <div className="bg-white col-1 ml-0 mt-[1.5px] relative rounded-[3px] row-1 size-[60px]" data-node-id="538:386" />
                <p className="[word-break:break-word] col-1 font-['Playfair_Display:Regular'] font-normal leading-[40px] ml-[3px] mt-0 relative row-1 text-[#7c510a] text-[48px] whitespace-nowrap" data-node-id="538:387">
                  03
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-node-id="538:388">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] text-[18px] w-[min-content]" data-node-id="538:389">
                  MADE FOR GROUPS
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[normal] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap" data-node-id="538:390">
                  Perfect for families, friends, couples, birthdays, and group celebrations.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="538:391">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="538:392">
                <div className="bg-white col-1 ml-0 mt-[1.25px] relative rounded-[3px] row-1 size-[60px]" data-node-id="538:393" />
                <p className="[word-break:break-word] col-1 font-['Playfair_Display:Regular'] font-normal leading-[40px] ml-[3px] mt-0 relative row-1 text-[#7c510a] text-[48px] whitespace-nowrap" data-node-id="538:394">
                  04
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-node-id="538:395">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[#20242b] text-[18px] w-full" data-node-id="538:396">
                  FREEDOM TO ENJOY
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[normal] relative shrink-0 text-[#4f5661] text-[14px] w-full" data-node-id="538:397">
                  Enjoy your day your way, from relaxation to celebrations.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[564px] relative rounded-[5px] shrink-0 w-[610px]" data-node-id="538:398">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[5px] size-full" src={imgRectangle36} />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[48px] items-center left-[99px] top-[4763.48px] w-[1242px]" data-node-id="538:399">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-center py-[4px] relative shrink-0 text-center w-full" data-node-id="538:400">
          <div className="content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0 w-full" data-node-id="538:401">
            <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[#7c510a] text-[14px] w-full" data-node-id="538:402">{`PRICING & EVENTS`}</p>
            <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[#20242b] text-[48px] w-full" data-node-id="538:403">
              FIND THE RIGHT EXPERIENCE FOR YOUR PLANS
            </p>
          </div>
          <p className="font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[#4f5661] text-[18px] w-full" data-node-id="538:404">
            Choose the experience that fits your occasion, group, and plans.
          </p>
        </div>
        <div className="content-center flex flex-wrap gap-[48px] items-center relative shrink-0" data-node-id="538:405">
          <div className="[word-break:break-word] bg-white border-[#d9dde3] border-[1.045px] border-solid content-stretch flex flex-col gap-[16px] h-[334px] items-center justify-end py-[16.712px] relative rounded-[4.178px] shrink-0 text-[14px] w-[365px] whitespace-nowrap" data-node-id="538:406">
            <ul className="block font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] list-none p-0" data-node-id="538:407">
              <li className="mb-0 ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Day-use access</span></li>
              <li className="mb-0 ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Pool & water recreation</span></li>
              <li className="mb-0 ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Indoor/outdoor activities</span></li>
              <li className="ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Day gathering spaces</span></li>
            </ul>
            <a href="/pricing#day-outing" className="font-['Lora:SemiBold'] font-semibold leading-[26.113px] relative shrink-0 text-[#20242b] hover:text-[#7c510a] transition-colors cursor-pointer no-underline text-center uppercase" data-node-id="538:408">
              VIEW DETAILS →
            </a>
          </div>
          <div className="bg-white border-[#d9dde3] border-[1.045px] border-solid content-stretch flex flex-col gap-[16px] h-[335px] items-center justify-end py-[16.712px] relative rounded-[4.178px] shrink-0 w-[366px]" data-node-id="538:409">
            <ul className="[word-break:break-word] block font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap list-none p-0" data-node-id="538:410">
              <li className="mb-0 ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Private celebration lawn</span></li>
              <li className="mb-0 ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Stage & gathering area</span></li>
              <li className="mb-0 ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Pool and recreational activities</span></li>
              <li className="ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Space for decoration & setup</span></li>
            </ul>
            <a href="/pricing#celebrations" className="[word-break:break-word] font-['Lora:SemiBold'] font-semibold leading-[26.113px] relative shrink-0 text-[#20242b] hover:text-[#7c510a] transition-colors cursor-pointer no-underline text-[14px] text-center uppercase whitespace-nowrap" data-node-id="538:411">
              VIEW DETAILS →
            </a>
            <div className="absolute bg-[#7c510a] h-[172px] left-[-413.05px] top-[-1.03px] w-[363px]" data-node-id="538:412" />
            <div className="absolute bg-[#7c510a] h-[171px] left-[-1.04px] top-[-0.03px] w-[366px]" data-node-id="538:413" />
            <div className="[word-break:break-word] absolute h-[154.335px] left-[-5.76px] text-center text-white top-[3.97px] w-[363.487px]" data-node-id="538:414">
              <p className="absolute font-['Lora:Medium'] font-medium leading-[26.113px] left-[25.07px] right-[25.07px] text-[13px] top-0" data-node-id="538:415">
                02
              </p>
              <p className="-translate-x-1/2 absolute font-['Lora:Medium'] font-medium leading-[26.113px] left-[181.74px] text-[18px] top-[37.44px] whitespace-nowrap" data-node-id="538:416">{`BIRTHDAYS & CELEBRATIONS`}</p>
              <p className="absolute font-['Lora:Regular'] font-normal leading-[20.89px] left-[25.07px] right-[25.07px] text-[14px] top-[74.89px]" data-node-id="538:417">
                Celebrate your special moments in a private setting.
              </p>
              <p className="absolute font-['Lora:Medium'] font-medium leading-[26.113px] left-[25.07px] right-[25.07px] text-[30px] top-[127.33px]" data-node-id="538:418">
                ₹ 50,000/ EVENT
              </p>
            </div>
          </div>
          <div className="bg-white border-[#d9dde3] border-[1.045px] border-solid content-stretch flex flex-col gap-[16px] h-[336px] items-center justify-end py-[16.712px] relative rounded-[4.178px] shrink-0 w-[365px]" data-node-id="538:419">
            <ul className="[word-break:break-word] block font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap list-none p-0" data-node-id="538:420">
              <li className="mb-0 ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Overnight accommodation</span></li>
              <li className="mb-0 ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Private resort experience</span></li>
              <li className="mb-0 ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Swimming pool & recreation</span></li>
              <li className="ms-[4px] flex items-center gap-[6px]"><Check className="size-3.5 text-[#7c510a] shrink-0" /><span className="leading-[22px]">Indoor & outdoor leisure spaces</span></li>
            </ul>
            <a href="/pricing#overnight" className="[word-break:break-word] font-['Lora:SemiBold'] font-semibold leading-[26.113px] relative shrink-0 text-[#20242b] hover:text-[#7c510a] transition-colors cursor-pointer no-underline text-[14px] text-center uppercase whitespace-nowrap" data-node-id="538:421">
              VIEW DETAILS →
            </a>
            <div className="absolute bg-[#7c510a] h-[172px] left-[-0.04px] top-[0.47px] w-[363px]" data-node-id="538:422" />
            <div className="[word-break:break-word] absolute h-[154.335px] left-[0.96px] text-center text-white top-[4.47px] w-[363.487px]" data-node-id="538:423">
              <p className="absolute font-['Lora:Medium'] font-medium leading-[26.113px] left-[25.07px] right-[25.07px] text-[13px] top-0" data-node-id="538:424">
                03
              </p>
              <p className="absolute font-['Lora:Medium'] font-medium leading-[26.113px] left-[25.07px] right-[25.07px] text-[18px] top-[37.44px]" data-node-id="538:425">{` OVERNIGHT STAY`}</p>
              <p className="absolute font-['Lora:Regular'] font-normal leading-[20.89px] left-[25.07px] right-[25.07px] text-[14px] top-[74.89px]" data-node-id="538:426">
                Bring your team together for a refreshing group experience.
              </p>
              <p className="absolute font-['Lora:Medium'] font-medium leading-[26.113px] left-[25.07px] right-[25.07px] text-[30px] top-[127.33px]" data-node-id="538:427">
                ₹ 22,000 / 24 Hrs
              </p>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] absolute h-[154.335px] left-[25px] text-center text-white top-[185.52px] w-[363.487px]" data-node-id="538:428">
          <p className="absolute font-['Lora:Medium'] font-medium leading-[26.113px] left-[25.07px] right-[25.07px] text-[13px] top-0" data-node-id="538:429">
            01
          </p>
          <p className="-translate-x-1/2 absolute font-['Lora:Medium'] font-medium leading-[26.113px] left-[181.74px] text-[18px] top-[37.45px] w-[313.351px]" data-node-id="538:430">{` DAY OUTING`}</p>
          <div className="absolute font-['Lora:Regular'] font-normal leading-[0] left-[25.07px] right-[25.07px] text-[14px] top-[74.89px] whitespace-pre-wrap" data-node-id="538:431">
            <p className="leading-[20.89px] mb-0">{`Enjoy a refreshing day together with `}</p>
            <p className="leading-[20.89px]">pool, recreation, and open spaces.</p>
          </div>
          <p className="absolute font-['Lora:Medium'] font-medium leading-[26.113px] left-[25.07px] right-[25.07px] text-[30px] top-[127.34px]" data-node-id="538:432">
            ₹ 15,000 / DAY
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[48px] items-center justify-center left-[177px] top-[5804.48px]" data-node-id="538:439">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center py-[4px] relative shrink-0 text-center w-full" data-node-id="538:440">
          <div className="content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0 w-full" data-node-id="538:441">
            <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[#7c510a] text-[14px] w-full" data-node-id="538:442">
              A GLIMPSE OF GVK
            </p>
            <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[#20242b] text-[48px] w-full" data-node-id="538:443">
              MOMENTS WORTH COMING BACK TO
            </p>
          </div>
          <p className="font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[#4f5661] text-[18px] w-full" data-node-id="538:444">
            Explore the spaces, experiences, and moments waiting for you at GVK Resorts.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[68px] items-center justify-center relative shrink-0" data-node-id="538:445">
          <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0" data-node-id="538:446">
            <div className="content-center flex flex-wrap gap-[64px] items-center justify-center relative shrink-0" data-node-id="538:447">
              <div className="home-gallery-image h-[367px] overflow-hidden relative rounded-[3px] shrink-0 w-[548px]" data-node-id="538:448">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[3px] size-full" src={imgRectangle37} />
                <div aria-hidden="true" className="home-gallery-caption">OUTDOOR VIEW</div>
              </div>
              <div className="home-gallery-image h-[307px] overflow-hidden relative rounded-[3px] shrink-0 w-[459px]" data-node-id="538:449">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[3px] size-full" src={imgRectangle38} />
                <div aria-hidden="true" className="home-gallery-caption">SWIMMING POOL</div>
              </div>
            </div>
            <div className="content-center flex flex-wrap gap-y-[48px] items-center justify-center relative shrink-0 w-full" data-node-id="538:450">
              <div className="home-gallery-image h-[433px] overflow-hidden relative rounded-[3px] shrink-0 w-[849px]" data-node-id="538:451">
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[3px]">
                  <img alt="" className="absolute h-full left-[-18.94%] max-w-none top-[-0.02%] w-[127.54%]" src={imgRectangle39} />
                <div aria-hidden="true" className="home-gallery-caption">CELEBRATIONS</div>
                </div>
              </div>
            </div>
          </div>
          <a href="/gallery" className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] hover:text-[#7c510a] transition-colors cursor-pointer no-underline text-[14px] text-center uppercase w-[min-content]" data-node-id="538:452">{` VIEW FULL GALLERY →`}</a>
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[48px] items-center justify-center left-[99px] px-[16px] py-[32px] top-[7009.48px] w-[1242px]" data-node-id="538:453">
        <div className="content-stretch flex flex-col gap-[50px] items-start relative shrink-0 w-[547px]" data-node-id="538:454">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="538:455">
            <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 whitespace-nowrap" data-node-id="538:456">
              <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#7c510a] text-[14px] text-center" data-node-id="538:457">
                FIND GVK RESORTS
              </p>
              <div className="font-['Playfair_Display:Regular'] font-normal leading-[0] relative shrink-0 text-[#20242b] text-[48px]" data-node-id="538:458">
                <p className="leading-[normal] mb-0 whitespace-pre">{`A DESTINATION MADE `}</p>
                <p className="leading-[normal] whitespace-pre">FOR MEMORIES</p>
              </div>
            </div>
            <p className="font-['Lora:Regular'] font-normal leading-[25px] min-w-full relative shrink-0 text-[#4f5661] text-[18px] w-[min-content]" data-node-id="538:459">
              Located in Warangal, Telangana, GVK Resorts offers a convenient setting for private days and group gatherings.
            </p>
          </div>
          <div className="bg-[#7c510a] border border-[#8b8b8b] border-solid content-stretch flex flex-col gap-[20px] items-start px-[32px] py-[16px] relative rounded-[6px] shrink-0 w-full" data-node-id="538:460">
            <div className="[word-break:break-word] content-stretch flex flex-col font-['Lora:Regular'] font-normal gap-[5px] items-start relative shrink-0 text-white" data-node-id="538:461">
              <p className="leading-[25px] relative shrink-0 text-[18px] uppercase w-full" data-node-id="538:462">
                Location information:
              </p>
              <div className="leading-[0] relative shrink-0 text-[14px] w-full whitespace-pre-wrap" data-node-id="538:463">
                <p className="leading-[25px] mb-0">{`GVK RESORTS Survey No. 42/2, Warangal – Mulugu Road, Near Ghanpur, `}</p>
                <p className="leading-[25px]">Warangal, Telangana — 506002, India</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[28px] items-center relative shrink-0" data-node-id="538:464">
              <a href="https://www.google.com/maps/dir/?api=1&destination=Survey%20No.%2042%2F2%2C%20Warangal%20-%20Mulugu%20Road%2C%20Near%20Ghanpur%2C%20Warangal%2C%20Telangana%20506002%2C%20India" target="_blank" rel="noreferrer" aria-label="Get directions to GVK Resorts" className="bg-white content-stretch flex items-center p-[16px] relative rounded-[2px] shrink-0 no-underline gvk-button-52 transition-colors group" data-node-id="538:465">
                <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[#20242b] group-hover:text-[#7c510a] text-[14px] whitespace-nowrap transition-colors" data-node-id="538:466">
                  GET DIRECTIONS →
                </p>
              </a>
              <a href="tel:+916302848001" aria-label="Call GVK Resorts" className="border border-solid border-white content-stretch flex items-center px-[24px] py-[16px] relative rounded-[4px] shrink-0 no-underline cursor-pointer gvk-button-52 hover:bg-white/10 transition-colors" data-node-id="538:467">
                <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="538:468">
                  CALL US →
                </p>
              </a>
            </div>
          </div>
        </div>
        <div className="h-[477px] relative rounded-[6px] shrink-0 w-[610px] overflow-hidden" data-node-id="538:469" data-name="Interactive Google Map">
          <iframe title="Google Map showing GVK Resorts" className="absolute inset-0 h-full w-full border-0 rounded-[6px]" src="https://maps.google.com/maps?q=Survey+No.+42%2F2%2C+Warangal+-+Mulugu+Road%2C+Near+Ghanpur%2C+Warangal%2C+Telangana+506002%2C+India&z=15&output=embed" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
      <div className="absolute border border-[#8b8b8b] border-solid h-[602px] left-[calc(100%+320px)] top-[7898px] w-[610px]" data-node-id="538:470" />
      <div className="absolute border border-[#8b8b8b] border-solid content-stretch flex gap-[87px] items-start left-[calc(100%+237px)] p-[16px] rounded-[8px] top-[7468px]" data-node-id="538:471">
        <div className="content-stretch flex flex-col gap-[30px] items-start relative shrink-0" data-node-id="538:472">
          <div className="border border-[#8b8b8b] border-solid content-stretch flex gap-[10px] items-center px-[40px] py-[16px] relative rounded-[2px] shrink-0 w-[500px]" data-node-id="538:473">
            <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[18px] text-black text-center whitespace-pre" data-node-id="538:474">{`CHOOSE YOUR EXPERIENCE  `}</p>
            <div className="relative shrink-0 size-[24px]" data-node-id="538:475" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[11px] items-start justify-center relative shrink-0" data-node-id="538:477">
            <div className="border border-[#8b8b8b] border-solid content-stretch flex items-center px-[40px] py-[16px] relative rounded-[2px] shrink-0 w-[500px]" data-node-id="538:478">
              <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[18px] text-black text-center whitespace-nowrap" data-node-id="538:479">
                ENTER YOUR DATE
              </p>
            </div>
            <div className="content-stretch flex items-center justify-center px-[40px] relative shrink-0" data-node-id="538:480">
              <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="538:481">
                GVK Resorts is available on your selected date.
              </p>
            </div>
          </div>
          <div className="content-center flex flex-wrap gap-[26px] items-center relative shrink-0 w-[500px]" data-node-id="538:482">
            <div className="border border-[#8b8b8b] border-solid content-stretch flex items-center px-[40px] py-[16px] relative rounded-[2px] shrink-0 w-[500px]" data-node-id="538:483">
              <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[18px] text-black text-center uppercase whitespace-nowrap" data-node-id="538:484">
                Enter your full name
              </p>
            </div>
            <div className="border border-[#8b8b8b] border-solid content-stretch flex items-center px-[40px] py-[16px] relative rounded-[2px] shrink-0 w-[500px]" data-node-id="538:485">
              <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[18px] text-black text-center uppercase whitespace-nowrap" data-node-id="538:486">
                Enter your phone number
              </p>
            </div>
          </div>
          <div className="border border-[#8b8b8b] border-solid content-stretch flex items-center px-[40px] py-[16px] relative rounded-[2px] shrink-0 w-[500px]" data-node-id="538:487">
            <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[18px] text-black text-center uppercase whitespace-nowrap" data-node-id="538:488">
              Enter your email address
            </p>
          </div>
          <div className="border border-[#8b8b8b] border-solid content-stretch flex items-center px-[40px] py-[16px] relative rounded-[2px] shrink-0 w-[500px]" data-node-id="538:489">
            <div className="content-stretch flex gap-[50px] items-center relative shrink-0" data-node-id="538:490">
              <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[18px] text-black text-center uppercase whitespace-nowrap" data-node-id="538:491">
                Select number of guests
              </p>
              <div className="relative shrink-0 size-[24px]" data-node-id="538:492" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
              </div>
              <div className="relative shrink-0 size-[24px]" data-node-id="538:495" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
              </div>
            </div>
          </div>
          <a href="/booking" className="bg-[#20242b] hover:bg-[#7c510a] border border-[#20242b] hover:border-[#7c510a] border-solid content-stretch flex items-center justify-center px-[40px] py-[16px] relative rounded-[2px] shrink-0 w-[500px] no-underline transition-colors cursor-pointer group shadow-sm hover:shadow-md" data-node-id="538:499">
            <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[25px] relative shrink-0 text-[18px] text-white text-center uppercase whitespace-nowrap transition-colors" data-node-id="538:500">
              REVIEW DETAILS →
            </p>
          </a>
        </div>
        <div className="[word-break:break-word] border border-[#8b8b8b] border-solid content-stretch flex flex-col gap-[30px] items-start px-[8px] py-[16px] relative shrink-0 text-black" data-node-id="538:501">
          <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[0px] whitespace-nowrap" data-node-id="538:502">
            <p className="font-['Lora:Medium'] font-medium leading-[normal] mb-0 text-[18px] whitespace-pre">{`DAY OUTING `}</p>
            <p className="leading-[normal] mb-0 text-[32px] whitespace-pre">{`₹ 10,000/ DAY `}</p>
            <p className="leading-[normal] mb-0 text-[14px] whitespace-pre">{` `}</p>
            <p className="leading-[normal] mb-0 text-[14px] whitespace-pre">{`A refreshing private resort experience for a full day with family, friends, or your group. `}</p>
            <p className="font-['Lora:Medium'] font-medium leading-[normal] mb-0 text-[14px] whitespace-pre">{` `}</p>
            <p className="font-['Lora:Medium'] font-medium leading-[normal] mb-0 text-[18px] whitespace-pre text-[#7c510a]">{`WHAT'S INCLUDED `}</p>
            <p className="leading-[normal] mb-0 text-[14px] whitespace-pre">{` `}</p>
            <p className="leading-[normal] mb-0 text-[14px] whitespace-pre">{`✓  Private resort access for the day `}</p>
            <p className="leading-[normal] mb-0 text-[14px] whitespace-pre">{`✓  Swimming pool `}</p>
            <p className="leading-[normal] mb-0 text-[14px] whitespace-pre">{`✓  Water slide & pool recreation `}</p>
            <p className="leading-[normal] mb-0 text-[14px] whitespace-pre">{`✓  Indoor games & recreation `}</p>
            <p className="leading-[normal] mb-0 text-[14px] whitespace-pre">{`✓  Outdoor leisure spaces `}</p>
            <p className="leading-[normal] mb-0 text-[14px] whitespace-pre">{`✓  Event lawn & stage `}</p>
            <p className="leading-[normal] mb-0 text-[14px] whitespace-pre">{`✓  Dining & hall spaces `}</p>
            <p className="leading-[normal] mb-0 text-[14px] whitespace-pre">{`✓  Kids' recreation space `}</p>
            <p className="leading-[normal] text-[14px] whitespace-pre">{`✓  Outdoor seating & gathering areas `}</p>
          </div>
          <div className="content-stretch flex gap-[15px] items-center leading-[normal] relative shrink-0 w-full" data-node-id="538:503">
            <div className="border border-[#8b8b8b] border-solid content-stretch flex flex-col gap-[5px] items-center px-[4px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="538:504">
              <p className="font-['Lora:Medium'] font-medium relative shrink-0 text-[18px] text-center w-full" data-node-id="538:505">
                IDEAL FOR
              </p>
              <p className="font-['Lora:Regular'] font-normal relative shrink-0 text-[14px] w-full" data-node-id="538:506">
                Families • Friends • Groups
              </p>
            </div>
            <div className="border border-[#8b8b8b] border-solid content-stretch flex flex-col gap-[5px] items-center px-[4px] py-[8px] relative rounded-[4px] shrink-0 text-center w-[185px]" data-node-id="538:507">
              <p className="font-['Lora:Medium'] font-medium relative shrink-0 text-[18px] w-full" data-node-id="538:508">
                DURATION
              </p>
              <p className="font-['Lora:Regular'] font-normal relative shrink-0 text-[14px] w-full" data-node-id="538:509">
                Full Day
              </p>
            </div>
            <div className="border border-[#8b8b8b] border-solid content-stretch flex flex-col gap-[5px] items-center px-[4px] py-[8px] relative rounded-[4px] shrink-0 text-center w-[185px]" data-node-id="538:510">
              <p className="font-['Lora:Medium'] font-medium relative shrink-0 text-[18px] w-full" data-node-id="538:511">
                GUEST CAPACITY
              </p>
              <p className="font-['Lora:Regular'] font-normal relative shrink-0 text-[14px] w-full" data-node-id="538:512">
                Up to 15 Guests
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute border border-[#8b8b8b] border-solid content-stretch flex flex-col gap-[32px] h-[616px] items-center justify-center left-[100px] px-[64px] py-[32px] top-[7630.48px] w-[1240px]" data-node-id="538:513">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgRectangle24} />
          <div className="absolute bg-[rgba(0,0,0,0.6)] inset-0" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-normal gap-[16px] items-center justify-center relative shrink-0 text-white w-full" data-node-id="538:514">
          <div className="content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0 whitespace-nowrap" data-node-id="538:515">
            <p className="font-['Lora:Regular'] relative shrink-0 text-[14px] text-center" data-node-id="538:516">
              READY TO BOOK?
            </p>
            <p className="font-['Playfair_Display:Regular'] relative shrink-0 text-[48px]" data-node-id="538:517">
              MAKE YOUR NEXT DAY MEMORABLE
            </p>
          </div>
          <p className="font-['Lora:Regular'] leading-[25px] min-w-full relative shrink-0 text-[18px] text-center w-[min-content]" data-node-id="538:518">
            Choose your date and book the entire resort for your group.
          </p>
        </div>
        <a href="/booking" aria-label="Book your stay at GVK Resorts" className="bg-white border border-solid border-white content-stretch flex items-center px-[32px] py-[16px] relative rounded-[4px] shrink-0 no-underline cursor-pointer gvk-button-52 shadow-md hover:shadow-lg transition-all group" data-node-id="538:519">
          <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[#20242b] group-hover:text-[#7c510a] text-[14px] whitespace-nowrap transition-colors" data-node-id="538:520">
            BOOK NOW →
          </p>
        </a>
      </div>
      <Footer className="absolute left-0 top-[8326.48px]" dataNodeId="538:521" />
      <div className="absolute h-[811px] left-0 top-0 w-[1440px]" data-node-id="538:676">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <video
              className="absolute inset-0 w-full h-full object-cover"
              src={heroVideoSrc}
              autoPlay
              loop
              muted
              playsInline
              defaultMuted
              ref={(el) => {
                if (el) {
                  el.muted = true;
                  el.play().catch(() => {});
                }
              }}
            />
          </div>
          <div className="absolute bg-[rgba(0,0,0,0.7)] inset-0" />
        </div>
      </div>
      <Navbar />
      <div className="absolute content-stretch flex flex-col gap-[32px] items-center justify-center left-[calc(16.67%+126px)] px-[32px] py-[16px] top-[233px]" data-node-id="538:804">
        <div className="[word-break:break-word] content-stretch flex flex-col font-normal items-center justify-center relative shrink-0 text-center text-white w-full" data-node-id="538:805">
          <p className="font-['Lora:Regular'] leading-[normal] leading-[normal] relative shrink-0 text-[13px] text-center w-full whitespace-nowrap gvk-hero-anim-subtitle" data-node-id="538:806">
            PRIVATE RESORT EXPERIENCE
          </p>
          <div className="font-['Playfair_Display:Regular'] leading-[0] relative shrink-0 text-[66px] whitespace-nowrap gvk-hero-anim-title" data-node-id="538:807">
            <p className="leading-[normal] mb-0">A PRIVATE ESCAPE,</p>
            <p className="font-['Playfair_Display:Medium_Italic'] font-medium italic leading-[normal]">MADE FOR YOU</p>
          </div>
        </div>
        <div className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[18px] text-center text-white whitespace-nowrap gvk-hero-anim-desc" data-node-id="538:808">
          <p className="leading-[25px] mb-0 whitespace-pre">{`A private resort destination for families, friends, couples and `}</p>
          <p className="leading-[25px] whitespace-pre">unforgettable group moments.</p>
        </div>
        <div className="content-stretch flex gap-[25px] h-[52px] items-center relative shrink-0 gvk-hero-anim-btn" data-node-id="538:809">
          <a aria-label="Book now at GVK Resorts" href="/booking" className="bg-white border border-solid border-white content-stretch flex items-center px-[32px] py-[16px] relative rounded-[4px] shrink-0 gvk-button-52 cursor-pointer no-underline shadow-md hover:shadow-lg transition-all group" data-node-id="538:810">
            <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[#20242b] group-hover:text-[#7c510a] text-[14px] whitespace-nowrap transition-colors" data-node-id="538:811">
              BOOK NOW →
            </p>
          </a>
          <a aria-label="Explore experiences at GVK Resorts" href="/experiences" className="border border-solid border-white content-stretch flex items-center px-[32px] py-[16px] relative rounded-[4px] shrink-0 gvk-button-52 cursor-pointer no-underline hover:bg-white/10 transition-colors" data-node-id="538:812">
            <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="538:813">{`EXPLORE → `}</p>
          </a>
        </div>
        <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap gvk-hero-anim-pills" data-node-id="538:814">
          PRIVATE PROPERTY • PRIVATE POOL • GROUP-FRIENDLY
        </p>
      </div>
      <div className="absolute contents left-[99px] top-[5359.48px]" data-node-id="546:350">
        <div className="absolute content-stretch flex flex-col items-center left-[99px] top-[5359.48px] w-[1242px]" data-node-id="538:433">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-center py-[4px] relative shrink-0 text-center w-full" data-node-id="538:434">
            <div className="content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0 w-full" data-node-id="538:435">
              <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[#7c510a] text-[14px] w-full" data-node-id="538:436">
                GUEST EXPERIENCES
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal relative shrink-0 text-[#20242b] text-[48px] w-full" data-node-id="538:437">
                GOOD TIMES, SHARED BY GUESTS
              </p>
            </div>
            <p className="font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[#4f5661] text-[18px] w-full" data-node-id="538:438">
              Hear what guests have to say about their time at GVK Resorts.
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] absolute content-stretch flex gap-[32px] items-center left-[108px] overflow-x-auto overflow-y-clip top-[5539.48px] w-[1247px]" data-node-id="538:815">
          <div className="content-center flex flex-wrap gap-[40px] items-center relative shrink-0" data-node-id="538:816">
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0" data-node-id="538:817">
              <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[156px]" data-node-id="538:818">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] text-[18px] uppercase w-[min-content]" data-node-id="538:819">
                  Ananya Reddy
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#7c510a] text-[14px] whitespace-nowrap" data-node-id="538:820">
                  Guest Type: Family Gathering
                </p>
                <div className="flex items-center gap-[2px] min-w-full relative shrink-0">
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                </div>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap" data-node-id="538:822">
                <p className="leading-[20px] mb-0 whitespace-pre">“We had a wonderful time with the family. The private</p>
                <p className="leading-[20px] mb-0 whitespace-pre">{`setting, pool, and open spaces made it easy for everyone `}</p>
                <p className="leading-[20px] whitespace-pre">to relax and enjoy the day together.”</p>
              </div>
            </div>
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[389px]" data-node-id="538:823">
              <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[156px]" data-node-id="538:824">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] text-[18px] uppercase w-[min-content]" data-node-id="538:825">
                  Rahul Varma
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#7c510a] text-[14px] whitespace-nowrap" data-node-id="538:826">{`Guest Type: Friends & Group`}</p>
                <div className="flex items-center gap-[2px] min-w-full relative shrink-0">
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                </div>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap" data-node-id="538:828">
                <p className="leading-[20px] mb-0 whitespace-pre">{`“A great place to spend quality time with friends. `}</p>
                <p className="leading-[20px] mb-0 whitespace-pre">We enjoyed the pool, games, and the overall</p>
                <p className="leading-[20px] whitespace-pre">{` privacy of having the resort space to ourselves.”`}</p>
              </div>
            </div>
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[389px]" data-node-id="538:829">
              <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[156px]" data-node-id="538:830">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] text-[18px] uppercase w-[min-content]" data-node-id="538:831">
                  Sneha Rao
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#7c510a] text-[14px] whitespace-nowrap" data-node-id="538:832">
                  Guest Type: Birthday Celebration
                </p>
                <div className="flex items-center gap-[2px] min-w-full relative shrink-0">
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                </div>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap" data-node-id="538:834">
                <p className="leading-[20px] mb-0 whitespace-pre">{`“We celebrated a birthday here and loved having `}</p>
                <p className="leading-[20px] mb-0 whitespace-pre">{`enough space for everyone to spend time together. `}</p>
                <p className="leading-[20px] whitespace-pre">The setting made the celebration feel relaxed ”</p>
              </div>
            </div>
          </div>
          <div className="content-center flex flex-wrap gap-[40px] items-center relative shrink-0" data-node-id="538:835">
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[389px]" data-node-id="538:836">
              <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[156px]" data-node-id="538:837">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] text-[18px] uppercase w-[min-content]" data-node-id="538:838">
                  ARJUN REDDY
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#7c510a] text-[14px] whitespace-pre" data-node-id="538:839">{`Guest Type:  Corporate Outing`}</p>
                <div className="flex items-center gap-[2px] min-w-full relative shrink-0">
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                </div>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap" data-node-id="538:841">
                <p className="leading-[20px] mb-0 whitespace-pre">“Our team had a relaxed day away from the usual work</p>
                <p className="leading-[20px] mb-0 whitespace-pre">{` environment. The private setting gave everyone enough`}</p>
                <p className="leading-[20px] whitespace-pre">{` space to spend time together and enjoy the outing.”`}</p>
              </div>
            </div>
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[389px]" data-node-id="538:842">
              <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[156px]" data-node-id="538:843">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] text-[18px] uppercase w-[min-content]" data-node-id="538:844">
                  PRIYA SHARMA
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#7c510a] text-[14px] whitespace-nowrap" data-node-id="538:845">
                  Guest Type: Couple Moments
                </p>
                <div className="flex items-center gap-[2px] min-w-full relative shrink-0">
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                </div>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap" data-node-id="538:847">
                <p className="leading-[20px] mb-0 whitespace-pre">{`“We enjoyed having a quiet and private space `}</p>
                <p className="leading-[20px] mb-0 whitespace-pre">{`to spend time together. The resort felt comfortable, `}</p>
                <p className="leading-[20px] whitespace-pre">peaceful, and easy to enjoy without any rush.”</p>
              </div>
            </div>
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[389px]" data-node-id="538:848">
              <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[156px]" data-node-id="538:849">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] text-[18px] uppercase w-[min-content]" data-node-id="538:850">
                  VIKRAM RAO
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#7c510a] text-[14px] whitespace-nowrap" data-node-id="538:851">
                  Guest Type: Day Outing
                </p>
                <div className="flex items-center gap-[2px] min-w-full relative shrink-0">
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                </div>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap" data-node-id="538:853">
                <p className="leading-[20px] mb-0 whitespace-pre">{`“We visited for a day outing with our group and `}</p>
                <p className="leading-[20px] mb-0 whitespace-pre">{`enjoyed the experience. The pool, open spaces, and `}</p>
                <p className="leading-[20px] whitespace-pre">private setting made it a comfortable day for everyone.”</p>
              </div>
            </div>
          </div>
          <div className="content-center flex flex-wrap gap-[40px] items-center relative shrink-0" data-node-id="538:854">
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[389px]" data-node-id="538:855">
              <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[156px]" data-node-id="538:856">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] text-[18px] uppercase w-[min-content]" data-node-id="538:857">
                  SAI KIRAN
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#7c510a] text-[14px] whitespace-pre" data-node-id="538:858">{`Guest Type:   Friends & Group`}</p>
                <div className="flex items-center gap-[2px] min-w-full relative shrink-0">
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                </div>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap" data-node-id="538:860">
                <p className="leading-[20px] mb-0 whitespace-pre">“The resort was a nice place to spend time with</p>
                <p className="leading-[20px] mb-0 whitespace-pre">{` our friends. We enjoyed the pool, games, and`}</p>
                <p className="leading-[20px] whitespace-pre">{` having the entire space to ourselves.”`}</p>
              </div>
            </div>
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[389px]" data-node-id="538:861">
              <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[156px]" data-node-id="538:862">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] text-[18px] uppercase w-[min-content]" data-node-id="538:863">
                  DIVYA REDDY
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#7c510a] text-[14px] whitespace-nowrap" data-node-id="538:864">
                  Guest Type: Family Gathering
                </p>
                <div className="flex items-center gap-[2px] min-w-full relative shrink-0">
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                </div>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap" data-node-id="538:866">
                <p className="leading-[20px] mb-0 whitespace-pre">“We spent a lovely day here with our extended</p>
                <p className="leading-[20px] mb-0 whitespace-pre">{` family. The open spaces and private setting made`}</p>
                <p className="leading-[20px] whitespace-pre">{` it easy for everyone to relax and enjoy time together.”`}</p>
              </div>
            </div>
            <div className="bg-white border border-[#d9dde3] border-solid content-stretch flex flex-col gap-[16px] items-start px-[8px] py-[16px] relative rounded-[4px] shrink-0 w-[389px]" data-node-id="538:867">
              <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[156px]" data-node-id="538:868">
                <p className="font-['Lora:Medium'] font-medium leading-[25px] min-w-full relative shrink-0 text-[#20242b] text-[18px] uppercase w-[min-content]" data-node-id="538:869">
                  NAVEEN KUMAR
                </p>
                <p className="font-['Lora:Regular'] font-normal leading-[20px] relative shrink-0 text-[#7c510a] text-[14px] whitespace-nowrap" data-node-id="538:870">
                  Guest Type: Birthday Celebration
                </p>
                <div className="flex items-center gap-[2px] min-w-full relative shrink-0">
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                  <Star className="size-[13px] fill-[#f4c730] text-[#f4c730]" />
                </div>
              </div>
              <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[#4f5661] text-[14px] whitespace-nowrap" data-node-id="538:872">
                <p className="leading-[20px] mb-0 whitespace-pre">{`“We celebrated a special birthday here and enjoyed `}</p>
                <p className="leading-[20px] mb-0 whitespace-pre">having everyone together. The space was comfortable</p>
                <p className="leading-[20px] whitespace-pre">{` and gave us a relaxed setting for the celebration.”`}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BackgroundBorder className="absolute bg-[#7c510a] border-[rgba(255,255,255,0.2)] border-b border-solid border-t h-[48px] left-0 overflow-hidden right-0 top-[869px] home-marquee-window" />
    </div>
  );
}



