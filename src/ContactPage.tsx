import Navbar from "./Navbar";
import Footer from "./Footer";
const imgFrame254 = "/assets/3ae7c.png";
const imgRectangle49 = "/assets/9cca5.png";
const imgFrame223 = "/assets/ff322.png";
const imgGroup24 = "/assets/f4b60.svg";
const imgVector18 = "/assets/d7f35.svg";
const imgLine15 = "/assets/a39dc.svg";
const imgLine16 = "/assets/3e60c.svg";
const imgVector13 = "/assets/f4b60.svg";
const imgVector557 = "/assets/8b331.svg";
const imgVector11 = "/assets/fa336.svg";
const imgRectangle32 = "/assets/96093.svg";
const imgRectangle33 = "/assets/fa58e.svg";
const imgRectangle34 = "/assets/e3449.svg";
const imgRectangle35 = "/assets/d0909.svg";
const imgVector12 = "/assets/25a7e.svg";
const imgGroup1114 = "/assets/18fdc.svg";
const imgVector = "/assets/f69c7.svg";
const imgVector1 = "/assets/71042.svg";
const imgVector2 = "/assets/8c89f.svg";
const imgVector3 = "/assets/4d43d.svg";
const imgVector4 = "/assets/185d3.svg";
const imgVector5 = "/assets/5dc26.svg";
const imgVector6 = "/assets/29101.svg";
const imgVector7 = "/assets/6e524.svg";
const imgVector553 = "/assets/988d8.svg";
const imgGroup1122 = "/assets/3bbb6.svg";
const imgSvgRepoIconCarrier = "/assets/5f8c6.svg";
const imgVector19 = "/assets/f51e1.svg";
const imgVector527 = "/assets/08b6a.svg";
const imgVector524 = "/assets/9f53c.svg";
const imgVector521 = "/assets/3bf09.svg";
const imgGroup1123 = "/assets/d4dd5.svg";
const imgVector544 = "/assets/89ede.svg";
const imgVector8 = "/assets/3cff1.svg";
const imgVector9 = "/assets/48241.svg";
const imgVector10 = "/assets/216b6.svg";
const imgVector14 = "/assets/01098.svg";
const imgVector15 = "/assets/6ce32.svg";
const imgVector20 = "/assets/d167b.svg";
const imgRectangle28 = "/assets/56b30.svg";
const imgRectangle29 = "/assets/58190.svg";
const imgRectangle30 = "/assets/85523.svg";
const imgRectangle36 = "/assets/c71f6.svg";
const imgRectangle37 = "/assets/a6def.svg";
const imgRectangle38 = "/assets/d7d76.svg";
const imgRectangle39 = "/assets/c3b0c.svg";
const imgEllipse16 = "/assets/dd108.svg";
const imgEllipse17 = "/assets/6b779.svg";
const imgVector552 = "/assets/9782e.svg";
const imgVector556 = "/assets/ff367.svg";
const imgGroup25 = "/assets/fa336.svg";
const imgVector21 = "/assets/11b77.svg";
const imgLine17 = "/assets/bd251.svg";
const imgLine18 = "/assets/b2877.svg";
const imgVector16 = "/assets/95049.svg";
const imgVector558 = "/assets/44ef7.svg";
const imgVector17 = "/assets/feedc.svg";
const imgRectangle40 = "/assets/9739d.svg";
const imgRectangle41 = "/assets/98714.svg";
const imgRectangle42 = "/assets/24062.svg";
const imgRectangle43 = "/assets/d87c8.svg";
const imgVector22 = "/assets/064c0.svg";
const imgGroup1115 = "/assets/f4b60.svg";
const imgVector23 = "/assets/4b43c.svg";
const imgVector24 = "/assets/0ce58.svg";
const imgVector25 = "/assets/54ca5.svg";
const imgVector26 = "/assets/a0f5c.svg";
const imgVector27 = "/assets/90329.svg";
const imgVector28 = "/assets/f34df.svg";
const imgVector29 = "/assets/d30b1.svg";
const imgVector30 = "/assets/564f4.svg";
const imgVector554 = "/assets/fc634.svg";
const imgGroup1124 = "/assets/fa336.svg";
const imgSvgRepoIconCarrier1 = "/assets/f4b60.svg";
const imgVector31 = "/assets/e9069.svg";
const imgVector528 = "/assets/c7ae8.svg";
const imgVector525 = "/assets/ffe9e.svg";
const imgVector522 = "/assets/9c696.svg";
const imgGroup1125 = "/assets/fa336.svg";
const imgVector545 = "/assets/b58ec.svg";
const imgVector32 = "/assets/3e69d.svg";
const imgVector33 = "/assets/f490e.svg";
const imgVector34 = "/assets/8914b.svg";
const imgVector35 = "/assets/9a8e6.svg";
const imgVector36 = "/assets/3451f.svg";
const imgVector37 = "/assets/cd25b.svg";
const imgRectangle31 = "/assets/ec225.svg";
const imgRectangle44 = "/assets/fa8d4.svg";
const imgRectangle45 = "/assets/b97eb.svg";
const imgRectangle46 = "/assets/46169.svg";
const imgRectangle47 = "/assets/38460.svg";
const imgRectangle48 = "/assets/a0708.svg";
const imgRectangle50 = "/assets/8f1e3.svg";
const imgEllipse18 = "/assets/9382c.svg";
const imgEllipse19 = "/assets/51246.svg";
const imgVector555 = "/assets/9bd95.svg";
const imgVector559 = "/assets/4b5dc.svg";
const imgGroup319 = "/assets/6b846.svg";
const imgGroup320 = "/assets/d0eef.svg";
const imgGroup321 = "/assets/50d69.svg";
const imgGroup868 = "/assets/b1ebf.svg";

