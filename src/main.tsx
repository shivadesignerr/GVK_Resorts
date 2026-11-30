import React from "react"
import ReactDOM from "react-dom/client"
import HomePage from "./App"
import ResortsPage from "./ResortsPage"
import ExperiencesPage from "./ExperiencesPage"
import FacilitiesPage from "./FacilitiesPage"
import PricingPage from "./PricingPage"

import ContactPage from "./ContactPage"
import GalleryPage from "./GalleryPage"
import FaqsPoliciesPage from "./FaqsPoliciesPage"
import BookingPage from "./BookingPage"
import MobileNav from "./MobileNav"
import Navbar from "./Navbar"
import FloatingContact from "./FloatingContact"
import "./index.css"
import { initSmoothScroll } from "./smoothScroll"

initSmoothScroll()

const pathname = window.location.pathname.replace(/\/+$/, "")
const isResortsRoute = pathname === "/resorts"
const isExperiencesRoute = pathname === "/experiences"
const isFacilitiesRoute = pathname === "/facilities"
const isPricingRoute = pathname === "/pricing"
const isGalleryRoute = pathname === "/gallery"
const isContactRoute = pathname === "/contact"
const isFaqRoute =
  pathname === "/faqs-policies" ||
  pathname === "/faq-policies" ||
  pathname === "/faqs" ||
  pathname === "/faq" ||
  pathname === "/policies"
const isBookingRoute =
  pathname === "/booking" ||
  pathname === "/book" ||
  pathname === "/book-now" ||
  pathname === "/plan-your-visit"
const isHomePage =
  !isResortsRoute &&
  !isExperiencesRoute &&
  !isFacilitiesRoute &&
  !isPricingRoute &&
  !isGalleryRoute &&
  !isContactRoute &&
  !isFaqRoute &&
  !isBookingRoute

document.body.classList.toggle("gvk-resorts-route", isResortsRoute)
document.body.classList.toggle("gvk-experiences-route", isExperiencesRoute)
document.body.classList.toggle("gvk-facilities-route", isFacilitiesRoute)
document.body.classList.toggle("gvk-pricing-route", isPricingRoute)
document.body.classList.toggle("gvk-gallery-route", isGalleryRoute)
document.body.classList.toggle("gvk-contact-route", isContactRoute)
document.body.classList.toggle("gvk-faqs-policies-route", isFaqRoute)
document.body.classList.toggle("gvk-booking-route", isBookingRoute)

const App = isBookingRoute
  ? BookingPage
  : isGalleryRoute
  ? GalleryPage
  : isResortsRoute
  ? ResortsPage
  : isExperiencesRoute
    ? ExperiencesPage
    : isFacilitiesRoute
      ? FacilitiesPage
      : isPricingRoute
        ? PricingPage
        : isContactRoute
          ? ContactPage
          : isFaqRoute
            ? FaqsPoliciesPage
            : HomePage

const appRoot = document.getElementById("root")!
const heroCopyNodeIds = isBookingRoute
  ? []
  : isGalleryRoute
  ? ["538:2201", "538:2202", "538:2203", "538:2204"]
  : isResortsRoute
  ? ["538:969", "538:972", "538:973"]
  : isExperiencesRoute
    ? ["538:1356", "538:1359", "538:1360"]
    : isFacilitiesRoute
      ? ["538:1814", "538:1817", "538:1818"]
      : isPricingRoute
        ? ["538:2808", "538:2811", "538:2812"]
        : isContactRoute
          ? ["538:3644", "538:3649"]
          : isFaqRoute
            ? []
            : ["538:804"]
const pageSectionNodeIds = isBookingRoute
  ? []
  : isGalleryRoute
  ? ["538:2210", "538:2240", "538:2250"]
  : isResortsRoute
  ? ["538:1105", "538:1127", "538:1132", "538:1133", "538:1171", "538:1196"]
  : isExperiencesRoute
    ? ["538:1492", "538:1803", "538:1648"]
    : isFacilitiesRoute
      ? ["538:2007", "538:2016"]
      : isPricingRoute
        ? ["538:2942", "538:2965", "538:2990", "538:3016", "538:3034", "538:3043"]
        : isContactRoute
          ? ["538:3665", "538:3712", "538:3721"]
          : isFaqRoute
            ? ["538:3290", "538:3300"]
            : [
              "538:242",
              "538:263",
              "538:270",
              "538:309",
              "538:362",
              "538:399",
              "538:439",
              "538:453",
              "538:513",
              "538:521",
            ]
