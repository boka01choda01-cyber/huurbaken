/* Huurbaken — bilingual (NL/EN) switch, FAQ accordion, demo lead form */

const STRINGS = {
  en: {
    "meta.title": "Huurbaken — Sell your rented property, directly",
    "nav.how": "How it works",
    "nav.why": "Why Huurbaken",
    "nav.examples": "Examples",
    "nav.faq": "FAQ",
    "nav.cta": "Get my offer",
    "hero.eyebrow": "We buy rented homes & buildings",
    "hero.title": "Sell your rented property — <em>directly</em>, without the hassle.",
    "hero.sub": "Huurbaken buys rented homes and buildings straight from their owners. No viewings, no estate-agent fees, no waiting months. Share your details and get a fair, no-obligation offer within 48 hours.",
    "hero.cta1": "Get my free offer",
    "hero.cta2": "How it works",
    "hero.trust1": "Free valuation",
    "hero.trust2": "Offer within 48 hours",
    "hero.trust3": "Tenants can stay",
    "hero.badgeValue": "€485,000",
    "hero.badgeText": "Average offer for a rented family home — test data",
    "stats.1v": "48h",
    "stats.1l": "to your first offer",
    "stats.2v": "0%",
    "stats.2l": "estate-agent commission",
    "stats.3v": "100%",
    "stats.3l": "free & no obligation",
    "stats.4v": "21 days",
    "stats.4l": "from offer to payout, on average",
    "how.eyebrow": "Simple in three steps",
    "how.title": "From your details to your money — in three steps",
    "how.lead": "No listings, no open-house days, no chains. You stay in control at every step.",
    "how.s1t": "Share your details",
    "how.s1d": "Tell us about your property in about 2 minutes — address, type, rent and a few photos if you like.",
    "how.s2t": "Get a fair offer",
    "how.s2d": "We value your property and send you a personal, transparent offer within 48 hours — free and with no obligation.",
    "how.s3t": "Choose your date & get paid",
    "how.s3d": "You pick the completion date that suits you. We handle the paperwork and transfer the money on time.",
    "why.eyebrow": "Why owners choose us",
    "why.title": "Selling a rented property is different. We built Huurbaken for exactly that.",
    "why.lead": "A rented home is not an empty home. We buy it as it is — with tenants, contracts and all.",
    "why.c1t": "No viewings",
    "why.c1d": "No strangers walking through your tenants' home. We value the property from your details and documents.",
    "why.c2t": "Tenants can stay",
    "why.c2d": "Your tenants keep their home and their contract. Nothing changes for them — only the owner does.",
    "why.c3t": "No hidden costs",
    "why.c3d": "No estate-agent commission, no marketing fees, no surprises. The offer you accept is the amount you receive.",
    "why.c4t": "Fast completion",
    "why.c4d": "From offer to payout in as little as 21 days — or on a date you choose, if you prefer to wait.",
    "why.c5t": "We handle the paperwork",
    "why.c5d": "Contracts, notary appointments and tenant communication — our team takes care of it all for you.",
    "why.c6t": "Fair, transparent offer",
    "why.c6d": "We show you how we valued your property, so you can see exactly what your offer is based on.",
    "form.eyebrow": "Free & no obligation",
    "form.title": "Leave your details — we'll contact you with an offer",
    "form.lead": "Fill in the form and our team will call or email you within one working day with the next steps. Your details are only used to value your property.",
    "form.p1": "A personal offer within 48 hours",
    "form.p2": "No cost, no obligation to accept",
    "form.p3": "Your tenants are never disturbed",
    "form.fName": "Full name *",
    "form.fNamePh": "e.g. Anna Müller",
    "form.fPhone": "Phone *",
    "form.fPhonePh": "+49 …",
    "form.fEmail": "Email *",
    "form.fEmailPh": "you@example.de",
    "form.fAddress": "Property address *",
    "form.fAddressPh": "Street and house number",
    "form.fCity": "Postcode & city *",
    "form.fCityPh": "10115 Berlin",
    "form.fType": "Property type *",
    "form.fTypeChoose": "Choose…",
    "form.fTypeHouse": "House",
    "form.fTypeApt": "Apartment",
    "form.fTypeBuilding": "Apartment building",
    "form.fTypeOther": "Other",
    "form.fUnits": "Rented units",
    "form.fUnitsPh": "e.g. 4",
    "form.fRent": "Monthly rental income (€)",
    "form.fRentPh": "e.g. 2,400",
    "form.fRentHint": "Optional — it helps us value your property more accurately.",
    "form.fMsg": "Anything we should know? (optional)",
    "form.fMsgPh": "e.g. The roof was renewed in 2021.",
    "form.fConsent": "I agree that Huurbaken may contact me about selling my property. *",
    "form.submit": "Request my free offer",
    "form.note": "Demo form — no data is sent anywhere.",
    "form.okTitle": "Thank you! Your request is in.",
    "form.okText": "We'll contact you within one working day with your personal offer. (Demo: nothing was sent.)",
    "ex.eyebrow": "Recently purchased",
    "ex.title": "Properties we bought — owners, not listings",
    "ex.lead": "A few examples of what a direct sale can look like. All examples are test data.",
    "ex.1t": "Apartment building · Berlin",
    "ex.1d": "8 rented units, sold with tenants in place. The owner wanted a clean exit before retirement.",
    "ex.1tag": "Purchased in 19 days",
    "ex.2t": "Detached house · Hamburg",
    "ex.2d": "A rented family home the owner had held for 12 years. No viewings, no renovation needed.",
    "ex.2tag": "Purchased in 24 days",
    "ex.3t": "Terraced house · Munich",
    "ex.3d": "2 rented units in one house. The owner chose a completion date six months ahead.",
    "ex.3tag": "Purchased in 16 days",
    "faq.eyebrow": "Good to know",
    "faq.title": "Frequently asked questions",
    "faq.q1": "Do my tenants have to move out?",
    "faq.a1": "No. We buy the property with the tenants and their contracts in place. Tenants keep their home, their rent and their rights — the only thing that changes is the owner.",
    "faq.q2": "What does it cost me?",
    "faq.a2": "Nothing. The valuation and the offer are free, and there is no estate-agent commission. If you accept our offer, you receive exactly that amount (minus only the usual notary and tax costs, which we explain up front).",
    "faq.q3": "How quickly can I get paid?",
    "faq.a3": "Once you accept the offer, completion usually takes around 21 days. If you need more time — for example to arrange your next step — you choose the date and we work around it.",
    "faq.q4": "Do you buy properties all over Germany?",
    "faq.a4": "Yes — we buy rented homes and buildings throughout Germany, from city apartments to rural houses. Share your address and we will tell you within 48 hours whether we can make you an offer.",
    "faq.q5": "What if my property needs renovation?",
    "faq.a5": "That is no problem. We buy properties in any condition and take the renovation on ourselves. You never have to repair, paint or clear anything before selling.",
    "foot.about": "We buy rented homes and buildings directly from their owners — fairly, quickly and without hassle.",
    "foot.contact": "Contact",
    "foot.phone": "+49 30 000 0000 (test number)",
    "foot.address": "Musterstraße 12, 10115 Berlin, Germany",
    "foot.links": "Quick links",
    "foot.note": "Huurbaken is a fictional company created for the Marstark 24-Hour Build Challenge. All people, prices, addresses and examples on this site are test data."
  },
  nl: {
    "meta.title": "Huurbaken — Verkoop uw verhuurde woning, direct",
    "nav.how": "Zo werkt het",
    "nav.why": "Waarom Huurbaken",
    "nav.examples": "Voorbeelden",
    "nav.faq": "Veelgestelde vragen",
    "nav.cta": "Ontvang mijn bod",
    "hero.eyebrow": "Wij kopen verhuurde woningen & gebouwen",
    "hero.title": "Verkoop uw verhuurde woning — <em>direct</em>, zonder gedoe.",
    "hero.sub": "Huurbaken koopt verhuurde woningen en gebouwen direct van de eigenaar. Geen bezichtigingen, geen makelaarskosten, geen maanden wachten. Laat uw gegevens achter en ontvang binnen 48 uur een eerlijk, vrijblijvend bod.",
    "hero.cta1": "Ontvang mijn gratis bod",
    "hero.cta2": "Zo werkt het",
    "hero.trust1": "Gratis waardebepaling",
    "hero.trust2": "Bod binnen 48 uur",
    "hero.trust3": "Huurders mogen blijven",
    "hero.badgeValue": "€485.000",
    "hero.badgeText": "Gemiddeld bod voor een verhuurde gezinswoning — testgegevens",
    "stats.1v": "48 uur",
    "stats.1l": "tot uw eerste bod",
    "stats.2v": "0%",
    "stats.2l": "makelaarscourtage",
    "stats.3v": "100%",
    "stats.3l": "gratis & vrijblijvend",
    "stats.4v": "21 dagen",
    "stats.4l": "van bod tot uitbetaling, gemiddeld",
    "how.eyebrow": "Eenvoudig in drie stappen",
    "how.title": "Van uw gegevens tot uw geld — in drie stappen",
    "how.lead": "Geen advertenties, geen kijkdagen, geen ketens. U houdt bij elke stap de controle.",
    "how.s1t": "Laat uw gegevens achter",
    "how.s1d": "Vertel ons in ongeveer 2 minuten over uw woning — adres, type, huur en eventueel een paar foto's.",
    "how.s2t": "Ontvang een eerlijk bod",
    "how.s2d": "Wij waarderen uw woning en sturen u binnen 48 uur een persoonlijk, transparant bod — gratis en vrijblijvend.",
    "how.s3t": "Kies uw datum & ontvang uw geld",
    "how.s3d": "U kiest de opleverdatum die u uitkomt. Wij regelen het papierwerk en maken het geld op tijd over.",
    "why.eyebrow": "Waarom eigenaren voor ons kiezen",
    "why.title": "Een verhuurde woning verkopen is anders. Huurbaken is daar precies voor gebouwd.",
    "why.lead": "Een verhuurde woning is geen lege woning. Wij kopen hem zoals hij is — met huurders, contracten en al.",
    "why.c1t": "Geen bezichtigingen",
    "why.c1d": "Geen vreemden die door de woning van uw huurders lopen. Wij waarderen de woning op basis van uw gegevens en documenten.",
    "why.c2t": "Huurders mogen blijven",
    "why.c2d": "Uw huurders behouden hun woning en hun contract. Voor hen verandert er niets — alleen de eigenaar verandert.",
    "why.c3t": "Geen verborgen kosten",
    "why.c3d": "Geen makelaarscourtage, geen advertentiekosten, geen verrassingen. Het bod dat u accepteert, is het bedrag dat u ontvangt.",
    "why.c4t": "Snelle afhandeling",
    "why.c4d": "Van bod tot uitbetaling in slechts 21 dagen — of op een datum die u kiest, als u liever wacht.",
    "why.c5t": "Wij regelen het papierwerk",
    "why.c5d": "Contracten, notarisafspraken en communicatie met huurders — ons team regelt het allemaal voor u.",
    "why.c6t": "Eerlijk en transparant bod",
    "why.c6d": "Wij laten u zien hoe wij uw woning hebben gewaardeerd, zodat u precies ziet waarop uw bod is gebaseerd.",
    "form.eyebrow": "Gratis & vrijblijvend",
    "form.title": "Laat uw gegevens achter — wij nemen contact met u op met een bod",
    "form.lead": "Vul het formulier in en ons team belt of mailt u binnen één werkdag met de volgende stappen. Uw gegevens worden alleen gebruikt om uw woning te waarderen.",
    "form.p1": "Een persoonlijk bod binnen 48 uur",
    "form.p2": "Geen kosten, geen verplichting om te accepteren",
    "form.p3": "Uw huurders worden nooit gestoord",
    "form.fName": "Volledige naam *",
    "form.fNamePh": "bijv. Anna Müller",
    "form.fPhone": "Telefoon *",
    "form.fPhonePh": "+49 …",
    "form.fEmail": "E-mail *",
    "form.fEmailPh": "u@voorbeeld.de",
    "form.fAddress": "Adres van de woning *",
    "form.fAddressPh": "Straat en huisnummer",
    "form.fCity": "Postcode & plaats *",
    "form.fCityPh": "10115 Berlijn",
    "form.fType": "Type woning *",
    "form.fTypeChoose": "Kies…",
    "form.fTypeHouse": "Huis",
    "form.fTypeApt": "Appartement",
    "form.fTypeBuilding": "Appartementengebouw",
    "form.fTypeOther": "Anders",
    "form.fUnits": "Verhuurde eenheden",
    "form.fUnitsPh": "bijv. 4",
    "form.fRent": "Maandelijkse huurinkomsten (€)",
    "form.fRentPh": "bijv. 2.400",
    "form.fRentHint": "Optioneel — het helpt ons uw woning nauwkeuriger te waarderen.",
    "form.fMsg": "Is er iets dat wij moeten weten? (optioneel)",
    "form.fMsgPh": "bijv. Het dak is vernieuwd in 2021.",
    "form.fConsent": "Ik ga ermee akkoord dat Huurbaken contact met mij opneemt over de verkoop van mijn woning. *",
    "form.submit": "Vraag mijn gratis bod aan",
    "form.note": "Demoformulier — er worden geen gegevens verzonden.",
    "form.okTitle": "Bedankt! Uw aanvraag is binnen.",
    "form.okText": "Wij nemen binnen één werkdag contact met u op met uw persoonlijke bod. (Demo: er is niets verzonden.)",
    "ex.eyebrow": "Onlangs gekocht",
    "ex.title": "Woningen die wij kochten — eigenaren, geen advertenties",
    "ex.lead": "Een paar voorbeelden van hoe een directe verkoop eruit kan zien. Alle voorbeelden zijn testgegevens.",
    "ex.1t": "Appartementengebouw · Berlijn",
    "ex.1d": "8 verhuurde eenheden, verkocht met huurders erin. De eigenaar wilde vóór zijn pensioen een schone exit.",
    "ex.1tag": "Gekocht in 19 dagen",
    "ex.2t": "Vrijstaande woning · Hamburg",
    "ex.2d": "Een verhuurde gezinswoning die de eigenaar 12 jaar in bezit had. Geen bezichtigingen, geen renovatie nodig.",
    "ex.2tag": "Gekocht in 24 dagen",
    "ex.3t": "Rijwoning · München",
    "ex.3d": "2 verhuurde eenheden in één huis. De eigenaar koos een opleverdatum zes maanden later.",
    "ex.3tag": "Gekocht in 16 dagen",
    "faq.eyebrow": "Goed om te weten",
    "faq.title": "Veelgestelde vragen",
    "faq.q1": "Moeten mijn huurders verhuizen?",
    "faq.a1": "Nee. Wij kopen de woning met de huurders en hun contracten erin. Huurders behouden hun woning, hun huur en hun rechten — alleen de eigenaar verandert.",
    "faq.q2": "Wat kost het mij?",
    "faq.a2": "Niets. De waardebepaling en het bod zijn gratis en er is geen makelaarscourtage. Als u ons bod accepteert, ontvangt u precies dat bedrag (minus alleen de gebruikelijke notaris- en belastingkosten, die wij vooraf uitleggen).",
    "faq.q3": "Hoe snel kan ik mijn geld krijgen?",
    "faq.a3": "Zodra u het bod accepteert, duurt de afhandeling meestal ongeveer 21 dagen. Heeft u meer tijd nodig — bijvoorbeeld om uw volgende stap te regelen — dan kiest u de datum en werken wij daaromheen.",
    "faq.q4": "Kopen jullie in heel Duitsland?",
    "faq.a4": "Ja — wij kopen verhuurde woningen en gebouwen in heel Duitsland, van stadsappartementen tot landhuizen. Laat uw adres achter en wij vertellen u binnen 48 uur of wij u een bod kunnen doen.",
    "faq.q5": "Wat als mijn woning renovatie nodig heeft?",
    "faq.a5": "Dat is geen probleem. Wij kopen woningen in elke staat en nemen de renovatie zelf op ons. U hoeft vóór de verkoop niets te repareren, te schilderen of leeg te halen.",
    "foot.about": "Wij kopen verhuurde woningen en gebouwen direct van de eigenaar — eerlijk, snel en zonder gedoe.",
    "foot.contact": "Contact",
    "foot.phone": "+49 30 000 0000 (testnummer)",
    "foot.address": "Musterstraße 12, 10115 Berlijn, Duitsland",
    "foot.links": "Snelle links",
    "foot.note": "Huurbaken is een fictief bedrijf, gemaakt voor de Marstark 24-uurs bouwuitdaging. Alle personen, prijzen, adressen en voorbeelden op deze site zijn testgegevens."
  }
};