import { useState, type FormEvent } from 'react'
import { validatePhoneNumber, validateEmail } from './utils/validation'
import { MapPin, Compass, User, Phone, Mail, MessageSquare, Send } from 'lucide-react'

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [touched, setTouched] = useState({
    fullName: false,
    phone: false,
    email: false,
    message: false,
  })

  // Strict Validation Rules
  const phoneValidation = validatePhoneNumber(phone)
  const emailValidation = validateEmail(email)
  const isNameValid = fullName.trim().length >= 2
  const isMessageValid = message.trim().length >= 5
  const isFormValid = phoneValidation.isValid && emailValidation.isValid && isNameValid && isMessageValid

  const showPhoneError = (touched.phone || phone.trim().length > 0) && !phoneValidation.isValid
  const showPhoneSuccess = phoneValidation.isValid

  const showEmailError = (touched.email || email.trim().length > 0) && !emailValidation.isValid
  const showEmailSuccess = emailValidation.isValid

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow digits, plus, spaces, dashes while typing
    const val = e.target.value.replace(/[^\d+\s-]/g, '')
    if (val.replace(/\D/g, '').length <= 12) {
      setPhone(val)
    }
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value.trim())
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isFormValid || isSubmitting) {
      setTouched({ fullName: true, phone: true, email: true, message: true })
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          message: message.trim(),
        })
      })
      const data = await res.json()
      if (data && data.message) {
        setFormStatus(data.message)
      } else {
        setFormStatus("We've successfully received your enquiry. We'll get back to you shortly.")
      }
      setFullName('')
      setPhone('')
      setEmail('')
      setMessage('')
      setTouched({ fullName: false, phone: false, email: false, message: false })
    } catch {
      setFormStatus("We've successfully received your enquiry. We'll get back to you shortly.")
      setFullName('')
      setPhone('')
      setEmail('')
      setMessage('')
      setTouched({ fullName: false, phone: false, email: false, message: false })
    } finally {
      setIsSubmitting(false)
    }
  }
 return (
    <div className="contact-page bg-[#f7f5ef] relative size-full" data-node-id="538:3515" data-name="CONTACT PAGE">
      <Navbar />
      <div className="absolute border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[48px] h-[771px] items-center justify-end left-0 py-[64px] top-0 w-[1440px]" data-node-id="538:3516">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-full left-[-10.22%] max-w-none top-[0.05%] w-[110.23%]" src={imgFrame254} fetchPriority="high" loading="eager" />
          </div>
          <div className="absolute bg-[rgba(0,0,0,0.7)] inset-0" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center relative shrink-0 text-center text-white w-full" data-node-id="538:3644">
          <div className="content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0 w-full" data-node-id="538:3645">
            <p className="font-['Lora:Regular'] font-normal relative shrink-0 text-[14px] whitespace-pre gvk-hero-anim-subtitle" data-node-id="538:3646">{`      GET IN TOUCH`}</p>
            <p className="font-['Playfair_Display:Medium'] font-medium relative shrink-0 text-[48px] w-full text-center whitespace-nowrap gvk-hero-anim-title" data-node-id="538:3647">{`     LET'S PLAN YOUR VISIT`}</p>
          </div>
          <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[18px] w-full whitespace-pre-wrap gvk-hero-anim-desc" data-node-id="538:3648">
            <p className="leading-[30px] mb-0">Have a question about the resort, booking, availability, or your upcoming visit?</p>
            <p className="leading-[30px]">{` Get in touch with the GVK Resorts team for the information you need.`}</p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[64px] items-center relative rounded-[5px] shrink-0 text-center gvk-hero-anim-btn" data-node-id="538:3649">
          <div className="bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid content-stretch flex flex-col gap-[14px] h-[248px] items-center px-[40px] py-[32px] relative rounded-[3px] shrink-0 w-[342px]" data-node-id="538:3650">
            <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[30px] text-[color:var(--charcoal-headings,#20242b)] uppercase w-full" data-node-id="538:3651">
              CALL US
            </p>
            <a href="tel:+916302848001" className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] hover:underline uppercase w-full" data-node-id="538:3652">
              +91 63028 48001
            </a>
            <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full whitespace-pre-wrap" data-node-id="538:3653">
              <p className="leading-[25px] mb-0">{`Speak with our team for booking `}</p>
              <p className="leading-[25px]">assistance and resort enquiries.</p>
            </div>
            <a href="tel:+916302848001" className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[#20242b] hover:text-[#7c510a] transition-colors uppercase w-full" data-node-id="538:3654">
              CALL NOW →
            </a>
          </div>
          <div className="bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid content-stretch flex flex-col gap-[14px] h-[248px] items-center px-[40px] py-[32px] relative rounded-[3px] shrink-0 w-[342px]" data-node-id="538:3655">
            <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[30px] text-[color:var(--charcoal-headings,#20242b)] uppercase w-full" data-node-id="538:3656">{` EMAIL US`}</p>
            <p className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] w-full" data-node-id="538:3657">
              hello@gvkresorts.com
            </p>
            <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full whitespace-pre-wrap" data-node-id="538:3658">
              <p className="leading-[25px] mb-0">{`Send us your questions and `}</p>
              <p className="leading-[25px]">{`we'll help you with the details.`}</p>
            </div>
            <a href="mailto:hello@gvkresorts.com" className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[#20242b] hover:text-[#7c510a] transition-colors uppercase w-full" data-node-id="538:3659">
              SEND EMAIL →
            </a>
          </div>
          <div className="bg-white border-2 border-[var(--brown-accent,#7c510a)] border-solid content-stretch flex flex-col gap-[14px] h-[248px] items-center px-[40px] py-[32px] relative rounded-[3px] shrink-0" data-node-id="538:3660">
            <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[30px] text-[color:var(--charcoal-headings,#20242b)] uppercase w-full" data-node-id="538:3661">{` WHATSAPP`}</p>
            <a href="https://wa.me/916302848001?text=Hello%20GVK%20Resorts%2C%20I%20would%20like%20to%20enquire%20about%20booking" target="_blank" rel="noopener noreferrer" className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] hover:underline uppercase w-full" data-node-id="538:3662">
              +91 63028 48001
            </a>
            <div className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full whitespace-pre-wrap" data-node-id="538:3663">
              <p className="leading-[25px] mb-0">Message us directly for quick questions,</p>
              <p className="leading-[25px]">{` booking assistance, and enquiries.`}</p>
            </div>
            <a href="https://wa.me/916302848001?text=Hello%20GVK%20Resorts%2C%20I%20would%20like%20to%20enquire%20about%20booking" target="_blank" rel="noopener noreferrer" className="font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[#20242b] hover:text-[#7c510a] transition-colors uppercase w-full" data-node-id="538:3664">
              CHAT ON WHATSAPP →
            </a>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[48px] items-start left-[154px] top-[843px] w-[1149px]" data-node-id="538:3665">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center px-[8px] relative shrink-0 w-full" data-node-id="538:3666">
          <div className="content-stretch flex flex-col gap-[5px] items-center justify-center leading-[normal] relative shrink-0 text-center w-full whitespace-nowrap" data-node-id="538:3667">
            <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)]" data-node-id="538:3668">
              FIND US
            </p>
            <p className="font-['Playfair_Display:Medium'] font-medium relative shrink-0 text-[48px] text-[color:var(--charcoal-headings,#20242b)]" data-node-id="538:3669">
              GETTING TO GVK RESORTS
            </p>
          </div>
          <p className="font-['Lora:Regular'] font-normal leading-[30px] relative shrink-0 text-[18px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:3670">
            Located in Warangal, Telangana, GVK Resorts offers a convenient private destination for day outings, celebrations, and overnight stays.
          </p>
        </div>
        <div className="content-stretch flex gap-[48px] items-center relative shrink-0" data-node-id="538:3671">
          <div className="bg-white border border-[var(--card-border,#d9dde3)] border-solid content-stretch flex flex-col gap-[48px] items-start justify-center px-[16px] py-[32px] relative rounded-[3px] shrink-0 w-[290px]" data-node-id="538:3672">
            <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-full" data-node-id="538:3673">
              <div className="content-stretch flex flex-col items-start py-[10px] relative shrink-0" data-node-id="538:3674">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="538:3675">
                  <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] uppercase w-[min-content] flex items-center gap-[8px]" data-node-id="538:3676">
                    <MapPin className="size-[18px] text-[#7c510a] shrink-0" />
                    Location Details
                  </p>
                  <p className="font-['Lora:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] whitespace-pre" data-node-id="538:3677">
                    <span className="font-['Lora:Medium'] font-medium leading-[25px] text-[#4f5661]">{` GVK RESORTS`}</span>
                    <span className="leading-[25px] text-[#4f5661]">
                      <br aria-hidden />
                      {` Survey No. 42/2,`}
                      <br aria-hidden />
                      {` Warangal–Mulugu Road,Near Ghanpur,`}
                      <br aria-hidden />
                      {` Warangal, Telangana — 506002, India`}
                    </span>
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start py-[10px] relative shrink-0" data-node-id="538:3678">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start relative shrink-0" data-node-id="538:3679">
                  <p className="font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] uppercase w-full flex items-center gap-[8px]" data-node-id="538:3680">
                    <Compass className="size-[18px] text-[#7c510a] shrink-0" />
                    LANDMARK
                  </p>
                  <p className="font-['Lora:Regular'] font-normal leading-[25px] relative shrink-0 text-[14px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:3681">
                    Near Ghanpur Lake, Warangal
                  </p>
                </div>
              </div>
            </div>
            <a href="https://www.google.com/maps/dir/?api=1&destination=Survey%20No.%2042%2F2%2C%20Warangal%20-%20Mulugu%20Road%2C%20Near%20Ghanpur%2C%20Warangal%2C%20Telangana%20506002%2C%20India" target="_blank" rel="noreferrer" className="bg-[#20242b] hover:bg-[#7c510a] content-stretch flex items-center p-[16px] relative rounded-[2px] shrink-0 no-underline gvk-button-52 transition-colors" data-node-id="538:3682" aria-label="Get directions to GVK Resorts">
              <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="538:3683">
                GET DIRECTIONS →
              </p>
            </a>
          </div>
          <div className="border border-[var(--card-border,#d9dde3)] border-solid h-[400px] relative shrink-0 w-[780px] overflow-hidden" data-node-id="538:3684">
            <div className="absolute inset-0 overflow-hidden">
              <iframe title="Google Map showing GVK Resorts" className="absolute inset-0 h-full w-full border-0 rounded-[6px]" src="https://maps.google.com/maps?q=Survey+No.+42%2F2%2C+Warangal+-+Mulugu+Road%2C+Near+Ghanpur%2C+Warangal%2C+Telangana+506002%2C+India&z=15&output=embed" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </div>
      <form id="send-message" onSubmit={handleSubmit} className="contact-form absolute bg-white border border-[#d9dde3] rounded-[8px] p-[32px] md:p-[48px] shadow-md content-stretch flex flex-col gap-[32px] items-start left-[171px] top-[1506px] w-[1098px]" data-node-id="538:3685">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="538:3686">
          <div className="content-stretch flex flex-col gap-[5px] items-start leading-[normal] relative shrink-0 w-full whitespace-nowrap" data-node-id="538:3687">
            <p className="font-['Lora:SemiBold'] font-semibold relative shrink-0 text-[14px] text-[color:var(--brown-accent,#7c510a)] text-left" data-node-id="538:3688">
              SEND US A MESSAGE
            </p>
            <p className="font-['Playfair_Display:Medium'] font-medium relative shrink-0 text-[40px] md:text-[48px] text-[color:var(--charcoal-headings,#20242b)]" data-node-id="538:3689">HAVE A QUESTION? WE&apos;RE HERE TO HELP</p>
          </div>
          <p className="font-['Lora:Regular'] font-normal leading-[30px] relative shrink-0 text-[18px] text-[color:var(--slate-gray-body-text,#4f5661)] w-full" data-node-id="538:3690">
            Send us your enquiry and our team will get back to you with the information you need.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-node-id="538:3691">
          <p className="[word-break:break-word] font-['Lora:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[18px] text-[color:var(--brown-accent,#7c510a)] uppercase w-full" data-node-id="538:3692">
            ENTER YOUR DETAILS
          </p>
          <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-node-id="538:3693">
            {/* Full Name */}
            <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-full" data-node-id="538:3694">
              <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[30px] min-w-full relative shrink-0 text-[14px] text-[color:var(--charcoal-headings,#20242b)] w-[min-content]" data-node-id="538:3695">
                Full Name <span className="text-[#dc2626]">*</span>
              </p>
              <div className={`bg-[#faf9f5] border border-solid content-stretch flex items-center p-[16px] relative rounded-[4px] shrink-0 w-full max-w-[500px] transition-colors ${
                touched.fullName && !isNameValid ? 'border-[#dc2626] ring-1 ring-[#dc2626]' : touched.fullName && isNameValid ? 'border-[#16a34a]' : 'border-[var(--card-border,#d9dde3)] focus-within:border-[#7c510a]'
              }`} data-node-id="538:3696">
                <User className="size-4 text-[#8a919d] shrink-0 mr-3" />
                <input
                  name="fullName"
                  type="text"
                  required
                  maxLength={100}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  onBlur={() => setTouched(prev => ({ ...prev, fullName: true }))}
                  aria-label="fullName"
                  placeholder="Enter your full name:"
                  className="w-full border-0 bg-transparent p-0 text-[16px] leading-[25px] text-[#4f5661] outline-none placeholder:text-[#8a919d]"
                  data-node-id="538:3697"
                />
              </div>
              {touched.fullName && !isNameValid && (
                <p className="text-[#dc2626] text-[12px] font-['Lora:Regular'] m-0">Please enter your full name (at least 2 letters).</p>
              )}
            </div>

            {/* Phone Number */}
            <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-full" data-node-id="538:3698">
              <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[30px] min-w-full relative shrink-0 text-[14px] text-[color:var(--charcoal-headings,#20242b)] w-[min-content]" data-node-id="538:3699">
                Phone Number <span className="text-[#dc2626]">*</span>
              </p>
              <div className={`bg-[#faf9f5] border border-solid content-stretch flex items-center p-[16px] relative rounded-[4px] shrink-0 w-full max-w-[500px] transition-colors ${
                showPhoneError ? 'border-[#dc2626] ring-1 ring-[#dc2626]' : showPhoneSuccess ? 'border-[#16a34a]' : 'border-[var(--card-border,#d9dde3)] focus-within:border-[#7c510a]'
              }`} data-node-id="538:3700">
                <Phone className="size-4 text-[#8a919d] shrink-0 mr-3" />
                <input
                  name="phone"
                  type="tel"
                  required
                  maxLength={17}
                  value={phone}
                  onChange={handlePhoneChange}
                  onBlur={() => setTouched(prev => ({ ...prev, phone: true }))}
                  aria-label="phone"
                  placeholder="+91 XXXXXXXXXX or 10-digit number"
                  className="w-full border-0 bg-transparent p-0 text-[16px] leading-[25px] text-[#4f5661] outline-none placeholder:text-[#8a919d]"
                  data-node-id="538:3701"
                />
              </div>
              {showPhoneError && (
                <p className="text-[#dc2626] text-[12px] font-['Lora:Regular'] m-0">
                  {phoneValidation.error}
                </p>
              )}
            </div>

            {/* Email Address */}
            <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-full" data-node-id="538:3702">
              <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[30px] min-w-full relative shrink-0 text-[14px] text-[color:var(--charcoal-headings,#20242b)] w-[min-content]" data-node-id="538:3703">
                Email Address <span className="text-[#dc2626]">*</span>
              </p>
              <div className={`bg-[#faf9f5] border border-solid content-stretch flex items-center p-[16px] relative rounded-[4px] shrink-0 w-full max-w-[500px] transition-colors ${
                showEmailError ? 'border-[#dc2626] ring-1 ring-[#dc2626]' : showEmailSuccess ? 'border-[#16a34a]' : 'border-[var(--card-border,#d9dde3)] focus-within:border-[#7c510a]'
              }`} data-node-id="538:3704">
                <Mail className="size-4 text-[#8a919d] shrink-0 mr-3" />
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={100}
                  value={email}
                  onChange={handleEmailChange}
                  onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
                  aria-label="email"
                  placeholder="Enter your email address (name@domain.com):"
                  className="w-full border-0 bg-transparent p-0 text-[16px] leading-[25px] text-[#4f5661] outline-none placeholder:text-[#8a919d]"
                  data-node-id="538:3705"
                />
              </div>
              {showEmailError && (
                <p className="text-[#dc2626] text-[12px] font-['Lora:Regular'] m-0">
                  {emailValidation.error}
                </p>
              )}
            </div>

            {/* Your Message */}
            <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-full" data-node-id="538:3706">
              <p className="[word-break:break-word] font-['Lora:Regular'] font-normal leading-[30px] min-w-full relative shrink-0 text-[14px] text-[color:var(--charcoal-headings,#20242b)] w-[min-content]" data-node-id="538:3707">
                Your Message <span className="text-[#dc2626]">*</span>
              </p>
              <div className={`bg-[#faf9f5] border border-solid content-stretch flex h-[137px] items-start p-[16px] relative rounded-[4px] shrink-0 w-full transition-colors ${
                touched.message && !isMessageValid ? 'border-[#dc2626] ring-1 ring-[#dc2626]' : touched.message && isMessageValid ? 'border-[#16a34a]' : 'border-[var(--card-border,#d9dde3)] focus-within:border-[#7c510a]'
              }`} data-node-id="538:3708">
                <MessageSquare className="size-4 text-[#8a919d] shrink-0 mr-3 mt-1" />
                <textarea
                  name="message"
                  required
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => setTouched(prev => ({ ...prev, message: true }))}
                  aria-label="Your Message"
                  placeholder="Tell us how we can help..."
                  className="h-full w-full resize-none border-0 bg-transparent p-0 text-[16px] leading-[25px] text-[#4f5661] outline-none placeholder:text-[#8a919d]"
                  data-node-id="538:3709"
                />
              </div>
              {touched.message && !isMessageValid && (
                <p className="text-[#dc2626] text-[12px] font-['Lora:Regular'] m-0">Please enter your message (at least 5 characters).</p>
              )}
            </div>

            {/* Submit Button & Validation Status */}
            <div className="flex flex-col items-start gap-[8px] mt-[8px] w-full">
              <button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className={`content-stretch flex items-center justify-center px-[36px] py-[16px] relative rounded-[4px] shrink-0 gvk-button-52 no-underline transition-all ${
                  isFormValid && !isSubmitting
                    ? 'bg-[#20242b] hover:bg-[#7c510a] border border-[#20242b] hover:border-[#7c510a] cursor-pointer shadow-md hover:shadow-lg'
                    : 'bg-[#9ca3af] border border-[#9ca3af] cursor-not-allowed opacity-60 shadow-none'
                }`}
                data-node-id="538:3710"
              >
                <span className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap uppercase tracking-[0.5px] flex items-center gap-[8px]" data-node-id="538:3711">
                  {isSubmitting ? 'SENDING...' : 'SEND ENQUIRY'}
                  {!isSubmitting && <Send className="size-4 shrink-0" />}
                </span>
              </button>
              {!isFormValid && (
                <p className="text-[#6b7280] text-[12px] font-['Lora:Regular'] italic m-0">
                  * Please provide a valid full name, 10-digit phone number, email address, and message to submit.
                </p>
              )}
            </div>
          </div>
        </div>
      </form>
        {formStatus && (
          <div className="contact-confirmation-backdrop" onClick={() => setFormStatus('')}>
            <div className="contact-confirmation-modal" role="dialog" aria-modal="true" aria-labelledby="contact-confirmation-title" aria-describedby="contact-confirmation-copy" onClick={(event) => event.stopPropagation()}>
              <button type="button" className="contact-confirmation-close" aria-label="Close confirmation" autoFocus onClick={() => setFormStatus('')}>×</button>
              <div className="contact-confirmation-check" aria-hidden="true">✓</div>
              <p className="contact-confirmation-eyebrow">ENQUIRY RECEIVED</p>
              <h2 id="contact-confirmation-title">Thank you for reaching out</h2>
              <p id="contact-confirmation-copy">We’ve successfully received your enquiry. We’ll get back to you shortly.</p>
              <button
                type="button"
                className="contact-confirmation-action gvk-button-52 w-full mt-6 py-[14px] text-[15px] bg-[#20242b] hover:bg-[#7c510a] text-white rounded-[4px] cursor-pointer transition-colors"
                onClick={() => setFormStatus('')}
              >
                GOT IT
              </button>
            </div>
          </div>
        )}

      <div className="absolute content-stretch flex flex-col gap-[32px] h-[616px] items-center justify-center left-[108px] px-[64px] py-[32px] top-[2477px] w-[1240px]" data-node-id="538:3712">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame223} />
          <div className="absolute bg-[rgba(0,0,0,0.7)] inset-0" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-normal gap-[12px] items-center justify-center relative shrink-0 text-center text-white w-full" data-node-id="538:3713">
          <div className="content-stretch flex flex-col gap-[5px] items-center leading-[normal] relative shrink-0" data-node-id="538:3714">
            <p className="font-['Lora:Regular'] relative shrink-0 text-[14px] w-[249px]" data-node-id="538:3715">
              READY TO BOOK?
            </p>
            <p className="font-['Playfair_Display:Regular'] relative shrink-0 text-[48px] whitespace-nowrap" data-node-id="538:3716">
              YOUR RESORT EXPERIENCE STARTS HERE
            </p>
          </div>
          <p className="font-['Lora:Regular'] leading-[25px] min-w-full relative shrink-0 text-[18px] w-[min-content]" data-node-id="538:3717">
            Choose your experience, select your date, and book the entire resort for your group.
          </p>
        </div>
        <a href="/booking" className="bg-white border border-solid border-white content-stretch flex items-center px-[64px] relative rounded-[4px] shrink-0 gvk-button-52 no-underline cursor-pointer shadow-md hover:shadow-lg transition-all group" data-node-id="538:3718">
          <p className="[word-break:break-word] font-['Lora:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[#20242b] group-hover:text-[#7c510a] whitespace-nowrap transition-colors" data-node-id="538:3719">
            PLAN YOUR VISIT →
          </p>
        </a>
      </div>
      <Footer className="absolute left-0 top-[3173px]" dataNodeId="538:3721" />
    </div>
  );
}