const syncNavbarState = () => {
  const heroNodeId = isGalleryRoute
    ? "538:2172"
    : isResortsRoute
    ? "538:968"
    : isExperiencesRoute
      ? "538:1355"
      : isFacilitiesRoute
        ? "538:1813"
        : isPricingRoute
          ? "538:2807"
          : isContactRoute
            ? "538:3516"
            : isFaqRoute
              ? "538:3230"
              : "538:676"
  const hero = appRoot.querySelector<HTMLElement>(
    `[data-node-id="${heroNodeId}"]`,
  )
  if (!hero) return
  document.body.classList.toggle(
    "gvk-nav-scrolled",
    hero.getBoundingClientRect().bottom <= 96,
  )
}
const basePageHeight = isGalleryRoute
  ? 4408
  : isResortsRoute
  ? 3664
  : isExperiencesRoute
    ? 5742
    : isFacilitiesRoute
      ? 5842
      : isPricingRoute
        ? 4242
        : isContactRoute
          ? 3312
          : isFaqRoute
            ? 2400
            : 8674

const updateResponsiveState = () => {
  const windowWidth = document.documentElement.clientWidth || window.innerWidth
  const windowHeight = window.innerHeight || document.documentElement.clientHeight
  
  // Full-width edge-to-edge layout: natural scale = 1, elements fill screen seamlessly
  document.documentElement.style.setProperty("--gvk-scale", "1")

  const isMobile = windowWidth < 640
  const isTablet = windowWidth >= 640 && windowWidth < 1024
  const isLaptop = windowWidth >= 1024 && windowWidth < 1440
  const isDesktop = windowWidth >= 1440

  document.body.classList.toggle("gvk-device-mobile", isMobile)
  document.body.classList.toggle("gvk-device-tablet", isTablet)
  document.body.classList.toggle("gvk-device-laptop", isLaptop)
  document.body.classList.toggle("gvk-device-desktop", isDesktop)

  const calculatedHeight = basePageHeight

  if (isBookingRoute) {
    const pageEl = appRoot.querySelector<HTMLElement>(".booking-page")
    const h = pageEl && pageEl.offsetHeight > 400 ? `${pageEl.offsetHeight}px` : "auto"
    document.documentElement.style.setProperty("--gvk-page-height", h)
  } else if (isGalleryRoute || isFaqRoute) {
    const pageEl = appRoot.querySelector<HTMLElement>(".gallery-page, .faqs-policies-page")
    if (pageEl && pageEl.offsetHeight > 500) {
      document.documentElement.style.setProperty("--gvk-page-height", `${pageEl.offsetHeight}px`)
    } else {
      document.documentElement.style.setProperty("--gvk-page-height", `${calculatedHeight}px`)
    }
  } else {
    document.documentElement.style.setProperty("--gvk-page-height", `${calculatedHeight}px`)
  }

  syncNavbarState()
}