const DEFAULT_LANG = "en";
let currentLang = localStorage.getItem("huurbaken-lang") || DEFAULT_LANG;

function applyLang(lang) {
  currentLang = STRINGS[lang] ? lang : DEFAULT_LANG;
  localStorage.setItem("huurbaken-lang", currentLang);
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = STRINGS[currentLang][key];
    if (value !== undefined) el.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const key = el.getAttribute("data-i18n-ph");
    const value = STRINGS[currentLang][key];
    if (value !== undefined) el.setAttribute("placeholder", value);
  });
  const title = STRINGS[currentLang]["meta.title"];
  if (title) document.title = title;

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });
}

document.querySelectorAll(".lang-switch button").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

/* FAQ accordion */
document.querySelectorAll(".faq-item").forEach((item) => {
  const q = item.querySelector(".faq-q");
  q.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach((i) => i.classList.remove("open"));
    if (!isOpen) item.classList.add("open");
  });
});

/* Demo lead form: validate, then show success (no backend, no data leaves the page) */
const form = document.getElementById("leadForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  document.getElementById("formSuccess").classList.add("show");
  form.querySelector("button[type=submit]").textContent =
    currentLang === "nl" ? "Aanvraag verzonden ✓" : "Request sent ✓";
  document.getElementById("formSuccess").scrollIntoView({ behavior: "smooth", block: "center" });
});

applyLang(currentLang);

/* Motion: reveal on scroll, animated stat counters, header shadow */
const revealEls = document.querySelectorAll(".step, .why-card, .example-card, .faq-item, .stats-grid > div, .form-wrap > div, .lead-form");
revealEls.forEach((el) => el.classList.add("reveal"));
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
revealEls.forEach((el) => revealObserver.observe(el));

document.querySelectorAll(".stats-grid strong[data-target]").forEach((el) => {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || "";
  if (Number.isNaN(target) || target === 0) return;
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      counterObserver.disconnect();
      const start = performance.now(), duration = 1300;
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  counterObserver.observe(el);
});

const siteHeader = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });
