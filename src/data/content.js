const localized = Symbol("localized");
const text = (my, en) => ({ [localized]: true, my, en });

// Use the client's display name as the filename, e.g. "KHIT Silk & Fabrics.jpg".
const additionalLogos = import.meta.glob("../assets/client-logos/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  query: "?url",
  import: "default",
});

const messages = {
  ui: {
    contact: {
      required: text("ကျေးဇူးပြု၍ လိုအပ်သော အချက်အလက်များ အားလုံး ဖြည့်စွက်ပေးပါရန်။", "Please fill in all the required fields."),
      sent: text("အချက်အလက်များ ပေးပို့ခြင်း အောင်မြင်ပါသည်။", "Your message was sent successfully."),
      failed: text("အချက်အလက် ပေးပို့ရာတွင် အဆင်မပြေမှု ရှိနေပါသည်။", "We couldn't send your message. Please try again."),
      name: text("လုပ်ငန်းရှင် နာမည်", "Your name"),
      namePlaceholder: text("နာမည်", "Name"),
      phone: text("ဆက်သွယ်ရန် ဖုန်းနံပါတ်", "Contact phone number"),
      phonePlaceholder: text("ဖုန်းနံပါတ်", "Phone number"),
      service: text("စိတ်ဝင်စားတဲ့ Service အမျိုးအစား", "Service you're interested in"),
      selectService: text("အမျိုးအစား ရွေးချယ်မယ်", "Choose a service"),
      details: text("ဆွေးနွေးလိုတဲ့ အကြောင်းအရာ", "What would you like to discuss?"),
      detailsPlaceholder: text("ဆွေးနွေးလိုတဲ့ အကြောင်းအရာနဲ့ ပတ်သက်ပြီး အကြမ်းဖျင်းရေးခဲ့လို့ရပါတယ်", "Briefly tell us what you'd like to discuss."),
      submit: text("ဆက်သွယ်ဖို့ အချက်အလက်တွေ ထားခဲ့မယ်", "Send Your Message"),
      sending: text("ပေးပို့နေပါသည်...", "Sending…"),
      followUp: text("အိုတက်စ်အနေနဲ့ Contact Form တင်ထားသော လုပ်ငန်းရှင်များကို အမြန်ဆုံး ပြန်လည် ဆက်သွယ်ပေးပါမယ်", "We'll get back to you as soon as possible."),
      heading: text("ဆက်သွယ်မေးမြန်းလို့ရပါတယ်", "Get in touch"),
      description: text("လုပ်ငန်းရှင်တွေအနေနဲ့ မိမိရဲ့ လုပ်ငန်းကိုရဲ့ အခက်အခဲတွေကို နည်းပညာနဲ့ ဖြေရှင်းဖို့အတွက် အိုတက်စ်မှာ ရုံးချိန်အတွင်း ဆက်သွယ်စုံစမ်းလို့ရပါတယ်", "Contact OTAS during office hours to discuss how technology can help your business."),
      hours: text("ရုံးချိန်: မနက် 9:30 – ညနေ 5:00", "Office hours: 9:30 AM–5:00 PM"),
      phoneLabel: text("ဖုန်းနံပါတ်", "Phone number"),
      website: text("လုပ်ငန်းမိတ်ဆက် ဝက်ဘ်ဆိုက်", "Business Portfolio Website"),
      email: text("လုပ်ငန်းသုံး အီးမေးလ်", "Business Email"),
      ai: text("AI ဖြင့် အလိုအလျောက် လုပ်ဆောင်ခြင်း", "AI Agent Automation"),
      pos: text("အရောင်းစီမံရေးစနစ် (POS)", "POS System"),
      software: text("စိတ်ကြိုက် ဆော့ဖ်ဝဲ", "Custom Software"),
    },
    projects: {
      badge: text("ပရောဂျက်များ", "Projects"),
      heading: text("အိုတက်စ်မှ ဖန်တီးပေးထားတဲ့ ပရောဂျက်များ", "Projects Built by OTAS"),
      description: text("ကျွန်တော်တို့ဖန်တီးပေးထားတဲ့ ပရောဂျက်တွေကို ကြည့်ရှုနိုင်ပါတယ်", "Explore some of the projects we've built."),
      viewMore: text("ပိုမိုကြည့်ရန်", "View More"),
    },
    services: {
      benefits: text("ဒီ Service ကိုအပ်နှံလိုက်ရုံနဲ့", "What You Get"),
    },
    blogList: {
      loadFailed: text("ဆောင်းပါးများ ရယူရာတွင် အခက်အခဲရှိနေပါသည်။ ကျေးဇူးပြု၍ ပြန်လည်ကြိုးစားပေးပါ။", "We couldn't load the articles. Please try again."),
      description: text("စီးပွားရေးလုပ်ငန်းများအတွက် ခေတ်မီနည်းပညာ၊ AI Solutions နှင့် Software Development ဆိုင်ရာ အသုံးဝင်သော ဗဟုသုတများကို မျှဝေပေးထားပါသည်။", "Practical insights on technology, AI solutions, and software development for businesses."),
      searchPlaceholder: text("ဆောင်းပါး ခေါင်းစဉ် သို့မဟုတ် အကြောင်းအရာ ရှာဖွေပါ...", "Search article titles or content…"),
      search: text("ရှာမည်", "Search"),
      all: text("အားလုံး (All)", "All"),
      sort: text("စီစဉ်ရန်", "Sort by"),
      latest: text("နောက်ဆုံးရ (Latest)", "Latest"),
      popular: text("လူကြိုက်များ (Popular)", "Most Popular"),
      oldest: text("အရင်ဆုံး (Oldest)", "Oldest"),
      error: text("ဆောင်းပါးများ ရယူရာတွင် ချို့ယွင်းချက်ဖြစ်ပေါ်နေပါသည်", "Unable to Load Articles"),
      retry: text("ပြန်လည်ကြိုးစားမည်", "Try Again"),
      empty: text("ဆောင်းပါး မတွေ့ရှိပါ", "No Articles Found"),
      emptyDescription: text("ရှာဖွေထားသော စကားလုံး သို့မဟုတ် ကဏ္ဍအတွက် ဆောင်းပါးများ မရှိသေးပါ။", "There are no articles for this search or category."),
      reset: text("အားလုံးကို ပြန်ပြပါ", "Show All Articles"),
      readMore: text("ဆက်ဖတ်ရန်", "Read More"),
      previous: text("ရှေ့သို့", "Previous"),
      next: text("နောက်သို့", "Next"),
      badge: text("အိုတက်စ်၏ ဗဟုသုတနှင့် ဆောင်းပါးများ", "OTAS Insights & Articles"),
      heading: text("ဗဟုသုတ နှင့် နည်းပညာ", "Technology"),
      headingAccent: text("ဆောင်းပါးများ", "Insights"),
      clearSearch: text("ရှာဖွေမှု ရှင်းရန်", "Clear search"),
      clearTag: text("တဂ် စစ်ထုတ်မှု ဖယ်ရှားရန်", "Clear tag filter"),
      tag: text("တဂ်", "Tag"),
      readTime: text("မိနစ်ဖတ်ရန်", "min read"),
      views: text("ကြိမ် ဖတ်ရှုပြီး", "views"),
      view: text("ကြိမ် ဖတ်ရှုပြီး", "view"),
      author: text("အိုတက်စ်အဖွဲ့", "OTAS Team"),
    },
    blogDetail: {
      notFound: text("ဆောင်းပါး ရှာမတွေ့ပါ", "Article Not Found"),
      loadFailed: text("ဆောင်းပါး အချက်အလက်များ ရယူရာတွင် ချို့ယွင်းချက်ရှိနေပါသည်။", "We couldn't load this article. Please try again."),
      copySuccess: text("Link ကို Copy ကူးယူပြီးပါပြီ!", "Link copied!"),
      missing: text("ဤဆောင်းပါးကို ရှာမတွေ့နိုင်ပါ သို့မဟုတ် ဖယ်ရှားလိုက်ပါပြီ။", "This article could not be found or may have been removed."),
      back: text("ဆောင်းပါးများ စာမျက်နှာသို့ ပြန်သွားမည်", "Back to Articles"),
      backAll: text("ဆောင်းပါးများ အားလုံးသို့ ပြန်သွားရန်", "Back to All Articles"),
      readTime: text("မိနစ်ဖတ်ရန်", "min read"),
      views: text("ကြိမ် ဖတ်ရှုပြီး", "views"),
      noContent: text("ဆောင်းပါး အကြောင်းအရာ မရှိသေးပါ။", "No article content is available yet."),
      share: text("ဤဆောင်းပါးကို မျှဝေရန်", "Share this article"),
      backList: text("ဆောင်းပါးများ စာရင်းသို့ ပြန်သွားမည်", "Back to the Article List"),
      tag: text("တဂ်များ", "Tags"),
      copied: text("ကူးယူပြီးပါပြီ", "Copied!"),
      copy: text("လင့်ခ် ကူးယူရန်", "Copy Link"),
      facebook: text("Facebook တွင် မျှဝေရန်", "Share on Facebook"),
      twitter: text("X (Twitter) တွင် မျှဝေရန်", "Share on X (Twitter)"),
      linkedin: text("LinkedIn တွင် မျှဝေရန်", "Share on LinkedIn"),
      telegram: text("Telegram တွင် မျှဝေရန်", "Share on Telegram"),
      view: text("ကြိမ် ဖတ်ရှုပြီး", "view"),
    },
    nav: {
      openMenu: text("မီနူးဖွင့်ရန်", "Open menu"),
      closeMenu: text("မီနူးပိတ်ရန်", "Close menu"),
    },
    testimonials: {
      previous: text("ယခင် သုံးသပ်ချက်", "Previous testimonial"),
      next: text("နောက် သုံးသပ်ချက်", "Next testimonial"),
    },
    clients: {
      highlight: text("အိုတက်စ်အနေနဲ့ ၅ နှစ်တာ ကာလအတွင်း မတူညီတဲ့ စီးပွားရေး အမျိုးအစား ၆ မျိုးထဲမှ လုပ်ငန်းပေါင်း ၄၀ ကျော်ရဲ့ အခက်အခဲတွေကို တာဝန်ယူ ကူညီဖြေရှင်းပေးနိုင်ခဲ့ပါတယ်", "Over five years, OTAS has helped more than 40 businesses across six industries solve their challenges."),
    },
    seo: {
      description: text("OTAS Tech Solutions - မြန်မာနိုင်ငံရှိ လုပ်ငန်းရှင်များအတွက် AI Agent Automation၊ Custom Software Development၊ Business Website နှင့် Branding နည်းပညာဝန်ဆောင်မှုများ။", "OTAS Tech Solutions helps businesses in Myanmar with AI automation, custom software, business websites, and branding."),
      aboutTitle: text("အိုတက်စ်အကြောင်း", "About Us"),
      aboutDescription: text("OTAS Tech Solutions သည် ရန်ကုန်မြို့အခြေစိုက် နည်းပညာကုမ္ပဏီဖြစ်ပြီး မြန်မာလုပ်ငန်းရှင်များအတွက် AI Agent Automation၊ Custom Software နှင့် Business Website များကို ၅ နှစ်ကျော် လက်တွဲဆောင်ရွက်ပေးနေပါသည်။", "Based in Yangon, OTAS Tech Solutions has worked with businesses in Myanmar for over five years, delivering AI automation, custom software, and business websites."),
    },
  },
  nav: {
    logo: "/images/otas-logo.png",
    links: [
      { label: text("OTAS အကြောင်း", "About OTAS"), href: "/about" },
      { label: text("ရနိုင်တဲ့ Service များ", "Our Services"), href: "/services" },
      // { label: "ပ‌ရောဂျက်များ", href: "/projects" },
      { label: text("လုပ်ငန်းများ", "Clients"), href: "/clients" },
      // { label: "ဆောင်းပါးများ", href: "/blog" },
      // { label: "ဆက်သွယ်ဆွေးနွေးမယ်", href: "/contact" },
    ],
    cta: text("အသေးစိတ် ဆွေးနွေးမယ်", "Let's Talk"),
    language: {
      label: text("ဘာသာစကား", "Language"),
    },
  },
  hero: {
    title:
      text("လုပ်ငန်းရှင်တွေရဲ့ အခက်အခဲတွေကို \nနည်းပညာနဲ့ ဖြေရှင်းပေးမဲ့ အိုတက်စ်", "OTAS solves business challenges with technology"),
    backgroundImage: "/images/HeroBanner.png",
    cta1: text("ဆက်သွယ်ဆွေးနွေးမယ်", "Talk to Us"),
    cta2: text("ရက်ချိန်းယူမယ်", "Book a Consultation"),
  },
  services: {
    badge: text("ရနိုင်တဲ့ Service များ", "Our Services"),
    description:
      text("အိုတက်စ် အနေနဲ့ လုပ်ငန်းရှင်တွေရဲ့ ကြုံတွေ့နေရတဲ့ အခက်အခဲတွေကို သေသေချာချာ ဆွေးနွေးတိုင်ပင် အဖြေရှာပြီး အကောင်းမွန်ဆုံး ရလဒ်များရရှိအောင် ကူညီပေးနေပါတယ်", "We work with business owners to understand their challenges and find practical solutions that deliver results."),
    items: [
      {
        id: 1,
        slug: "ai-agent",
        title: text("အလိုအလျောက် လုပ်ဆောင်ပေးသော AI Agent များ", "AI Agents for Automation"),
        description:
          text("လုပ်ငန်းတွေကို အလိုအလျောက် လုပ်ဆောင်ပေးနိုင်တဲ့ AI Agents များ", "AI agents that automate everyday business tasks."),
        icon: "bot",
      },
      {
        id: 2,
        slug: "customize-software",
        title: text("လုပ်ငန်းအတွက် စိတ်ကြိုက် ဆော့ဖ်ဝဲ", "Custom Software for Business"),
        description:
          text("လုပ်ငန်းရဲ့ အခက်အခဲတွေကို ဖြေရှင်းပေးနိုင်တဲ့ Customize Software များ", "Custom software built to solve your business challenges."),
        icon: "code",
      },
      {
        id: 3,
        slug: "business-email",
        title: text("လုပ်ငန်းသုံး အီးမေးလ်", "Business Email for Your Brand"),
        description:
          text("လုပ်ငန်းရဲ့ Brand Identity ကို ပိုခိုင်မာစေတဲ့ Business Email များ", "Professional email that strengthens your brand identity."),
        icon: "mail",
      },
      {
        id: 4,
        slug: "business-website",
        title: text("လုပ်ငန်းမိတ်ဆက် ဝက်ဘ်ဆိုက်", "Business Websites for Your Brand"),
        description:
          text("လုပ်ငန်းရဲ့ Brand Identity ကို ပိုခိုင်မာစေပြီး Customer တွေရဲ့ ယုံကြည်မှုတိုးစေတဲ့ Business Website များ", "Business websites that strengthen your brand and build customer trust."),
        icon: "globe",
      },
    ],
  },
  caseStudies: {
    title: text("အိုတက်စ်မှ ဖန်တီးပေးထားတဲ့ ပရောဂျက်အချို့", "Projects Built by OTAS"),
    items: [
      {
        id: 1,
        company: "UEDC Myanmar",
        logo: "/images/logo4.png",
        description:
          text("အလိုအလျောက် အော်ဒါကောက်ပြီး အလွယ်တကူ စီမံခန့်ခွဲနိုင်တဲ့ Software", "Software that captures orders automatically and makes them easy to manage."),
        image: "/images/caseone.png",
        //         accentColor: "#05C5C5",
      },
      {
        id: 2,
        company: "International Focus Myanmar",
        logo: "/images/logo (3).png",
        description:
          text("လုပ်ငန်းလည်ပတ်မှု ပိုမိုလွယ်ကူမြန်ဆန်အောင်ပြုလုပ်ပြီး အချက်အလက်များကို စနစ်တကျ သိမ်းဆည်း ခန့်ခွဲပေးသော Software", "Software that streamlines operations and keeps information organized."),
        image: "/images/casethree.png",
        accentColor: "#N2E8DZ",
      },
      {
        id: 3,
        company: "Live Code Myanmar",
        logo: "/images/logo (1).png",
        description:
          text("Live Sale မှ အော်ဒါကို အလိုလျောက်ကောက်ခံပေးပြီး Live Saleတစ်ခုလုံးကို စီမံခန့်ခွဲပေးတဲ့ Automation Software", "Automation software that captures orders and manages the entire live-selling process."),
        image: "/images/casefour.png",
        //         accentColor: "#FF5A5F",
      },
      {
        id: 4,
        company: "OK GROUP OF COMPAINES",
        logo: "/images/logo (2).png",
        description:
          text("လုပ်ငန်းရဲ့ Brand Identity ကို ပိုခိုင်မာစေပြီး Customer တွေရဲ့ ယုံကြည်မှုတိုးစေတဲ့ Business Website နှင့် Dash Board", "A business website and dashboard that strengthen brand identity and build customer trust."),
        image: "/images/casetwo.png",
        //         accentColor: "#034D7E",
      },
    ],
  },
  cta: {
    title: text("လုပ်ငန်းတွေရဲ့ အခက်အခဲတွေအတွက် အိုတက်စ် ရဲ့ အဖြေများ", "OTAS Solutions for Your Business"),
    cards: [
      {
        id: 1,
        title:
          text("လုပ်ငန်းရှင်တွေကို စျေးကူရောင်းပေးမဲ့ အိုတက်စ်ရဲ့ အေအိုင် အရောင်း ဝန်ထမ်း", "Put an OTAS AI sales assistant to work for your business."),
        cta1: text("Auto Shop စမ်းသုံးကြည့်မယ်", "Try Auto Shop"),
        cta1Link: "https://autoshopmm.com",
        cta2: text("ဆက်သွယ်ဆွေးနွေးမယ်", "Talk to Us"),
        cta2Link: "https://www.facebook.com/autoshopmm",
        image: "/images/Group-1.png",
        variant: "primary",
      },
      {
        id: 2,
        title: text("ဝန်ထမ်းနည်းနည်း ဘတ်ဂျတ်နည်းနည်းနဲ့ ဖွင့်နိုင်တဲ့ Online ဆိုင်ခွဲ Auto Shop", "Launch an Auto Shop online storefront with a small team and a modest budget."),
        cta1: text("Auto Shop စမ်းသုံးကြည့်မယ်", "Try Auto Shop"),
        cta1Link: "https://autoshopmm.com",
        cta2: text("ဆက်သွယ်ဆွေးနွေးမယ်", "Talk to Us"),
        cta2Link: "https://www.facebook.com/autoshopmm",
        image: "/images/image-6.png",
        variant: "secondary",
      },
    ],
  },
  clientsLogo: {
    title: text("အိုတက်စ် နှင့် လက်တွဲထားသော လုပ်ငန်းများ", "Businesses That Work With OTAS"),
    viewAll: text("လုပ်ငန်း အားလုံးကို ကြည့်မယ်", "View All Clients"),
    items: [
      { id: 1, name: "UEDC Myanmar", logo: "/images/clientlogo/clientLogo (1).svg" },
      {
        id: 2,
        name: "Suzuki Mega 6 Car showroom",
        logo: "/images/clientlogo/clientLogo (2).svg",
      },
      { id: 3, name: "Live Code Myanmar", logo: "/images/live-code-logo.svg" },
      {
        id: 4,
        name: "International Focus",
        logo: "/images/clientlogo/clientLogo (3).svg",
      },
      { id: 5, name: "Funglish Max", logo: "/images/clientlogo/clientLogo (4).svg" },
      {
        id: 6,
        name: "OK Group of Compaines",
        logo: "/images/clientlogo/clientLogo (5).svg",
      },
      {
        id: 7,
        name: "Digital Saw Marketing Agency",
        logo: "/images/digital-saw.png",
      },
      {
        id: 8,
        name: "Medical Education Guild",
        logo: "/images/client-medical.png",
      },
      { id: 9, name: "Drinking Mode", logo: "/images/clientlogo/clientLogo (21).svg" },
      {
        id: 10,
        name: "General Impex",
        logo: "/images/clientlogo/clientLogo (20).svg",
      },
      ...Object.entries(additionalLogos).map(([path, logo]) => ({
        id: path,
        name: path.split("/").pop().replace(/\.[^.]+$/, ""),
        logo,
      })),
    ],
  },
  faq: {
    title: text("မေးခွန်းနဲ့ အဖြေများ", "Frequently Asked Questions"),
    subtitle: text("အိုတက်ခ်ကို လုပ်ငန်းရှင်တွေအမေးများသော မေးခွန်းများ", "Questions business owners often ask OTAS"),
    tabs: [
      { id: "website", label: text("Business Website ဆိုင်ရာ", "Business Websites") },
      { id: "software", label: text("Customize Software ဆိုင်ရာ", "Custom Software") },
      { id: "email", label: text("Business Email ဆိုင်ရာ", "Business Email") },
      { id: "ai", label: text("AI Agent ဆိုင်ရာ", "AI Agents") },
    ],
    items: {
      website: [
        {
          question: text("Business Website ဆိုတာ ဘာလဲ?", "What is a business website?"),
          answer:
            text("လုပ်ငန်းရဲ့ Brand Identity ကို ပိုခိုင်မာစေပြီး Customer တွေရဲ့ ယုံကြည်မှုတိုးစေတဲ့ Website ဖြစ်ပါတယ်။", "It strengthens your brand and helps customers trust your business."),
        },
        {
          question: text("Business Website ရဲ့ အကျိုးကျေးဇူးတွေ ဘာတွေလဲ?", "What are the benefits of a business website?"),
          answer:
            text("လုပ်ငန်းရဲ့ Online Presence တိုးလာပြီး Customer တွေရဲ့ ယုံကြည်မှု ပိုရလာပါတယ်။", "It makes your business easier to find online and helps build customer trust."),
        },
        {
          question: text("ဘယ်လောက်ကြာအောင် လုပ်ပေးလဲ?", "How long does it take?"),
          answer: text("ပုံမှန်အားဖြင့် ၂ ပတ်မှ ၄ ပတ်အထိ ကြာနိုင်ပါတယ်။", "A typical website takes two to four weeks."),
        },
        {
          question: text("ဘယ်လောက် ကုန်ကျနိုင်လဲ?", "How much does it cost?"),
          answer:
            text("လုပ်ငန်းရဲ့ လိုအပ်ချက်ပေါ်မူတည်ပြီး ကွာခြားနိုင်ပါတယ်။ ကျွန်တော်တို့ကို ဆက်သွယ်ပြီး အသေးစိတ် ဆွေးနွေးနိုင်ပါတယ်။", "Pricing depends on what your business needs. Contact us to discuss the details."),
        },
      ],
      software: [
        {
          question: text("Customize Software ဆိုတာ ဘာလဲ?", "What is custom software?"),
          answer:
            text("လုပ်ငန်းရဲ့ အခက်အခဲတွေကို ဖြေရှင်းပေးနိုင်တဲ့ Software ဖြစ်ပါတယ်။", "It is software built to solve specific challenges in your business."),
        },
        {
          question: text("ဘယ်လို Software တွေ လုပ်ပေးနိုင်လဲ?", "What kinds of software can you build?"),
          answer:
            text("လုပ်ငန်းရဲ့ လိုအပ်ချက်ပေါ်မူတည်ပြီး ERP, CRM, Inventory Management စတာတွေ လုပ်ပေးနိုင်ပါတယ်။", "We build ERP, CRM, and inventory management systems based on what your business needs."),
        },
      ],
      email: [
        {
          question: text("Business Email ဆိုတာ ဘာလဲ?", "What is business email?"),
          answer:
            text("လုပ်ငန်းရဲ့ Brand Identity ကို ပိုခိုင်မာစေတဲ့ Email ဖြစ်ပါတယ်။", "Business email strengthens your brand identity."),
        },
        {
          question: text("Business Email ရဲ့ အကျိုးကျေးဇူးတွေ ဘာတွေလဲ?", "What are the benefits of business email?"),
          answer:
            text("လုပ်ငန်းရဲ့ ယုံကြည်မှု ပိုတိုးလာပြီး Professional ဖြစ်ပါတယ်။", "It helps your business look professional and builds trust."),
        },
      ],
      ai: [
        {
          question: text("AI Agent ဆိုတာ ဘာလဲ?", "What is an AI agent?"),
          answer:
            text("လုပ်ငန်းတွေကို အလိုအလျောက် လုပ်ဆောင်ပေးနိုင်တဲ့ AI ဖြစ်ပါတယ်။", "An AI agent can carry out business tasks automatically."),
        },
        {
          question: text("AI Agent က ဘာတွေ လုပ်ပေးနိုင်လဲ?", "What can an AI agent do?"),
          answer:
            text("Customer Service, Sales Automation, Data Analysis စတာတွေ လုပ်ပေးနိုင်ပါတယ်။", "AI agents can assist with customer service, sales automation, and data analysis."),
        },
      ],
    },
  },
  success: {
    badge: text("အောင်မြင်မှု မှတ်တမ်းများ", "Success Stories"),
    subTitle:
      text("အိုတက်စ် အနေနဲ့ လုပ်ငန်းရှင်တွေရဲ့ အခက်အခဲတွေကို ဆွေးနွေးတိုင်ပင်အဖြေရှာပြီး အကောင်းဆုံး ရလဒ်များရအောင် ဖန်တီးပေးနိုင်ခဲ့ပါတယ်", "We work with business owners to understand their challenges and build solutions that deliver results."),
    cards: [
      {
        id: 1,
        title: "UEDC Myanmar",
        description:
          text("လုပ်ငန်းသုံးအ‌ရောင်း စီမံခန့်ခွဲ‌ရေး software ဖြင့် အော်ဒါကောက် ကြန့်ကြာနေမှုပြသာနာကို ဖြေရှင်းပေးနိုင်ခဲ့ပါတယ်", "A sales management system helped UEDC Myanmar eliminate delays in taking orders."),
        cta1: text("ဘယ်လိုပြောင်းလဲသွားလဲ ကြည့်မယ်", "See What Changed"),
        image: "/images/MEGA.png",
        variant: "primary",
      },
      {
        id: 2,
        title: "Mi Mi Cosmetic",
        description:
          text("အော်ဒါ စီမံခန့်ခွဲ‌ရေး သီးသန့် software ဖြင့် အရောင်းအဝယ် စာရင်းကို စနစ်တကျ မှတ်တမ်းတင်ပေးပြီး စာရင်းတွက်ရတဲ့ အခက်အခဲကို ဖြေရှင်း‌ပေးနိုင်ခဲ့ပါတယ်", "Dedicated order management software organized sales records and simplified bookkeeping."),
        cta1: text("ဘယ်လိုပြောင်းလဲသွားလဲ ကြည့်မယ်", "See What Changed"),
        image: "/images/mimi.png",
        variant: "secondary",
      },
      {
        id: 3,
        title: "Healthy Nara",
        description:
          text("လုပ်ငန်းသုံးစီမံခန့်ခွဲ‌ရေး software ဖြင့် Healthy Nara ရဲ့ လုပ်ငန်းဆိုင်ရာ အချိန်ကြန့်ကြာမှုများကို လျော့ချကာ မြန်ဆန်စွာ လုပ်ဆောင်နိုင်ရန် ကူညီပေးခဲ့ပါတယ်", "Business management software helped Healthy Nara reduce delays and work faster."),
        cta1: text("ဘယ်လိုပြောင်းလဲသွားလဲ ကြည့်မယ်", "See What Changed"),
        image: "/images/healthyNara.png",
        variant: "secondary",
      },
    ],
  },

  about: {
    hero: {
      title:
        text("လူကြီးမင်းတို့ရဲ့ လုပ်ငန်းတွေကို နည်းပညာနဲ့ \nတိုးတက်အောင် ကူညီပေးမဲ့ အိုတက်စ်", "OTAS helps your business grow with technology"),
      image: "/images/AboutBannerSection.png",
    },
    journey: {
      title: text("အိုတက်စ်ရဲ့ ခရီးစဉ်", "The OTAS Journey"),
      image: "/images/aboutcompany.png",
      stats: [
        { label: text("အိုတက်စ်ရဲ့ ခရီးစဉ်", "The OTAS Journey"), value: text("5 နှစ်ကြာ", "5 Years") },
        { label: text("ကူညီဆွေးနွေးပေးထားသော", "Businesses advised"), value: text("လုပ်ငန်းရှင် 200+", "200+ Business Owners") },
      ],
    },
    purpose: {
      badge: text("အိုတက်စ်ရဲ့ရည်ရွယ်ချက်", "Our Purpose"),
      description:
        text("အိုတက်စ်ရဲ့ အဓိက ရည်ရွယ်ချက်က လုပ်ငန်းရှင်တွေ ကြုံတွေ့နေရတဲ့ အခက်အခဲတွေကို အကုန်အကျအနည်းဆုံးနဲ့ အချိန်တိုအတွင်း ထိရောက်စွာဖြေရှင်းပေးနိုင်ဖို့ ဖြစ်ပါတယ်", "OTAS helps business owners solve their challenges effectively, quickly, and at a manageable cost."),
      image: "/images/image63.png",
    },
    process: {
      title: text("ဘာလို့ရွေးချယ်သင့်တာလဲ", "Why Choose OTAS?"),
      description:
        text("အိုတက်စ်ရဲ့ အဓိက ရည်ရွယ်ချက်က လုပ်ငန်းရှင်တွေ ကြုံတွေနေရတဲ့ အခက်အခဲတွေကို နည်းပညာအသုံးပြုပြီး အထိရောက်ဆုံး ဖြေရှင်းပေးနိုင်ဖို့ ဖြစ်ပါတယ်", "We use technology to solve business challenges in the most effective way we can."),
      steps: [
        {
          step: text("ပထမအဆင့်", "Step 1"),
          title: text("ဆွေးနွေးတိုင်ပင်မယ်", "Understand Your Business"),
          description:
            text("အိုတက်စ် အနေနဲ့ သင့်လုပ်ငန်းရဲ့ အခက်အခဲကို တိကျစွာသိရှိပြီး အထိရောက်ဆုံး ကူညီပေးနိုင်ဖို့အတွက် လုပ်ငန်းနဲ့ပတ်သက်ပြီး ဆွေးနွေးတိုင်ပင်ပေးပါတယ်", "We talk through your operations to understand where you need help and what a good outcome looks like."),
        },
        {
          step: text("ဒုတိယအဆင့်", "Step 2"),
          title: text("အဖြေရှာမယ်", "Find the Right Solution"),
          description:
            text("အိုတက်စ် အနေနဲ့ သင့်လုပ်ငန်းရဲ့ အခက်အခဲကို သိပြီးတာနဲ့ ဖြေရှင်းဖို့ အထိရောက်ဆုံးနဲ့ အသက်သာဆုံး နည်းလမ်းတွေကို ရှာဖွေပြီး တိုင်ပင်ဆွေးနွေးပေးပါတယ်", "Once we understand the challenge, we work with you to find an effective and affordable way to solve it."),
        },
        {
          step: text("တတိယအဆင့်", "Step 3"),
          title: text("ပြဿနာကို ဖြေရှင်းမယ်", "Build the Solution"),
          description:
            text("အထိရောက်ဆုံး နည်းလမ်းကို ရှာဖွေပြီးတာနဲ့ အကောင်အထည်ပေါ်လာအောင် Design ကနေပြီး Development အဆင့်ထိ တစ်ဆင့်ပြီးတစ်ဆင့် တည်ဆောက်ပေးပါတယ်", "We turn the agreed approach into a working solution, from design through development."),
        },
        {
          step: text("စတုတ္ထအဆင့်", "Step 4"),
          title: text("ထိရောက်မှုရှိ မရှိ စမ်းသပ်မယ်", "Test the Solution"),
          description:
            text("တည်ဆောက်ထားတဲ့ အဖြေက လုပ်ငန်းအတွက်ကိုက်ညီမှု ရှိမရှိသေချာစေဖို့ လက်တွေ့စမ်းသပ်ပေးပါတယ်", "We test the solution in practice to make sure it works for your business."),
        },
        {
          step: text("နောက်ဆုံးအဆင့်", "Final Step"),
          title: text("လုပ်ငန်းရှင်လက်ထဲ လက်လွှဲပေးမယ်", "Hand Over the Solution"),
          description:
            text("အိုတက်စ်အနေနဲ့ စိတ်ချရတဲ့ စမ်းသပ်မှုတွေ လုပ်ပြီးတဲ့နောက် အသုံးပြုရတဲ့ နည်းလမ်းတွေ သတိထားရတဲ့ အချက်တွေကို လက်တွေ့ကူညီ ပြသပေးပြီး လုပ်ငန်းရှင်လက်ထဲ လွှဲပြောင်းပေးပါတယ်", "After testing, we show your team how to use the solution and what to look out for before handing it over."),
        },
        {
          step: text("အပိုအဆင့်", "Ongoing Support"),
          title: text("အချိန်တိုင်း အသင့်ရှိနေပါမယ်", "Stay in Touch"),
          description:
            text("လုပ်ငန်းရှင် လက်ထဲကို လွှဲပြောင်းပေးပြီးတဲ့နောက်မှာလည်း အိုတက်စ်အနေနဲ့ လုပ်ငန်းရှင်တွေရဲ့ နည်းပညာ အခက်အခဲတွေကို ကူညီဖြေရှင်းပေးဖို့ အမြဲအသင့်ရှိနေပါတယ်", "We stay available after handover to help with any technology issues your team runs into."),
        },
      ],
    },

    helpCustomers: {
      title: text("အိုတက်စ်မှ ကူညီဖြေရှင်းပေးထားတဲ့ လုပ်ငန်းရှင်များ", "Businesses We Have Helped"),
      image: [
        "/images/image64.png",
        "/images/image65.png",
        "/images/image66.png",
      ],
    },

    clientHelp: {
      title: text("အိုတက်စ်မှ ကူညီဖြေရှင်းပေးထားတဲ့ လုပ်ငန်းရှင်များ", "Businesses We Have Helped"),
      items: [
        { id: 1, name: "UEDC MYANMAR", logo: "/images/clientlogo/clientLogo (1).svg" },
        { id: 2, name: "SUZUKI MEGA 6 CAR SHOWROOM", logo: "/images/clientlogo/clientLogo (2).svg" },
        { id: 3, name: "INTERNATIONAL FOCUS", logo: "/images/clientlogo/clientLogo (3).svg" },
        { id: 4, name: "FUNGLISH MAX", logo: "/images/clientlogo/clientLogo (4).svg" },
        { id: 5, name: "OK GROUP OF COMPAINES", logo: "/images/clientlogo/clientLogo (5).svg" },
        { id: 6, name: "DRINKING MODE", logo: "/images/clientlogo/clientLogo (21).svg" },
        { id: 7, name: "GENERAL IMPEX", logo: "/images/clientlogo/clientLogo (20).svg" },
        { id: 8, name: "GOLDEN MYANMAR HUMAN RESOURCES", logo: "/images/clientlogo/clientLogo (19).svg" },
        { id: 9, name: "ME ME COSMETICS", logo: "/images/clientlogo/clientLogo (18).svg" },
        { id: 10, name: "TOP NOTCH", logo: "/images/clientlogo/clientLogo (17).svg" },
        { id: 11, name: "IMAS", logo: "/images/clientlogo/clientLogo (16).svg" },
        { id: 12, name: "KAUNG KADAY KYWAL CONSTRUCTION", logo: "/images/clientlogo/clientLogo (15).svg" },
        { id: 13, name: "GOLD MINE INTERNATIONAL CO.,LTD", logo: "/images/clientlogo/clientLogo (14).svg" },
        { id: 14, name: "SHWE PYI", logo: "/images/clientlogo/clientLogo (13).svg" },
        { id: 15, name: "KO MIN DIY STORE", logo: "/images/clientlogo/clientLogo (12).svg" },
        { id: 16, name: "HONGCHI", logo: "/images/clientlogo/clientLogo (11).svg" },
        { id: 17, name: "CHANGAN MYANMAR", logo: "/images/clientlogo/clientLogo (10).svg" },
        { id: 18, name: "AVENUE 101", logo: "/images/clientlogo/clientLogo (9).svg" },
        { id: 19, name: "LIQUOR PRO", logo: "/images/clientlogo/clientLogo (8).svg" },
        { id: 20, name: "168 SUCCESS REAL ESTATE AGENCY", logo: "/images/clientlogo/clientLogo (7).svg" }
      ],
    },
    partners: {
      title: text("အိုတက်စ်နဲ့ ပါတနာအဖြစ် လက်တွဲထားသော လုပ်ငန်းများ", "Our Business Partners"),
      items: [
        { id: 1, name: "DIGITAL SAW MARKETING AGENCY", logo: "/images/partaner/partanar (4).png" },
        { id: 2, name: "MEDICAL EDUCATION GUILD", logo: "/images/partaner/partanar (3).png" },
        { id: 3, name: "LIVE CODE MYANMAR", logo: "/images/partaner/partanar (2).png" },
        { id: 4, name: "HEALTHY NARA", logo: "/images/partaner/partanar (1).png" }
      ]
    },
    testimonials: {
      title: text("အိုတက်စ်အပေါ် လုပ်ငန်းရှင်တွေရဲ့ စကားသံများ", "What Our Clients Say"),
      items: [
        {
          id: 1,
          name: text("ကိုဖိုက်", "Ko Pike"),
          position: text("တည်ထောင်သူ / UEDC MYANMAR", "Founder / UEDC Myanmar"),
          quote:
            text("အိုတက်စ်ဆီက Customize Software ယူပြီးတဲ့နောက် ပစ္စည်းတွေ အော်ဒါကောက်တာ ပို့ပေးဖို့ကြန့်ကြာနေတဲ့ အပိုင်းတွေအများကြီးသက်သာသွားတယ်ဗျ ", "After adopting custom software from OTAS, we saw far fewer delays in taking and shipping orders."),
          image: "/images/image67.png",
          logo: "/images/logo-uedc.png",
        },
        {
          id: 2,
          name: text("မလင်းလင်း", "Ma Lin Lin"),
          position: text("အထွေထွေမန်နေဂျာ / CHANGAN MYANMAR", "General Manager / Changan Myanmar"),
          quote: text("အိုတက်စ်နဲ့ အလုပ်တွဲလုပ်ရတာ အများကြီး အဆင်ပြေပါတယ်ဗျ", "Working with OTAS has been very easy for us."),
          image: "/images/image68.png",
          logo: "/images/client-suzuki.svg",
        },
        {
          id: 3,
          name: text("ကိုကျော်မင်း", "Ko Kyaw Min"),
          position: text("အမှုဆောင်အရာရှိချုပ် / SUZUKI MEGA 6 MYANMAR", "CEO / Suzuki Mega 6 Myanmar"),
          quote:
            text("အိုတက်စ်နဲ့ အလုပ်လုပ်ရတာ စိတ်ချရပြီး စိတ်ကျေနပ်မှု အပြည့်အဝရရှိပါတယ်", "Working with OTAS gave us peace of mind, and we were fully satisfied with the results."),
          image: "/images/casetwo.png",
          logo: "/images/client-suzuki.svg",
        },
      ],
    },
  },

  service: {
    banner: "/images/ServiceBannerSection.png",
    details: [
      {
        id: 1,
        slug: "business-website",
        title: text("လုပ်ငန်းသုံး ဝက်ဘ်ဆိုက်", "Business Website"),
        subtitle: text("လုပ်ငန်းကို ယုံကြည်မှုတိုးစေမဲ့", "Build Trust in Your Business"),
        description:
          text("လုပ်ငန်းရှင်တွေရဲ့ လုပ်ငန်းအတွက် Branding နှင့် Customer များ ၊ အလုပ်လက်တွဲလုပ်ဆောင်မည့် စီးပွားရေး လုပ်ငန်းများ၏ ယုံကြည်မှု ခိုင်မာစေဖို့အတွက် လုပ်ငန်းများအတွက် Business Portfolio ရရှိမှာ ဖြစ်ပါတယ်", "Showcase your business with a professional portfolio website that strengthens your brand and earns the trust of customers and partners."),
        image: "/images/image.png",
        benefits: [
          text("- ကိုယ်ပိုင် Domain နှင့် Hosting ဖြင့် လုပ်ငန်း၏ ယုံကြည်မှုကို တိုးတက်စေခြင်း", "- Build credibility with your own domain and hosting."),
          text("- သန့်ရှင်းသပ်ရပ်ပြီး Professional ကျသော Design များဖြင့် ဖန်တီးပေးခြင်း", "- Present your business with a clean, professional design."),
          text("- Google SEO အပြည့်အဝ ထည့်သွင်းပေးထားသဖြင့် ရှာဖွေရလွယ်ကူခြင်း", "- Help people find you on Google with built-in SEO."),
          text("- Responsive Design ဖြစ်သဖြင့် မည်သည့် Device တွင်မဆို အဆင်ပြေစွာကြည့်ရှုနိုင်ခြင်း", "- Give visitors a site that works on any device."),
        ],
      },
      {
        id: 2,
        slug: "business-email",
        title: text("လုပ်ငန်းသုံး အီးမေးလ်", "Business Email"),
        subtitle: text("လုပ်ငန်းရဲ့ ပုံရိပ်ကို မြှင့်တင်ပေးမဲ့", "Strengthen Your Professional Image"),
        description:
          text("လုပ်ငန်းရှင်တွေရဲ့ လုပ်ငန်းအတွက် B2B, B2G လုပ်ငန်းအမျိုးအစားများ ဆက်သွယ်ဆောင်ရွက်ရန်အတွက် အထူးသင့်လျော်ပြီး၊ လုပ်ငန်း၏ လုံခြုံစိတ်ချရမှုနှင့် ပရော်ဖက်ရှင်နယ်ကျမှုကို အပြည့်အဝ မြှင့်တင်ပေးမည့် Business Email ဖြစ်ပါတယ်", "Secure, professional business email for communicating with companies, government organizations, and clients."),
        image: "/images/image2.png",
        benefits: [
          text("- ကိုယ်ပိုင်လုပ်ငန်းအမည်ဖြင့် အသုံးပြုနိုင်၍ B2B, B2G နှင့် Client များ၏ ယုံကြည်မှုကို ခိုင်မာစေခြင်း။", "- Use your own business domain to build trust with customers, companies, and government partners."),
          text("- ဝန်ထမ်းများ၏ အကောင့်များကို အပြည့်အဝ စီမံနိုင်ပြီး Data ဆုံးရှုံးမှု၊ မသမာမှုများကို ကာကွယ်ပေးနိုင်ခြင်း။", "- Manage employee accounts centrally and reduce the risk of data loss and misuse."),
          text("- Google SMS OTP ပြဿနာကို ကျော်လွှားနိုင်ပြီး အကောင့်ပြန်ရလွယ်ကူခြင်း။", "- Avoid Google SMS verification issues and simplify account recovery."),
          text("- Built-in AI Assistant ပါဝင်သဖြင့် ရုံးသုံး Email များကို အချိန်တိုအတွင်း လွယ်ကူစွာ ရေးသားနိုင်ခြင်း။", "- Draft work emails faster with a built-in AI assistant."),
        ],
      },
      {
        id: 3,
        slug: "ai-agent",
        title: text("AI အကူဝန်ထမ်း", "AI Agent"),
        subtitle: text("လုပ်ငန်းရဲ့ အချိန်ကို ၈ဆ မြှင့်တင်ပေးမဲ့", "Save Time With Automation"),
        description:
          text("လုပ်ငန်းရှင်တွေရဲ့ လုပ်ငန်းအတွက် Social Media ကနေ အရောင်းပိုင်း ၊ ပစ္စည်းအကြောင်းရှင်းပြခြင်းနှင့် Customer Service လုပ်ငန်းများကို အကောင်းဆုံးနဲ့ အမြန်ဆုံး (24/7) ဝန်ဆောင်မှုပေးနိုင်တဲ့ AI အရောင်းဝန်ထမ်း ရရှိမှာ ဖြစ်ပါတယ်", "Get a 24/7 AI sales assistant that answers product questions, helps customers, and supports sales through social media."),
        image: "/images/image3.png",
        benefits: [
          text("- လုပ်ငန်းလည်ပတ်မှုနှုန်းကို ၈ဆအထိ မြှင့်တင်ပေးပြီး အကောင်းဆုံး Customer Experience ကို ပေးစွမ်းနိုင်ခြင်း", "- Increase operating speed by up to eight times while improving the customer experience."),
          text("- Facebook, TikTok နှင့် ကိုယ်ပိုင် App များတွင် တိုက်ရိုက်အသုံးပြုနိုင်သော AI Agent တစ်ယောက် ရရှိခြင်း", "- Use an AI agent directly on Facebook, TikTok, or in your own app."),
          text("- Customer များအတွက် အမြန်ဆန်ဆုံးနှင့် စိတ်ကျေနပ်မှုအပြည့်အဝ ဝန်ဆောင်မှုကို အပြည့်အဝ ပေးနိုင်ခြင်း", "- Give customers fast, responsive support."),
          text("- ပိတ်ရက်မရှိ (24/7) အော်ဒါကောက်ခြင်း၊ မေးခွန်းဖြေခြင်းနှင့် အခက်အခဲများကို ချက်ချင်းဖြေရှင်းပေးနိုင်ခြင်း", "- Take orders, answer questions, and resolve issues around the clock."),
        ],
      },
      {
        id: 4,
        slug: "customize-software",
        title: text("စိတ်ကြိုက် ဆော့ဖ်ဝဲ", "Custom Software"),
        subtitle: text("သင့်လုပ်ငန်းရဲ့ အခက်အခဲကို တစ်ချက်တည်းနဲ့ ဖြေရှင်းပေးမဲ့", "Solve Challenges Specific to Your Business"),
        description:
          text("လုပ်ငန်းရှင်တွေရဲ့ ကြုံတွေ့နေရတဲ့ လုပ်ငန်းအခက်အခဲတွေကို အမှန်တကယ် ဖြေရှင်းပေးနိုင်သည့် Software သာ ဖြစ်သည်ဟူသော ယုံကြည်ချက်ဖြင့် လုပ်ငန်းသုံး Software များကို အစမှအဆုံး ရေးဆွဲဖန်တီးပေးသော ဝန်ဆောင်မှုဖြစ်ပါသည်။", "We design and build software from the ground up to solve the real problems your team faces."),
        image: "/images/image4.png",
        benefits: [
          text("- လုပ်ငန်းသုံး Software များကို မိမိလုပ်ငန်းလိုအပ်ချက်နှင့် ကိုက်ညီအောင် စိတ်ကြိုက် ရေးဆွဲနိုင်ခြင်း။", "- Get software tailored to your business requirements."),
          text("- ကြန့်ကြာနေသော Manual လုပ်ငန်းစဉ်များကို အလိုအလျောက်စနစ်ဖြင့် အစားထိုးကာ လုပ်ငန်းအချိန်နှင့်အရှိန်ကို မြှင့်တင်ပေးနိုင်ခြင်း။", "- Automate slow manual processes so your team can work faster."),
          text("- စနစ်ကျွမ်းကျင်စွာ အသုံးပြုနိုင်သည့်အထိ အနီးကပ် ပံ့ပိုးကူညီပေးမည့် သီးသန့် Technical Support Team ၏ ဝန်ဆောင်မှုကို ရရှိခြင်း။", "- Get help from a dedicated technical support team as you learn to use the system."),
          text("- ပြောင်းလဲလာသော Сီးပွားရေး လိုအပ်ချက်များနှင့်အညီ Software ကို ရေရှည်အတွက် စဉ်ဆက်မပြတ် Updates ပြုလုပ်ပေးခြင်း။", "- Keep your software up to date as your business needs change."),
        ],
      },
    ],
  },


  clients: {
    banner: "/images/ClientBannerSection.png",
    title: text("အိုတက်စ်မှတာဝန်ယူ ဆောင်ရွက်ပေးခဲ့တဲ့ ပရောဂျက်အချို့", "Selected Client Projects"),
    items: [
      {
        id: 1,
        name: "UEDC MYANMAR",
        description: text("အော်ဒါ အလိုအလျောက်ကောက်ပြီး စာရင်းသွင်း စီမံပေးတဲ့ လုပ်ငန်းသုံး အရောင်း Sale Bot", "A sales bot that automatically takes, records, and manages orders."),
        logo: "/images/clientlogo/clientLogo (1).svg",
      },
      {
        id: 2,
        name: "SUZUKI MEGA 6 CAR SHOWROOM",
        description: text("လုပ်ငန်းရဲ့ ယုံကြည်မှုကို မြှင့်တင်ပေးတဲ့ Business Portfolio", "A business portfolio website that builds credibility."),
        logo: "/images/clientlogo/clientLogo (2).svg",
      },
      {
        id: 3,
        name: "LIVE CODE MYANMAR",
        description: text("Live Sale ကနေအော်ဒါ အလိုအလျောက်ကောက်ကာ စီမံပေးတဲ့ လုပ်ငန်းသုံး စီမံခန့်ခွဲရေး Software", "Business management software that captures and manages live-sale orders automatically."),
        logo: "/images/live-code-logo.svg",
      },
      {
        id: 4,
        name: "INTERNATIONALFOCUS",
        description: text("လုပ်ငန်းတာဝန်များကို စနစ်တကျ စီမံခန့်ခွဲပေးပြီး အချက်အလက်များ သိမ်းဆည်းပေးသော စီမံခန့်ခွဲရေး Software", "Management software that organizes tasks and stores business information."),
        logo: "/images/clientlogo/clientLogo (3).svg",
      },
      {
        id: 5,
        name: "OK GROUP OF COMPANIES",
        description: text("လုပ်ငန်းရဲ့ ယုံကြည်မှုကို မြှင့်တင်ပေးတဲ့ Business Portfolio", "A business portfolio website that builds credibility."),
        logo: "/images/clientlogo/clientLogo (5).svg",
      },
      {
        id: 6,
        name: "MEDICAL EDUCATION GUILD",
        description: text("လုပ်ငန်းရဲ့ ယုံကြည်မှုကို မြှင့်တင်ပေးတဲ့ Business Portfolio", "A business portfolio website that builds credibility."),
        logo: "/images/client-medical.png",
      },
      {
        id: 7,
        name: "FUNGLISH MAX",
        description: text("လုပ်ငန်းရဲ့ ယုံကြည်မှုကို မြှင့်တင်ပေးတဲ့ Business Portfolio", "A business portfolio website that builds credibility."),
        logo: "/images/clientlogo/clientLogo (4).svg",
      },
      {
        id: 8,
        name: "DIGITAL SAW MARKETING AGENCY",
        description: text("လုပ်ငန်းရဲ့ ယုံကြည်မှုကို မြှင့်တင်ပေးတဲ့ Business Portfolio", "A business portfolio website that builds credibility."),
        logo: "/images/digital-saw.png",
      },
      {
        id: 9,
        name: "DRINKING MODE",
        description: text("အရက်မူးပြီး မဖြစ်သင့်တဲ့ အရာတွေကို ကြိုတင်ဟန့်တားပေးတဲ့ Customize Software", "Custom software designed to help prevent unwanted incidents after drinking."),
        logo: "/images/clientlogo/clientLogo (21).svg",
      },
    ]
  },

  contact: {
    banner: "/images/ContactBannerSection.png"
  },

  footer: {
    cta: text("အခုပဲ ဆက်သွယ်စုံစမ်းလိုက်ပါ", "Get in Touch Today"),
    contact: {
      email: "info@otastechsolutions.com",
      phone: "09 95 120 7795",
    },
    address:
      text("အမှတ် (၅၀၃)၊ အဆောက်အအုံ (၁)၊ ၇ မိုင်ကွန်ဒို၊ ပါရမီလမ်း၊ မရမ်းကုန်းမြို့နယ်၊ ရန်ကုန်။", "No. 503, Building 1, 7 Mile Condo, Parami Road, Mayangone Township, Yangon"),

    linkHeader: [
      { title1: text("အခြားသော link များ", "Quick Links") },
      { title2: text("ရုံးခန်းလိပ်စာ", "Office Address") },
    ],
    quickLinks: [
      { label: text("OTAS အကြောင်း", "About OTAS"), href: "/about" },
      { label: text("ရနိုင်တဲ့ Service များ", "Our Services"), href: "/services" },
      // { label: "ပ‌ရောဂျက်များ", href: "/projects" },
      { label: text("လုပ်ငန်းရှင်များ", "Clients"), href: "/clients" },
      { label: text("ဆောင်းပါးများ", "Articles"), href: "/blog" },
    ],
    social: [
      { name: "Facebook", href: "https://www.facebook.com/otastechsolutions" },
      { name: "LinkedIn", href: "https://www.linkedin.com/company/otas-tech-solution/" },
      { name: "Viber", href: "viber://add?number=+959951207795" },
    ],
    copyright: text("© 2026 otastechsolutions.com အခွင့်အရေးအားလုံး လက်ဝယ်ရှိသည်။", "© 2026 otastechsolutions.com. All rights reserved."),
  },

  homeTestimonials: {
    title: text("အိုတက်စ်အပေါ် လုပ်ငန်းရှင်တွေရဲ့ စကားသံများ", "What Our Clients Say"),
    items: [
      {
        id: 1,
        name: text("ကိုကျော်မင်းထွန်း", "Ko Kyaw Min Tun"),
        position: text("အုပ်ချုပ်မှုဒါရိုက်တာ / SUZUKI MEGA 6 MYANMAR", "Managing Director / Suzuki Mega 6 Myanmar"),
        quote: text("ဆက်ဆံရေးကတော့ တကယ်ကောင်းပါတယ် မရှင်းတာလေးတွေ မေးလိုက်ရင်လည်း စိတ်ရှည်ရှည်နဲ့ သေသေချာချာရှင်းပြ ပေးတယ် လိုအပ်တာတွေ ရှိရင်လည်း အမြဲ ကူညီပေးတာ အရမ်းအဆင်ပြေတယ်။ ဒီတိုင်းလေး ကောင်းမွန်သော service နဲ့ဆို အများကြီး အောင်မြင်လာမှာ ပါ။ နောက်လည်း ဒီထက်မက တိုးတက်အောင်မြင်ပါစေလို့ ဆုမွန်ကောင်းတောင်းပေးပါတယ်။", "Communication was excellent. Whenever I had a question, the team explained things patiently and helped with whatever I needed. With service like this, I wish them continued growth and success."),
        logo: "/images/MEGA.png"
      },
      {
        id: 2,
        name: text("မဇင်မီမိထက်", "Ma Zin Mi Mi Htet"),
        position: text("တည်ထောင်သူ / ME ME COSMETICS", "Founder / Me Me Cosmetics"),
        quote: text("OTAS Team က အမြဲစိတ်ရှည်ပြီး အဆင်ပြေ အောင် လုပ်ပေးပါတယ် ရှင့် အခုလုပ်ထားတဲ့ Customize Software လေး က အသုံးပြုရတာ အရမ်း အဆင်ပြေတယ်။ အလုပ်လုပ်ရတာ အရင်ကထက် ပိုမြန်သွားတယ်... Good Service", "The OTAS team is always patient and helpful. The custom software is easy to use, and I can get my work done faster than before. Great service."),
        logo: "/images/meme.png"
      },
      {
        id: 3,
        name: text("ကိုမင်းလတ်", "Ko Min Latt"),
        position: text("အထွေထွေမန်နေဂျာ / OK GROUP OF COMPANIES", "General Manager / OK Group of Companies"),
        quote: text("စိတ်ရှည်ပေးတဲ့ အချက်ကတော့ တကယ်ကောင်းပါတယ် ခဏခဏ ပြင်ဆင်တာကို သေချာဆောင်ရွက်ပေးတယ် လိုအပ်တာတွေရှိရင်လည်း အမြဲကူညီပေးတာ အရမ်းအဆင်ပြေတယ်။ ဝန်ဆောင်မှုကို ကြယ်ငါးပွင့်အဆင့် ပေးချင်ပါတယ်။", "I really appreciated their patience. They handled repeated revisions carefully and were always ready to help. I would give their service five stars."),
        logo: "/images/ok.png"
      },
      {
        id: 4,
        name: text("မခင်နွယ်ဦး", "Ma Khin Nwe Oo"),
        position: text("စီမံရေးရာအရာရှိ / GOLDEN MYANMAR HR COMPANY", "Admin Executive / Golden Myanmar HR Company"),
        quote: text("OTAS Tech Solutions နှင့် အလုပ်လုပ်ရသည်မှာ Professional ကျပြီး အဖွဲ့သားများမှာ စိတ်ရှည် သလို Client လိုအပ်ချက် နှင့်ကိုက်ညီအောင် လုပ်ဆောင်ပေးနိုင်ပါသည်။", "Working with OTAS Tech Solutions was a professional experience. The team was patient and delivered what the client needed."),
        logo: "/images/gl.png"
      }
    ]
  },

  heroImg: {
    image: "/images/heroImg.png",
    aboutTitle: text("လူကြီးမင်းတို့ရဲ့  လုပ်ငန်းတွေကို နည်းပညာနဲ့ တိုးတက်အောင် ကူညီပေးမဲ့ အိုတက်စ်", "OTAS helps your business grow with technology"),
    serviceTitle: text("အိုတက်စ်က ကူညီဆောင်ရွက်ပေးနေတဲ့ နည်းပညာဆိုင်ရာ Services များ", "Technology Services from OTAS"),
    businessPartner: text("လုပ်ငန်းရှင်တွေရဲ့အောင်မြင်မှုက အိုတက်စ်ရဲ့ အောင်မြင်မှုနဲ့ ထပ်တူကျပါတယ်", "Your Success Is Our Success"),
    contactTitle: text("လုပ်ငန်းရှင်တွေကို အကူအညီပေးဖို့အတွက် အိုတက်စ် က အမြဲအသင့်ရှိနေပါတယ်", "OTAS Is Here to Help Your Business")
  }


};

function resolveContent(value, language) {
  if (Array.isArray(value)) {
    return value.map((item) => resolveContent(item, language));
  }
  if (value !== null && typeof value === "object") {
    if (value[localized]) return value[language];

    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, resolveContent(item, language)])
    );
  }
  return value;
}

export const contentByLanguage = {
  en: resolveContent(messages, "en"),
  my: resolveContent(messages, "my"),
};