let navSyncPending = false
const throttledSyncNavbar = () => {
  if (navSyncPending) return
  navSyncPending = true
  requestAnimationFrame(() => {
    navSyncPending = false
    syncNavbarState()
  })
}
window.addEventListener("scroll", throttledSyncNavbar, { passive: true })
window.addEventListener("resize", updateResponsiveState, { passive: true })
window.addEventListener("orientationchange", updateResponsiveState, {
  passive: true,
})
updateResponsiveState()
if ("IntersectionObserver" in window) {
  const isHeroElement = (element: HTMLElement): boolean => {
    const nodeId = element.dataset.nodeId || ""
    if (
      element.tagName === "HEADER" ||
      element.tagName === "MAIN" ||
      element.classList.contains("booking-page") ||
      nodeId === "538:3876" ||
      element.id === "pricing" ||
      nodeId === "538:2941" ||
      element.id === "experiences" ||
      nodeId === "538:1497" ||
      element.id === "facilities" ||
      nodeId === "538:1950" ||
      element.classList.contains("gvk-navbar-wrapper") ||
      element.classList.contains("gvk-mobile-ui") ||
      element.id === "mobile-nav-root" ||
      element.id === "floating-contact-root" ||
      element.classList.contains("home-marquee-window") ||
      element.classList.contains("resort-marquee") ||
      nodeId === "546:281" ||
      nodeId === "538:676" ||
      nodeId === "538:804" ||
      nodeId === "538:968" ||
      nodeId === "538:978" ||
      nodeId === "538:1355" ||
      nodeId === "538:1365" ||
      nodeId === "538:1813" ||
      nodeId === "538:1823" ||
      nodeId === "538:2807" ||
      nodeId === "538:2814" ||
      nodeId === "538:3516" ||
      nodeId === "538:3517" ||
      nodeId === "538:2171" ||
      nodeId === "538:2172" ||
      nodeId === "538:2175" ||
      nodeId === "538:2200" ||
      nodeId === "538:3198" ||
      nodeId === "538:3199" ||
      nodeId === "538:3230"
    ) {
      return true
    }
    return false
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0
      // When at top of page on initial load, do not auto-reveal sections below the hero
      if (scrollY <= 40) return

      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const target = entry.target as HTMLElement
        target.classList.add("gvk-motion-visible")
        revealObserver.unobserve(target)
      }
    },
    { threshold: [0, 0.05], rootMargin: "0px 0px -40px 0px" },
  )

  const observedSections = new WeakSet<HTMLElement>()
  const observedDirectionalParts = new WeakSet<HTMLElement>()

  const observeAfterStartingPaint = (
    element: HTMLElement,
    observed: WeakSet<HTMLElement>,
  ) => {
    if (observed.has(element)) return
    observed.add(element)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (element.isConnected) revealObserver.observe(element)
      }),
    )
  }

  const observeSection = (element: HTMLElement, index: number) => {
    if (isHeroElement(element)) return

    if (!element.classList.contains("gvk-motion-pending")) {
      element.classList.add("gvk-motion-pending")
      element.style.setProperty(
        "--gvk-motion-delay",
        `${Math.min((index % 3) * 60, 180)}ms`,
      )
    }
    observeAfterStartingPaint(element, observedSections)
  }

  const observeGalleryCards = () => {
    if (!isGalleryRoute) return
    const page = appRoot.firstElementChild as HTMLElement | null
    if (!page) return
    const galleryCards = page.querySelectorAll<HTMLElement>(
      "[data-gallery-card], [data-node-id^='538:222']",
    )
    galleryCards.forEach((card, index) => {
      if (card.dataset.nodeId === "538:2220") return
      if (card.classList.contains("gvk-motion-pending")) return
      card.classList.add("gvk-motion-pending", "gvk-gallery-card-reveal")
      card.style.setProperty("--gvk-motion-delay", `${(index % 3) * 75}ms`)
      observeAfterStartingPaint(card, observedSections)
    })
  }

  const checkVisibleElements = () => {
    if (isGalleryRoute) {
      observeGalleryCards()
    }
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0
    const vh = window.innerHeight || document.documentElement.clientHeight
    const scrollHeight =
      document.documentElement.scrollHeight || document.body.scrollHeight || 0
    const isAtTop = scrollY <= 40
    const isNearBottom = scrollY + vh >= scrollHeight - 60

    // When the user first lands at the top of the page, ONLY the hero section is visible!
    // Sections below the fold stay pending in 3D perspective until scrolled.
    if (isAtTop) {
      return
    }

    const pendingElements = document.querySelectorAll<HTMLElement>(
      ".gvk-motion-pending:not(.gvk-motion-visible)",
    )
    pendingElements.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (
        (rect.top <= vh * 0.92 && rect.bottom >= -60) ||
        isNearBottom
      ) {
        el.classList.add("gvk-motion-visible")
        revealObserver.unobserve(el)
      }
    })

    const pendingDirectional = document.querySelectorAll<HTMLElement>(
      ".gvk-directional-motion-part:not(.gvk-motion-visible)",
    )
    pendingDirectional.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (
        (rect.top <= vh * 0.92 && rect.bottom >= -60) ||
        isNearBottom
      ) {
        el.classList.add("gvk-motion-visible")
        revealObserver.unobserve(el)
      }
    })
  }

  let scrollCheckPending = false
  const throttledCheckVisibleElements = () => {
    if (scrollCheckPending) return
    scrollCheckPending = true
    requestAnimationFrame(() => {
      scrollCheckPending = false
      checkVisibleElements()
    })
  }

  window.addEventListener("scroll", throttledCheckVisibleElements, { passive: true })
  window.addEventListener("resize", throttledCheckVisibleElements, { passive: true })

  const observeCard = (
    card: HTMLElement,
    index: number,
    cardClass: string = "gvk-card-reveal"
  ) => {
    if (card.classList.contains("gvk-motion-pending")) return;
    card.classList.add("gvk-motion-pending", cardClass);
    card.style.setProperty("--gvk-motion-delay", `${(index % 4) * 85}ms`);
    observeAfterStartingPaint(card, observedSections);
  };

  const revealPageSections = () => {
    const page = appRoot.firstElementChild as HTMLElement | null;
    if (!page) return;
    syncNavbarState();

    if (isBookingRoute) {
      // Booking page: main booking card is immediately visible as hero content.
      // Observe footer for 3D scroll reveal.
      page.querySelectorAll<HTMLElement>("footer, .gvk-footer").forEach((f) => {
        observeSection(f, 99);
      });
      return;
    }

    // 1. Observe all direct child sections below the hero
    let sectionIdx = 0;
    Array.from(page.children).forEach((child) => {
      if (!(child instanceof HTMLElement)) return;
      if (isHeroElement(child)) return;
      observeSection(child, sectionIdx++);
    });

    // 2. Observe footers across all pages
    page.querySelectorAll<HTMLElement>("footer, .gvk-footer, [data-node-id='538:521'], [data-node-id='538:1196'], [data-node-id='538:2250']").forEach((f) => {
      observeSection(f, 99);
    });

    // 3. Directional 3D reveals for Experiences and Facilities rows
    const revealDirectionalRows = (listSelector: string) => {
      const list = page.querySelector<HTMLElement>(listSelector);
      list
        ?.querySelectorAll<HTMLElement>(":scope > div")
        .forEach((row, rowIndex) => {
          const rowParts = Array.from(row.children).filter(
            (child): child is HTMLElement => child instanceof HTMLElement,
          );
          const imagePart = rowParts.find(
            (part) => part.querySelector("img") || part.tagName === "IMG",
          );
          const textPart = rowParts.find((part) => part !== imagePart);
          if (!imagePart || !textPart) return;
          const imageIsRight = rowParts.indexOf(imagePart) > rowParts.indexOf(textPart);
          const registerPart = (
            part: HTMLElement,
            entersFrom: "left" | "right",
          ) => {
            part.classList.add(
              "gvk-directional-motion-part",
              entersFrom === "left"
                ? "gvk-direction-from-left"
                : "gvk-direction-from-right",
            );
            part.style.setProperty(
              "--gvk-direction-delay",
              Math.min(rowIndex * 45, 180) + "ms",
            );
            observeAfterStartingPaint(part, observedDirectionalParts);
          };
          registerPart(imagePart, imageIsRight ? "right" : "left");
          registerPart(textPart, imageIsRight ? "left" : "right");
        });
    };
    if (isExperiencesRoute) revealDirectionalRows("#experiences");
    if (isFacilitiesRoute) revealDirectionalRows("#facilities");

    // 4. Gallery Route: filter bar, photo grid container, individual cards, pre-footer CTA
    if (isGalleryRoute) {
      page.querySelectorAll<HTMLElement>("[data-node-id='538:2210'], [data-node-id='538:2220'], [data-node-id='538:2240']").forEach((el, idx) => {
        observeSection(el, idx);
      });
      observeGalleryCards();
    }

    // 5. Pricing Route: all package cards
    if (isPricingRoute) {
      [
        "538:2942",
        "538:2965",
        "538:2990",
        "538:3016",
        "538:3034"
      ].forEach((nodeId, index) => {
        const card = page.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`);
        if (card) observeCard(card, index, "gvk-pricing-card");
      });
    }

    // 6. Contact Route: sections below the hero (form & map) reveal on scroll in 3D
    if (isContactRoute) {
      const formSection = page.querySelector<HTMLElement>('[data-node-id="538:3665"]');
      if (formSection) observeSection(formSection, 1);
      const mapSection = page.querySelector<HTMLElement>('[data-node-id="538:3712"]');
      if (mapSection) observeSection(mapSection, 2);
    }

    // 7. Resorts Route: suite cards and features
    if (isResortsRoute) {
      page.querySelectorAll<HTMLElement>("[data-node-id='538:1127'] > div, [data-node-id='538:1132'] > div").forEach((card, idx) => {
        observeCard(card, idx, "gvk-card-reveal");
      });
    }

    // 8. FAQs & Policies Route: category accordions
    if (isFaqRoute) {
      page.querySelectorAll<HTMLElement>("[data-node-id='538:3290'] > div, [data-node-id='538:3300'] > div").forEach((card, idx) => {
        observeCard(card, idx, "gvk-card-reveal");
      });
    }

    // 9. Explicitly observe any sections registered in pageSectionNodeIds
    pageSectionNodeIds.forEach((nodeId, index) => {
      const section = page.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`);
      if (section) observeSection(section, 20 + index);
    });

    // 10. Homepage cascading cards (differentiator cards, amenities, experiences, facilities, reviews)
    if (isHomePage) {
      // 4 cards in "WHAT MAKES GVK DIFFERENT"
      [
        "538:247",
        "538:251",
        "538:255",
        "538:259"
      ].forEach((nodeId, index) => {
        const card = page.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`);
        if (card) observeCard(card, index, "gvk-card-reveal");
      });

      // 6 amenity cards
      [
        "538:279",
        "538:284",
        "538:289",
        "538:295",
        "538:300",
        "538:305"
      ].forEach((nodeId, index) => {
        const card = page.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`);
        if (card) observeCard(card, index, "gvk-amenity-card");
      });

      // 6 experience cards
      [
        "538:319",
        "538:326",
        "538:333",
        "538:341",
        "538:348",
        "538:355"
      ].forEach((nodeId, index) => {
        const card = page.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`);
        if (card) observeCard(card, index, "gvk-experience-card");
      });

      // 4 facility preview cards
      [
        "538:370",
        "538:377",
        "538:384",
        "538:391"
      ].forEach((nodeId, index) => {
        const card = page.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`);
        if (card) observeCard(card, index, "gvk-facility-card");
      });

      // 6 guest review cards
      const heading = page.querySelector<HTMLElement>('[data-node-id="538:433"]');
      const strip = page.querySelector<HTMLElement>('[data-node-id="538:815"]');
      if (heading) observeSection(heading, 1);
      if (strip) observeSection(strip, 2);
      [
        "538:817",
        "538:823",
        "538:829",
        "538:836",
        "538:842",
        "538:848",
      ].forEach((nodeId, index) => {
        const card = page.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`);
        if (card) observeCard(card, index, "gvk-home-guest-card");
      });
    }

    // Only run initial visibility check if user has already scrolled down
    const initialScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    if (initialScrollY > 40) {
      requestAnimationFrame(checkVisibleElements);
      window.setTimeout(checkVisibleElements, 120);
    }
  };

  const sectionMountObserver = new MutationObserver(revealPageSections)
  sectionMountObserver.observe(appRoot, { childList: true })
  requestAnimationFrame(revealPageSections)
  window.addEventListener(
    "pagehide",
    () => {
      revealObserver.disconnect()
      sectionMountObserver.disconnect()
    },
    { once: true },
  )
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

const mobileRootEl = document.createElement("div")
mobileRootEl.id = "mobile-nav-root"
document.body.appendChild(mobileRootEl)

ReactDOM.createRoot(mobileRootEl).render(
  <React.StrictMode>
    <MobileNav />
  </React.StrictMode>,
)

const floatingRootEl = document.createElement("div")
floatingRootEl.id = "floating-contact-root"
document.body.appendChild(floatingRootEl)

ReactDOM.createRoot(floatingRootEl).render(
  <React.StrictMode>
    <FloatingContact />
  </React.StrictMode>,
)
