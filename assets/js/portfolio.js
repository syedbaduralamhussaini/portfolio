
    // Native touch and trackpad scrolling, with pointer dragging for desktop.
    function workShowcase(projects) {
      const order = ['juzserv', 'flowery-website', 'farmbaskets', 'riyadh-tamil-sangam',
        'haratan-servicing', 'jay-and-b-trading', 'rhonexpress', 'asset-lite'];
      return {
        slides: [],
        colors: ['#33373c','#3c292a','#293b3b','#2d3331','#31363d','#3b2e2c','#2f393a','#343039'],
        index: 0, pointer: null, dragged: false, extraChapters: [],
        get chapterCount() { return this.slides.length + 1 + this.extraChapters.length },
        chapterName(i) { return i===0 ? 'Introduction' : i<=this.slides.length ? this.slides[i-1]?.title : this.extraChapters[i-this.slides.length-1]?.label || '' },
        number(value) { return String(value).padStart(2, '0'); },
        sync() {
          const track = this.$refs.track;
          if (!track.clientWidth) return;
          const next = Math.max(0, Math.min(this.chapterCount-1, Math.round(track.scrollLeft / track.clientWidth)));
          if (next === this.index) return;
          this.index = next;

        },
        select(i) {
          const track = this.$refs.track;
          const target = Math.max(0, Math.min(i, this.chapterCount-1));
          if (window.connectedJourney?.select(target)) return;
          const instant = matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(target - this.index) > 1;
          track.scrollTo({left: target * track.clientWidth, behavior: instant ? 'instant' : 'smooth'});
        },
        step(delta) { if(window.connectedJourney?.stepWithinWorkflow(delta,this.index)) return; this.select(this.index + delta); },
        start(e) {
          this.dragged = false;
          if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('.journey-section,button,input,select,textarea')) return;
          this.pointer = {id:e.pointerId, x:e.clientX, left:e.currentTarget.scrollLeft, index:this.index};
        },
        move(e) {
          if (this.pointer?.id !== e.pointerId) return;
          const distance = this.pointer.x - e.clientX;
          if (!this.dragged && Math.abs(distance) < 6) return;
          this.dragged = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.classList.add('dragging');
          e.currentTarget.scrollLeft = this.pointer.left + distance;
        },
        finish(e) {
          if (this.pointer?.id !== e.pointerId) return;
          const {x, index} = this.pointer;
          this.pointer = null;
          if (!this.dragged) return;
          e.currentTarget.classList.remove('dragging');
          const delta = x - e.clientX;
          const shift = Math.abs(delta) > 40 ? Math.sign(delta) : 0;
          this.select(Math.max(0, Math.min(index + shift, this.chapterCount-1)));
        }
      };
    }

    function portfolioApp() {
      return {
        linkedIn: 'https://www.linkedin.com/in/syed-baduralam/',
        currentRoute: 'home', // 'home' | 'resume' | 'project'
        mobileMenuOpen: false,
        scrolled: false,
        roleIndex: 0,
        roles: [
          "Creative Lead", "UI/UX Designer", "AI-assisted development",

        ],

        navItems: [
          { label: "Home", id: "home", isHash: true },
          { label: "About", id: "about", isHash: true },
          { label: "Experience", id: "experience", isHash: true },
          { label: "Tools", id: "tools", isHash: true },
          { label: "Skills", id: "skills", isHash: true },
          { label: "Process", id: "workflow", isHash: true },
          { label: "Projects", id: "projects", isHash: true },
          { label: "Contact", id: "contact", isHash: true },
        ],

        summary: "I’m a Creative Lead and UI/UX Designer with 9+ years in digital design. I turn requirements into user flows, prototypes and reusable interfaces. Since February 2025, I’ve also used AI to build, test and deploy web and mobile apps.",
        experience: [
          { title: 'Creative direction and UI/UX design', since: 'June 2017', detail: 'I lead UI/UX and product design for responsive websites and mobile apps. I work with product and engineering teams on user research, flows, wireframes, prototypes, design systems, branding and design handoff.' },
          { title: 'AI-assisted app and web development', since: 'February 2025', detail: 'I connect APIs, databases and authentication using Supabase and Firebase. I use AI to diagnose and fix React.js and TypeScript bugs, validate the fixes, test key flows and deploy releases.' }
        ],
        stats: [
          { value: '9+', label: 'Years in digital design' },
          { value: '20+', label: 'Responsive websites designed' },
          { value: '15+', label: 'Mobile app interfaces designed' },
          { value: '10+', label: 'Websites built with AI' },
          { value: '5+', label: 'Mobile apps built with AI' }
        ],
        workflow: [
          ['Requirements', 'Define the user’s task and agree on what a successful result looks like.'],
          ['Prototyping', 'Test the flow in wireframes before refining the visual design.'],
          ['UI/UX design', 'Refine the visual system, responsive layouts and key interactions.'],
          ['AI-assisted development', 'Build responsive screens and reusable components with AI support.'],
          ['Integration', 'Connect APIs, backend services, data and authentication where needed.'],
          ['Functional testing', 'Check success and error states, fix bugs and retest the flow.'],
          ['Release', 'Optimise the experience across devices and deploy the product.']
        ],
        certifications: [],
        get tools() {
          return [...this.softwares, 'HTML5', 'CSS3', 'Bootstrap', 'Supabase', 'Firebase', 'React.js (AI-assisted debugging)', 'TypeScript (AI-assisted debugging)', ...this.aiTools.map(tool => tool.name)];
        },

        disciplines: [
          {
            title: "UI Design",
            iconHtml: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>`,
            desc: "Responsive product interfaces for desktop and mobile."
          },
          {
            title: "UX Design",
            iconHtml: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-compass"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
            desc: "User research, journey mapping, wireframes, interactive prototypes and usability evaluation."
          },
          {
            title: "Branding",
            iconHtml: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-award"><circle cx="12" cy="8" r="7"/><path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12"/></svg>`,
            desc: "Creative direction, logos, typography and visual identity."
          },
          {
            title: "Mobile App UI Design",
            iconHtml: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smartphone-icon lucide-smartphone"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
            desc: "Mobile navigation, touch interactions and screen layouts."
          },
          {
            title: "Design Systems",
            iconHtml: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layers"><path d="m12 3-10 5 10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>`,
            desc: "Reusable components, design tokens and developer handoff."
          },
          {
            title: "AI-assisted development",
            iconHtml: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pen-tool"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
            desc: "Web and mobile apps, API and backend integration, databases, authentication, functional testing and deployment."
          },
        ],

        softwares: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Adobe XD', 'Sketch', 'Ideogram AI'],

        development: ['HTML5', 'CSS3', 'Bootstrap', 'Supabase', 'Firebase', 'React.js & TypeScript debugging with AI'].map(name => ({ name })),
        aiTools: ['Anthropic Claude', 'Claude Code', 'ChatGPT', 'Google Antigravity', 'Codex'].map(name => ({ name })),
        categories: ["All", "UI/UX Design", "Website", "Mobile App", "Logo"],
        selectedCategory: "All",
        searchQuery: "",

        projects: [
          {
            "title": "Riyadh Tamil Sangam",
            "slug": "riyadh-tamil-sangam",
            "category": "Website",
            "client": "Riyadh Tamil Sangam (RTS)",
            "year": "2026",
            "duration": "2 Months",
            "role": "Lead UI/UX Designer & Front-end Developer",
            "description": "A clean, bilingual community platform for Riyadh Tamil Sangam to preserve and promote Tamil heritage, manage membership resources, and showcase events.",
            "tags": [
              "Community",
              "Bilingual UX",
              "Cultural Heritage",
              "Non-Profit"
            ],
            "software": [
              "Bolt.ai (historical project tool)"
            ],
            "thumbnail": "/assets/riyadh/riyadh.png",
            "challenge": "The organization required a modern digital experience that effectively represented more than two decades of community service while remaining accessible to users of all ages. The website needed to organize a wide range of content—including cultural events, educational initiatives, galleries, leadership information, and community resources—without overwhelming visitors.\n\nAnother important challenge was creating a bilingual experience that serves both Tamil and English readers while maintaining a consistent and intuitive user journey.",
            "solution": "A clean and responsive website was designed with a strong emphasis on readability, community engagement, and cultural storytelling. The interface features intuitive navigation, bilingual content support, event highlights, activity sections, photo galleries, testimonials, and clear calls to action for visitors who wish to learn more or become part of the organization.\n\nThe design balances modern UI principles with cultural identity, ensuring the website remains informative, welcoming, and easy to navigate across desktop, tablet, and mobile devices.",
            "process": {
              "research": "The design process began with research into community organizations, cultural associations, educational institutions, and non-profit websites. Special attention was given to information architecture, multilingual accessibility, and event-focused navigation.\n\nResearch Focus:\n* Community organization websites\n* Bilingual user experience\n* Cultural storytelling\n* Educational content hierarchy\n* Event discovery\n* Responsive accessibility",
              "wireframes": "Wireframe Flow Structure:\n* Homepage\n* About RTS\n* Mission & Vision\n* Activities (Five Koodams)\n* Events & Celebrations\n* Leadership\n* Gallery\n* Contact\n* Membership & Community Resources",
              "userFlow": "Home → Learn About RTS → Explore Activities → View Upcoming Events → Browse Gallery → Contact Organization → Join the Community",
              "typography": [
                "Manrope",
                "Inter"
              ],
              "colorPalette": [
                {
                  "name": "Primary",
                  "hex": "#850B0E"
                },
                {
                  "name": "Secondary",
                  "hex": "#1E4620"
                },
                {
                  "name": "Accent",
                  "hex": "#D4AF37"
                },
                {
                  "name": "Background",
                  "hex": "#FFFDF9"
                },
                {
                  "name": "Surface",
                  "hex": "#FFFFFF"
                },
                {
                  "name": "Text",
                  "hex": "#1A1A1A"
                }
              ]
            },
            "images": {
              "hero": "/assets/riyadh/riyadh.png",
              "desktop": [
                "/assets/riyadh/riyadh-tamil-sangam-desk1.png",
                "/assets/riyadh/riyadh-tamil-sangam-desk2.png",
                "/assets/riyadh/riyadh-tamil-sangam-desk3.png",
                "/assets/riyadh/riyadh-tamil-sangam-desk4.png"
              ],
              "mobile": [],
              "tablet": [],
              "branding": [
                "/assets/riyadh/riyadh.png"
              ]
            },
            "outcome": "The website brings cultural events, language education and community news into one navigation structure.",
            "lessons": "Designing for a cultural and community organization requires more than an attractive interface—it requires preserving identity while improving accessibility. This project reinforced the importance of thoughtful information architecture, multilingual design, responsive layouts, and clear storytelling. By combining modern UI principles with community-focused content, the website delivers a digital experience that is inclusive, informative, and reflective of Riyadh Tamil Sangam’s long-standing mission to preserve Tamil language and culture.",
            "nextProject": "flowery-website",
            "prevProject": "rhonexpress"
          },
          {
            "title": "Flowery",
            "slug": "flowery-website",
            "category": "Website",
            "client": "Flowery UAE",
            "year": "2026",
            "duration": "2 Months",
            "role": "Lead UI/UX Designer & Front-end Designer",
            "description": "Flowery is a premium online flower and gifting platform designed to make every celebration memorable through beautifully crafted bouquets, luxury chocolates, and personalized gifts.",
            "tags": [
              "E-Commerce",
              "UI/UX Design",
              "Responsive Web",
              "Gifting Platform"
            ],
            "software": [
              "Bolt.ai (historical project tool)"
            ],
            "thumbnail": "/assets/flowery/flowery-logo.png",
            "challenge": "The existing experience needed to simplify product discovery while showcasing a wide variety of bouquets, chocolates, and gifting collections. Customers often shop for different occasions such as birthdays, anniversaries, weddings, and celebrations, making it essential to organize products in a clear and intuitive manner. Another challenge was creating a visually engaging shopping experience that builds trust through premium aesthetics, customer testimonials, secure checkout, and transparent delivery information.",
            "solution": "The redesigned website introduces a clean and elegant interface featuring immersive hero banners, occasion-based browsing, featured collections, premium product cards, airport delivery highlights, and customer reviews. Every section was designed to guide users naturally through the purchasing journey while maintaining a luxurious and emotionally engaging shopping experience. Responsive layouts and optimized interactions ensure a consistent experience across all devices, making online gifting effortless and enjoyable.",
            "process": {
              "research": "The design process included researching premium flower shops, luxury gifting platforms, and e-commerce transactions.\n\nResearch Focus:\n* Premium florist websites\n* Luxury gifting platforms\n* Occasion-based shopping experiences\n* Product discovery and navigation\n* Mobile-first shopping behaviour\n* Conversion-focused e-commerce design",
              "wireframes": "Wireframe Flow Structure:\n* Homepage\n* Shop by Occasion\n* Featured Bouquets\n* Premium Chocolates\n* Best Sellers\n* Product Detail Page\n* Shopping Cart\n* Secure Checkout\n* Order Confirmation",
              "userFlow": "Home → Browse by Occasion → Explore Featured Products → View Product Details → Add to Cart → Secure Checkout → Order Confirmation",
              "typography": [
                "Manrope",
                "Inter"
              ],
              "colorPalette": [
                {
                  "name": "Primary",
                  "hex": "#5F7058"
                },
                {
                  "name": "Secondary",
                  "hex": "#C5A059"
                },
                {
                  "name": "Accent",
                  "hex": "#E2B4BD"
                },
                {
                  "name": "Background",
                  "hex": "#F5F2EB"
                },
                {
                  "name": "Surface",
                  "hex": "#FFFFFF"
                },
                {
                  "name": "Text",
                  "hex": "#1C1C1C"
                }
              ]
            },
            "images": {
              "hero": "/assets/flowery/flowery-logo.png",
              "desktop": [
                "/assets/flowery/flowery-mockup1.png?v=3",
                "/assets/flowery/flowery-mockup2.png?v=3",
                "/assets/flowery/flowery-mockup3.png?v=3",
                "/assets/flowery/flowery-mockup4.png?v=3",
                "/assets/flowery/flowery-mockup5.png?v=3",
                "/assets/flowery/flowery-mockup6.png?v=3",
                "/assets/flowery/flowery-mockup7.png?v=3"
              ],
              "mobile": [],
              "tablet": [],
              "branding": [
                "/assets/flowery/flowery-logo.png"
              ]
            },
            "outcome": "The storefront pairs floral photography with product details and gifting options.",
            "lessons": "Designing an e-commerce platform for gifting goes beyond product presentation—it requires creating an emotional connection with users. This project reinforced the importance of visual storytelling, clear navigation, responsive layouts, and trust-building elements such as delivery information, secure checkout, and customer reviews. A thoughtful balance of aesthetics and usability helped create a shopping experience that feels both premium and effortless.",
            "nextProject": "juzserv",
            "prevProject": "riyadh-tamil-sangam"
          },
          {
            "title": "Juzserv",
            "slug": "juzserv",
            "category": "Mobile App",
            "client": "Juzserv",
            "year": "2026",
            "duration": "4 - 6 Months",
            "role": "Mobile UI design, AI-assisted development, API integration and testing",
            "description": "A comprehensive car maintenance and garage booking platform enabling users to schedule vehicle services, manage cashback wallets, and earn referral rewards.",
            "tags": [
              "Automotive",
              "Mobile App",
              "Wallet & Cashback",
              "Garage Platform"
            ],
            "software": [
              "Bolt.ai (historical project tool)",
              "React Expo"
            ],
            "thumbnail": "/assets/Juzserv-mob/juzserv-banner.jpg",
            "challenge": "Car owners face friction when searching for trusted workshops and verifying service packages. The design challenge lay in organizing multi-step booking procedures, transaction ledgers, and referral payouts into a clean, unified mobile application with high aesthetic appeal and zero friction.",
            "solution": "We designed Juzserv, prioritizing immediate task resolution. By combining a vibrant red-to-purple header gradient, simple dashboard widgets for booking status, and a dedicated tabbed interface for active orders, we minimized the steps required to complete a garage booking. We integrated referral codes and instant cashback visual callouts to drive engagement.",
            "process": {
              "research": "The booking cards highlight prices, garage details and booking IDs.",
              "wireframes": "Designed wireframe variants testing bottom nav architectures vs burger menus. Placed high-frequency tasks (Book Service, My Cars) in quick-action rounded grid buttons near the thumb-zone.",
              "userFlow": "Home Dashboard -> Select Service -> Choose Garage & Promo -> Confirm Booking -> Track Booking Status in Wallet & Bookings list.",
              "typography": [
                "Poppins",
                "Inter"
              ],
              "colorPalette": [
                {
                  "name": "Primary",
                  "hex": "#E14D43"
                },
                {
                  "name": "Secondary",
                  "hex": "#4B2A90"
                },
                {
                  "name": "Accent",
                  "hex": "#F59E0B"
                },
                {
                  "name": "Background",
                  "hex": "#0F172A"
                },
                {
                  "name": "Surface",
                  "hex": "#1E293B"
                },
                {
                  "name": "Text",
                  "hex": "#F8FAFC"
                }
              ]
            },
            "images": {
              "hero": "/assets/Juzserv-mob/juzserv-banner.jpg",
              "desktop": [],
              "mobile": [
                "/assets/Juzserv-mob/juzserv-thumb.png",
                "/assets/Juzserv-mob/juzserv-bookings.png",
                "/assets/Juzserv-mob/juzserv-wallet.png",
                "/assets/Juzserv-mob/juzserv-refer.png",
                "/assets/Juzserv-mob/juzserv-profile.png"
              ],
              "tablet": [],
              "branding": [
                "/assets/Juzserv-mob/juzserv-banner.jpg"
              ]
            },
            "outcome": "I worked on the mobile UI, AI-assisted development, API integration and testing. The app includes service bookings, a cashback wallet and referral screens.",
            "lessons": "Mobile utility design requires clean spacing and distinct visual state indicators. Ensuring that users always know their booking status (e.g., Pending, Confirmed) reduces customer anxiety and support overhead.",
            "nextProject": "juzserv-logo",
            "prevProject": "flowery-website"
          },
          {
            "title": "JuzServ Brand Identity",
            "slug": "juzserv-logo",
            "category": "Logo",
            "client": "JuzServ",
            "year": "2026",
            "duration": "3 Days",
            "role": "Brand Identity Designer",
            "description": "JuzServ is a modern service marketplace designed to connect customers with trusted service providers through a fast, reliable, and user-friendly digital platform. The objective of this project was to create a memorable visual identity that reflects trust, speed, and convenience while remaining versatile across mobile applications, websites, marketing materials, and digital branding.\n\nThe logo was designed and developed entirely in Bolt.ai, with a focus on simplicity, scalability, and strong brand recognition.",
            "tags": [
              "Logo Design",
              "Brand Identity",
              "Visual System"
            ],
            "software": [
              "Adobe Illustrator",
              "Adobe Photoshop"
            ],
            "thumbnail": "/assets/Juzserv-mob/juzserv-banner.jpg",
            "challenge": "The challenge was to design a distinctive logo that immediately communicates the core values of the platform—connecting people with services efficiently. The identity needed to feel modern and energetic while remaining clean enough to work across small mobile icons, social media profiles, websites, and print media.\n\nAnother key objective was to create a mark that would stand out in the competitive service marketplace industry without relying on overly complex graphics.",
            "solution": "The final identity combines a bold wordmark with a dynamic automotive-inspired silhouette that represents movement, accessibility, and on-demand services. The flowing curves symbolize seamless customer journeys, while the vibrant red and purple color combination reinforces energy, trust, and innovation.\n\nThe result is a clean, memorable identity that scales effectively across both digital and physical touchpoints.",
            "process": {
              "research": "The branding process began with extensive research into modern service marketplaces, mobility platforms, and on-demand applications. Multiple concepts were explored before refining the final direction that best represented JuzServ’s mission.\n\nResearch Focus:\n* Marketplace brand analysis\n* Service industry trends\n* Typography exploration\n* Color psychology\n* Logo scalability\n* Digital-first branding",
              "wireframes": "The logo evolved through several exploration stages:\n* Brand discovery\n* Initial concept sketches\n* Typography exploration\n* Symbol integration\n* Vehicle-inspired silhouette\n* Color experimentation\n* Vector refinement\n* Brand application testing",
              "userFlow": "The identity was designed to:\n* Build instant brand recognition\n* Communicate trust and reliability\n* Represent fast and convenient services\n* Create a memorable digital-first brand\n* Ensure scalability across all screen sizes\n* Maintain consistency across marketing materials",
              "typography": [
                "Poppins (Logo customization)",
                "Inter (Supporting brand styles)"
              ],
              "colorPalette": [
                {
                  "name": "Primary",
                  "hex": "#E14D43"
                },
                {
                  "name": "Secondary",
                  "hex": "#4B2A90"
                },
                {
                  "name": "Accent",
                  "hex": "#10B981"
                },
                {
                  "name": "Background",
                  "hex": "#F8FAFC"
                },
                {
                  "name": "Surface",
                  "hex": "#FFFFFF"
                },
                {
                  "name": "Text",
                  "hex": "#1C1C1C"
                }
              ]
            },
            "images": {
              "hero": "/assets/Juzserv-mob/juzserv-banner.jpg",
              "desktop": [],
              "mobile": [],
              "tablet": [],
              "branding": [
                "/assets/Juzserv-mob/juzserv-banner.jpg"
              ]
            },
            "outcome": "The JuzServ identity includes a mark for the app and its marketing materials.",
            "lessons": "Creating an effective brand identity extends beyond designing a visually appealing logo. Every element—from typography and color to proportions and scalability—must communicate the brand’s purpose while remaining flexible across diverse platforms. This project reinforced the value of strategic thinking, simplicity, and consistency in building a lasting brand identity.\n\n💡 Logo Suggestion:\nThe red swoosh above the wordmark strongly resembles a car silhouette, which naturally communicates mobility or transportation. If JuzServ is intended to be a broader service marketplace (home services, repairs, cleaning, etc.), you may want to refine or simplify that element in future iterations so the identity feels less transport-specific and more representative of the wider range of services. If JuzServ is focused on vehicle-related services, then the current direction aligns well.",
            "nextProject": "koolice",
            "prevProject": "juzserv"
          },
          {
            "title": "KOOLICE Brand Identity",
            "slug": "koolice",
            "category": "Logo",
            "client": "KOOLICE",
            "year": "2026",
            "duration": "3 Days",
            "role": "Logo & Brand Identity Designer",
            "description": "KOOLICE is a vibrant ice cream brand created to deliver a fun, memorable, and premium dessert experience. The objective was to design a playful visual identity that appeals to families, children, and young adults while maintaining a clean, modern, and scalable brand presence.\n\nThe logo combines a cheerful ice cream illustration with a warm, approachable color palette, creating an identity that reflects happiness, freshness, and indulgence.",
            "tags": [
              "Logo Design",
              "Brand Identity",
              "Packaging Concept"
            ],
            "software": [
              "Adobe Illustrator",
              "Ideogram.ai"
            ],
            "thumbnail": "/assets/logo/koolice-logo.png",
            "challenge": "The primary challenge was to create a logo that instantly communicates the brand’s playful personality while remaining distinctive in the competitive food and dessert industry. The identity needed to work seamlessly across product packaging, storefront signage, social media, menus, delivery platforms, and promotional materials.\n\nIt was also important to balance illustration with typography to ensure the logo remained recognizable at both large and small sizes.",
            "solution": "The final logo features a colorful ice cream cone wrapped with a pair of embracing hands, symbolizing comfort, happiness, and the joy of sharing sweet moments. Bright, energetic colors were carefully selected to communicate freshness, fun, and premium quality, while the bold typography enhances visibility and brand recognition across digital and print applications.\n\nThe result is a memorable and friendly brand identity that captures the essence of the KOOLICE experience.",
            "process": {
              "research": "The creative process began by exploring branding trends within the dessert, café, and ice cream industries. Various concepts were evaluated to achieve the right balance between playful illustration and professional branding.\n\nResearch Focus:\n* Ice cream and dessert brand analysis\n* Color psychology for food branding\n* Mascot and illustration concepts\n* Typography exploration\n* Packaging visibility\n* Brand scalability",
              "wireframes": "The logo evolved through several creative stages:\n* Brand discovery\n* Moodboard creation\n* AI-assisted concept generation using Bolt.ai\n* Illustration refinement\n* Vector recreation in Bolt.ai\n* Typography selection\n* Color exploration\n* Final artwork and mockup presentation",
              "userFlow": "The identity was designed to:\n* Create a fun and memorable brand\n* Appeal to customers of all age groups\n* Communicate freshness and premium quality\n* Increase shelf and storefront visibility\n* Maintain consistency across digital and print media\n* Build long-term brand recognition",
              "typography": [
                "Bold Rounded Sans-serif (Brand Typography)",
                "Warm friendly supporting styles"
              ],
              "colorPalette": [
                {
                  "name": "Primary",
                  "hex": "#8B5CF6"
                },
                {
                  "name": "Secondary",
                  "hex": "#EC4899"
                },
                {
                  "name": "Accent",
                  "hex": "#FBBF24"
                },
                {
                  "name": "Background",
                  "hex": "#FFF5F5"
                },
                {
                  "name": "Surface",
                  "hex": "#FFFFFF"
                },
                {
                  "name": "Text",
                  "hex": "#78350F"
                }
              ]
            },
            "images": {
              "hero": "/assets/logo/koolice-logo.png",
              "desktop": [],
              "mobile": [],
              "tablet": [],
              "branding": [
                "/assets/logo/koolice-logo.png"
              ]
            },
            "outcome": "The Koolice identity pairs the logo with a consistent colour palette and typography.",
            "lessons": "This project demonstrated how combining AI-assisted ideation with professional design tools can accelerate the creative process without compromising quality. While Ideogram.ai helped generate initial concepts and creative inspiration, Adobe Illustrator was used to rebuild and refine the logo as a scalable vector, and Bolt.ai supported the presentation and mockups. The result is a polished, production-ready brand identity that balances creativity with professional execution.",
            "nextProject": "chola",
            "prevProject": "juzserv-logo"
          },
          {
            "title": "Chola Restaurant Brand Identity",
            "slug": "chola",
            "category": "Logo",
            "client": "Chola Restaurant",
            "year": "2026",
            "duration": "2 Weeks",
            "role": "Logo & Brand Identity Designer",
            "description": "Chola Restaurant is a South Indian restaurant brand inspired by the rich culinary heritage of the Chola Dynasty. The objective was to create a premium brand identity that blends traditional culture with modern elegance while reflecting the restaurant’s signature biryani and authentic South Indian cuisine.",
            "tags": [
              "Logo Design",
              "Brand Identity",
              "Restaurant Branding"
            ],
            "software": [
              "Adobe Illustrator",
              "Ideogram.ai"
            ],
            "thumbnail": "/assets/logo/chola-logo.png",
            "challenge": "The challenge was to design a logo that celebrates South Indian heritage while appealing to today’s dining audience. The identity needed to communicate authenticity, premium quality, and royal hospitality without appearing overly complex. It also had to maintain clarity and recognition across storefront signage, menus, food packaging, delivery applications, and social media platforms.",
            "solution": "The final identity features a royal crown integrated with a fork and spoon, symbolizing excellence in dining and hospitality. Decorative ornamental elements inspired by traditional South Indian architecture reinforce the brand’s cultural roots, while the gold color palette conveys luxury, warmth, and premium quality. The bilingual presentation further strengthens the restaurant’s local identity while appealing to a broader audience.",
            "process": {
              "research": "The design process began by studying South Indian heritage, royal emblems, premium restaurant branding, and traditional ornamental patterns. Multiple concepts were explored before refining the final identity that best represented the Chola legacy.\n\nResearch Focus:\n* Premium restaurant branding\n* South Indian cultural motifs\n* Chola Dynasty architecture\n* Luxury food brand identities\n* Typography exploration\n* Logo scalability across digital and print media",
              "wireframes": "The logo evolved through multiple creative stages:\n* Brand discovery\n* Moodboard creation\n* Historical and cultural research\n* Crown and cutlery concept exploration\n* Ornamental pattern design\n* Typography refinement\n* Gold color exploration\n* Final vector artwork and presentation",
              "userFlow": "The identity was designed to:\n* Celebrate South Indian heritage\n* Reflect premium dining experiences\n* Build strong brand recognition\n* Communicate trust and reliability\n* Maintain scalability across all brand touchpoints\n* Create a timeless restaurant identity",
              "typography": [
                "Serif-inspired display typeface (Brand Typography)",
                "Elegant supporting styles"
              ],
              "colorPalette": [
                {
                  "name": "Primary",
                  "hex": "#D4AF37"
                },
                {
                  "name": "Secondary",
                  "hex": "#1C1C1C"
                },
                {
                  "name": "Accent",
                  "hex": "#C2410C"
                },
                {
                  "name": "Background",
                  "hex": "#FDFBF7"
                },
                {
                  "name": "Surface",
                  "hex": "#FFFFFF"
                },
                {
                  "name": "Text",
                  "hex": "#111827"
                }
              ]
            },
            "images": {
              "hero": "/assets/logo/chola-logo.png",
              "desktop": [],
              "mobile": [],
              "tablet": [],
              "branding": [
                "/assets/logo/chola-logo.png"
              ]
            },
            "outcome": "The Chola identity includes a logo and applications of the mark across brand materials.",
            "lessons": "This project highlighted the importance of balancing cultural storytelling with contemporary design principles. Every visual element—from the crown and ornamental details to the carefully chosen typography and color palette—was crafted to communicate heritage, quality, and hospitality. Using Adobe Illustrator enabled precise vector construction, while Ideogram.ai supported creative visual ideation. The result is a polished, production-ready identity suitable for both print and digital applications.",
            "nextProject": "farmbaskets",
            "prevProject": "koolice"
          },
          {
            "title": "Farm Baskets",
            "slug": "farmbaskets",
            "category": "Website",
            "client": "Farm Baskets UAE",
            "year": "2026",
            "duration": "2 to 3 Months",
            "role": "Lead UI/UX Designer & Front-end Designer",
            "description": "Farm Baskets is a premium e-commerce platform specializing in artisan chocolates, roasted nuts, gourmet gift boxes, and farm-fresh products across the UAE. The objective of this redesign was to create a modern shopping experience that reflects the brand’s premium positioning while improving product discovery, customer engagement, and conversion.\n\nThe redesign focused on elegant visuals, intuitive navigation, responsive layouts, and a seamless purchasing journey that highlights product quality and craftsmanship.",
            "tags": [
              "E-Commerce Website",
              "UI/UX Design",
              "Responsive Web Experience",
              "Bolt.ai (historical project tool)"
            ],
            "software": [
              "Bolt.ai (historical project tool)"
            ],
            "thumbnail": "/assets/farm/farmbaskets-logo.png",
            "challenge": "The existing shopping experience needed to better communicate the premium quality of the products while making browsing and purchasing more intuitive. Product categories, promotional sections, and featured collections required a stronger visual hierarchy to help customers quickly discover chocolates, nuts, gift boxes, and seasonal offerings.\n\nAnother challenge was ensuring a consistent shopping experience across desktop, tablet, and mobile devices without compromising performance or usability.",
            "solution": "The redesigned website introduces a clean, premium interface that combines high-quality product imagery with modern typography and spacious layouts. A simplified navigation system, organized product categories, responsive product cards, and strategically placed call-to-action sections create an engaging shopping experience. The design emphasizes visual storytelling, making every product collection feel luxurious while encouraging users to explore, discover, and purchase with confidence.",
            "process": {
              "research": "The design process included competitor analysis across premium food retailers, gourmet gift stores, and e-commerce transactions.\n\nResearch Focus:\n* Premium food & gourmet brand analysis\n* E-commerce user behaviour\n* Product discovery experience\n* Responsive shopping experience\n* Visual merchandising\n* Conversion-focused layouts",
              "wireframes": "Wireframe Flow Structure:\n* Homepage\n* Featured Collections\n* Product Categories\n* Product Listing\n* Product Detail Page\n* Shopping Cart\n* Checkout\n* Order Confirmation",
              "userFlow": "Home → Browse Categories → Explore Products → View Product Details → Add to Cart → Secure Checkout → Order Confirmation",
              "typography": [
                "Modern sans-serif (Optimized for digital commerce)"
              ],
              "colorPalette": [
                {
                  "name": "Primary",
                  "hex": "#1E3A2F"
                },
                {
                  "name": "Secondary",
                  "hex": "#D4AF37"
                },
                {
                  "name": "Accent",
                  "hex": "#D97706"
                },
                {
                  "name": "Background",
                  "hex": "#FDFBF7"
                },
                {
                  "name": "Surface",
                  "hex": "#FFFFFF"
                },
                {
                  "name": "Text",
                  "hex": "#2D3748"
                }
              ]
            },
            "images": {
              "hero": "/assets/farm/farmbaskets-logo.png",
              "desktop": [
                "/assets/farm/farmbaskets-01.png",
                "/assets/farm/farmbaskets-02.png",
                "/assets/farm/farmbaskets-03.png",
                "/assets/farm/farmbaskets-04.png",
                "/assets/farm/farmbaskets-05.png"
              ],
              "mobile": [],
              "tablet": [],
              "branding": []
            },
            "outcome": "The storefront groups products into categories and carries the Farmbaskets identity through the shopping journey.",
            "lessons": "This project reinforced the importance of balancing aesthetics with usability in premium e-commerce experiences. Thoughtful typography, generous spacing, compelling product imagery, and a clear content hierarchy all contribute to building customer trust and encouraging purchases. Designing with responsiveness and scalability in mind ensures the platform can continue to evolve as the product catalog and business grow.",
            "nextProject": "haratan-servicing",
            "prevProject": "chola"
          },
          {
            "title": "Haratan Servicing",
            "slug": "haratan-servicing",
            "category": "Mobile App",
            "client": "Haratan Servicing Pte Ltd",
            "year": "2026",
            "duration": "4 - 6 Months",
            "role": "Mobile App UI/UX Design",
            "description": "Haratan Servicing is a modern digital remittance platform designed to simplify international money transfers for both individual and corporate customers in Singapore. The application provides secure onboarding, multi-currency conversion, beneficiary management, transaction tracking, and seamless cross-border payments through an intuitive mobile experience.",
            "tags": [
              "Fintech",
              "Remittance",
              "Mobile App",
              "Singapore Payment"
            ],
            "software": [
              "Figma"
            ],
            "thumbnail": "/assets/haratan/haratan-logo.jpg",
            "challenge": "International remittance services often involve lengthy registration processes, complex identity verification, and confusing transaction flows. Users frequently struggle with multiple verification steps, beneficiary management, currency conversions, and payment confirmations, resulting in lower completion rates and reduced user trust.\n\nThe challenge was to create a platform that delivers a fast, secure, and transparent remittance experience while complying with Singapore’s financial regulations and KYC requirements.",
            "solution": "We designed a clean, user-friendly remittance application focused on speed, trust, and simplicity. The experience includes dedicated onboarding flows for both Customer and Corporate users, secure OTP authentication, guided KYC verification, real-time exchange rate conversion, beneficiary management, and transaction history.\n\nThe interface uses a modern purple gradient identity with clean typography, intuitive form layouts, and simplified navigation, allowing users to complete international transfers with minimal effort.",
            "process": {
              "research": "Our design process focused on understanding the behaviour of international workers, expatriates, and businesses regularly sending money abroad.\n\nKey Research Insights\n\n* Users wanted a faster registration process with minimal form filling.\n* Trust and security were the biggest decision factors when choosing a remittance platform.\n* Exchange rates and transaction fees needed to be clearly visible before payment.\n* Beneficiary management had to be simple for repeat transfers.\n* Real-time transaction tracking significantly improved user confidence.\n\nThese findings helped shape a streamlined user journey with clear visual hierarchy and step-by-step guidance throughout the application.",
              "wireframes": "Splash Screen -> Customer / Corporate Selection -> Login / Sign Up -> OTP Verification -> Personal Information -> Address Details -> Identity Verification (NRIC Upload) -> Selfie Verification -> Home Dashboard -> Currency Conversion -> Add Beneficiary -> Review Transfer -> Payment Selection -> Transfer Success -> Transaction History -> Profile & Account Settings",
              "userFlow": "Launch App -> Select Customer Type -> Register / Login -> Verify Mobile Number -> Complete KYC -> Upload Identity Documents -> Take Selfie Verification -> Access Dashboard -> Choose Currency -> Enter Transfer Amount -> Select Beneficiary -> Review Transaction -> Choose Payment Method -> Confirm Payment -> Transfer Successful -> Track Transaction Status",
              "typography": [
                "Poppins",
                "Asap"
              ],
              "colorPalette": [
                {
                  "name": "Primary",
                  "hex": "#741CF8"
                },
                {
                  "name": "Secondary",
                  "hex": "#10B981"
                },
                {
                  "name": "Accent",
                  "hex": "#EF4444"
                },
                {
                  "name": "Background",
                  "hex": "#0B0F19"
                },
                {
                  "name": "Surface",
                  "hex": "#1E293B"
                },
                {
                  "name": "Text",
                  "hex": "#FFFFFF"
                }
              ]
            },
            "images": {
              "hero": "/assets/haratan/haratan-logo.jpg",
              "desktop": [],
              "mobile": [
                "/assets/haratan/02haratan.jpg",
                "/assets/haratan/03haratan.jpg",
                "/assets/haratan/04haratan.jpg",
                "/assets/haratan/05haratan.jpg",
                "/assets/haratan/06haratan.jpg",
                "/assets/haratan/07haratan.jpg",
                "/assets/haratan/08haratan.jpg",
                "/assets/haratan/09haratan.jpg",
                "/assets/haratan/10haratan.jpg",
                "/assets/haratan/11haratan.jpg",
                "/assets/haratan/12haratan.jpg"
              ],
              "tablet": [],
              "branding": [
                "/assets/haratan/haratan-logo.jpg"
              ]
            },
            "outcome": "The screens map out recipient selection, transfer details and transaction status.",
            "lessons": "Reducing onboarding friction while adhering to strict KYC compliance is key. Clear visual feedback loops, step-by-step progress tracking, and transparent fee disclosures are critical for user adoption.",
            "nextProject": "asset-lite",
            "prevProject": "farmbaskets"
          },
          {
            "title": "Asset Lite",
            "slug": "asset-lite",
            "category": "Mobile App",
            "client": "Asset Lite Ltd",
            "year": "2025",
            "duration": "4 - 6 Months",
            "role": "Mobile App UI/UX Design",
            "description": "Asset Lite is a smart mobile asset management platform designed to help organizations efficiently track, manage, and audit physical assets across multiple departments and locations. The application enables real-time inventory monitoring, QR/Barcode scanning, audit management, asset assignment, and comprehensive reporting, ensuring complete visibility throughout the asset lifecycle.",
            "tags": [
              "Asset Tracking",
              "Inventory",
              "Mobile App",
              "Enterprise UI"
            ],
            "software": [
              "Adobe Photoshop"
            ],
            "thumbnail": "/assets/asset/asset-logo.jpg",
            "challenge": "Many organizations still rely on spreadsheets or outdated desktop systems to manage their assets, resulting in inaccurate inventories, duplicate records, misplaced equipment, and time-consuming audit processes. Manual asset verification often increases operational costs and reduces inventory accuracy.\n\nThe challenge was to design a mobile-first solution that simplifies asset tracking while enabling faster audits, accurate inventory management, and real-time reporting across departments.",
            "solution": "We designed a modern enterprise asset management application that combines intuitive navigation with powerful inventory management capabilities. The platform enables secure authentication, real-time dashboard analytics, QR/Barcode scanning, inventory filtering, department-wise asset management, audit workflows, and detailed reporting.\n\nThe clean interface, supported by a green-themed design system, provides quick access to critical information while helping administrators complete audits faster and with greater accuracy.",
            "process": {
              "research": "Our research focused on facility managers, IT administrators, inventory coordinators, and healthcare operations teams responsible for managing large volumes of physical assets.\n\nKey Research Insights\n\n* Most audit time was spent manually locating assets.\n* Users required instant asset identification through QR or Barcode scanning.\n* Department-wise categorization significantly improved inventory management.\n* Real-time audit progress helped reduce verification errors.\n* Dashboard summaries were preferred over lengthy reports for daily monitoring.\n\nThese findings influenced a mobile-first experience with simplified navigation, scan-first workflows, and real-time inventory insights.",
              "wireframes": "Splash Screen\n        ↓\nSecure Login\n        ↓\nDashboard\n        ↓\nInventory Overview\n        ↓\nSearch & Filter Assets\n        ↓\nAsset Details\n        ↓\nQR / Barcode Scanner\n        ↓\nAsset Verification\n        ↓\nDepartment Audit\n        ↓\nAssign / Add Assets\n        ↓\nAudit Summary\n        ↓\nAudit Completion\n        ↓\nAudit History\n        ↓\nProfile & Settings",
              "userFlow": "Login\n      ↓\nOpen Dashboard\n      ↓\nView Inventory Statistics\n      ↓\nSelect Department\n      ↓\nScan Asset QR Code\n      ↓\nVerify Asset Information\n      ↓\nMark Available / Missing\n      ↓\nAssign or Update Asset\n      ↓\nComplete Department Audit\n      ↓\nReview Audit Summary\n      ↓\nSubmit Audit\n      ↓\nView Audit History",
              "typography": [
                "Poppins",
                "Inter"
              ],
              "colorPalette": [
                {
                  "name": "Primary",
                  "hex": "#10B981"
                },
                {
                  "name": "Secondary",
                  "hex": "#3B82F6"
                },
                {
                  "name": "Accent",
                  "hex": "#F59E0B"
                },
                {
                  "name": "Background",
                  "hex": "#F8FAFC"
                },
                {
                  "name": "Surface",
                  "hex": "#FFFFFF"
                },
                {
                  "name": "Text",
                  "hex": "#1F2937"
                }
              ]
            },
            "images": {
              "hero": "/assets/asset/asset-logo.jpg",
              "desktop": [],
              "mobile": [
                "/assets/asset/01asset.jpg",
                "/assets/asset/02asset.jpg",
                "/assets/asset/03asset.jpg",
                "/assets/asset/04asset.jpg",
                "/assets/asset/05asset.jpg",
                "/assets/asset/06asset.jpg",
                "/assets/asset/07asset.jpg",
                "/assets/asset/08asset.jpg",
                "/assets/asset/09asset.jpg",
                "/assets/asset/10asset.jpg",
                "/assets/asset/11asset.jpg"
              ],
              "tablet": [],
              "branding": [
                "/assets/asset/asset-logo.jpg"
              ]
            },
            "outcome": "The interface brings asset records, barcode scanning and inventory checks into one mobile workflow.",
            "lessons": "Barcode validation and sync status need to be visible during an inventory check.",
            "nextProject": "jay-and-b-trading",
            "prevProject": "haratan-servicing"
          },
          {
            "title": "Jay & B Trading",
            "slug": "jay-and-b-trading",
            "category": "Mobile App",
            "client": "Jay & B Trading",
            "year": "2025",
            "duration": "4 - 6 Months",
            "role": "Mobile App UI/UX Design",
            "description": "A modern B2B trade booking and sales representative mobile application for managing inventories, invoices, outlet configurations, and order pipelines.",
            "tags": [
              "B2B",
              "Mobile App",
              "Logistics & Trade",
              "Inventory Management"
            ],
            "software": [
              "Adobe XD"
            ],
            "thumbnail": "/assets/jay/jblogo.jpg",
            "challenge": "Jay & B Trading reps and clients struggled with slow order tracking and manual invoice reconciliation. Navigating dynamic pricing tiers, warehouse inventories, and outlets caused major order pipeline bottlenecks, particularly when changing delivery destinations.",
            "solution": "We designed a streamlined sales agent dashboard showing active invoices and pending order totals in color-coded widgets. We implemented an intuitive, multi-tab layout for real-time inventory checking, along with instant cart notifications that guide representatives when switching between retail outlets.",
            "process": {
              "research": "The design addresses the risk of submitting an order for the wrong outlet.",
              "wireframes": "Developed a layout mapping out dashboard summaries, dynamic item listings, and a simplified shopping cart interface designed for high-contrast mobile readability.",
              "userFlow": "Sales Rep Dashboard -> View Products -> Add items to Cart -> Select Destination -> Outlet Validation Alert -> Checkout and Invoice Creation.",
              "typography": [
                "Manrope",
                "Inter"
              ],
              "colorPalette": [
                {
                  "name": "Primary",
                  "hex": "#880825"
                },
                {
                  "name": "Secondary",
                  "hex": "#0A2540"
                },
                {
                  "name": "Accent",
                  "hex": "#FBBF24"
                },
                {
                  "name": "Background",
                  "hex": "#F8FAFC"
                },
                {
                  "name": "Surface",
                  "hex": "#FFFFFF"
                },
                {
                  "name": "Text",
                  "hex": "#111827"
                }
              ]
            },
            "images": {
              "hero": "/assets/jay/jblogo.jpg",
              "desktop": [],
              "mobile": [
                "/assets/jay/jb01.png",
                "/assets/jay/jb02.png",
                "/assets/jay/jb03.png",
                "/assets/jay/jb04.png",
                "/assets/jay/jb05.png",
                "/assets/jay/jb06.png"
              ],
              "tablet": [],
              "branding": [
                "/assets/jay/jblogo.jpg"
              ]
            },
            "outcome": "The order flow includes an outlet-switch warning so sales agents can check the destination before submitting an order.",
            "lessons": "Field agents need clear validation patterns. Preventing wrong cart associations when switching clients is critical to avoiding warehouse shipping errors.",
            "nextProject": "rhonexpress",
            "prevProject": "asset-lite"
          },
          {
            "title": "Rhônexpress",
            "slug": "rhonexpress",
            "category": "Mobile App",
            "client": "Rhônexpress",
            "year": "2024",
            "duration": "4 - 6 Months",
            "role": "Mobile App UI/UX Design",
            "description": "A premium redesign of the Rhônexpress train-to-airport transit mobile application, streamlining ticket booking, digital boarding passes, and multi-modal transit schedules.",
            "tags": [
              "Transit",
              "Mobile App",
              "Ticketing",
              "Airport Shuttle"
            ],
            "software": [
              "Figma"
            ],
            "thumbnail": "/assets/rhone/rhonexpress-logo.jpg",
            "challenge": "The original Rhônexpress application suffered from complex navigation and a clunky ticketing flow. Passengers rushing to catch flights or trains struggled to quickly purchase passes, view upcoming schedules, or access their active tickets under high-stress travel conditions.",
            "solution": "We designed a streamlined, high-contrast interface focusing on the core utility: purchasing and displaying tickets. By adding a prominent 'Buy tickets' action, a swipeable live ticket carousel with QR codes, and real-time departure/arrival boards for both flights and trains, we reduced the booking friction to just three taps.",
            "process": {
              "research": "The design focuses on access to tickets during a journey.",
              "wireframes": "Iterated on a bottom-navigation design to keep high-priority pages (Planes, Trains, Cart) accessible. We grouped the ticket purchase options into a clean, scrollable shop page with clear quantity adjusters.",
              "userFlow": "Home Dashboard -> Select Stations -> Buy Tickets (Shop) -> Adjust Quantities -> Review Cart & Checkout -> Instant Ticket QR on Home.",
              "typography": [
                "Outfit",
                "Inter"
              ],
              "colorPalette": [
                {
                  "name": "Primary",
                  "hex": "#E11D48"
                },
                {
                  "name": "Secondary",
                  "hex": "#1E293B"
                },
                {
                  "name": "Accent",
                  "hex": "#0284C7"
                },
                {
                  "name": "Background",
                  "hex": "#F1F5F9"
                },
                {
                  "name": "Surface",
                  "hex": "#FFFFFF"
                },
                {
                  "name": "Text",
                  "hex": "#0F172A"
                }
              ]
            },
            "images": {
              "hero": "/assets/rhone/rhonexpress-logo.jpg",
              "desktop": [],
              "mobile": [
                "/assets/rhone/rhonexpress-home01.png",
                "/assets/rhone/rhonexpress-planes02.png",
                "/assets/rhone/rhonexpress-trains03.png",
                "/assets/rhone/rhonexpress-cart04.png",
                "/assets/rhone/rhonexpress-shop05.png"
              ],
              "tablet": [],
              "branding": [
                "/assets/rhone/rhonexpress-logo.jpg"
              ]
            },
            "outcome": "The concept places a QR ticket on the home screen alongside transit information.",
            "lessons": "Designing for travelers requires extreme clarity and speed. Large target areas, minimal steps to purchase, and immediate offline availability of purchased tickets (QR codes) are essential to prevent anxiety during departures.",
            "nextProject": "riyadh-tamil-sangam",
            "prevProject": "jay-and-b-trading"
          }
        ],

        activeProject: null,
        activeSection: 'home',
        imageRatio: 1,
        copiedText: null,

        // Lightbox state
        activeImage: null,
        zoomScale: 1,
        allProjectImages: [],

        init() {
          const title = document.title;
          this.$watch('currentRoute', route => {
            if (route !== 'project') document.title = route === 'resume' ? 'Résumé | ' + title : title;
          });
          this.$watch('activeImage', image => {
            document.body.classList.toggle('modal-open', !!image);
            if (image) window.portfolioScroll?.stop(); else window.portfolioScroll?.start();
            if (image) this.$nextTick(() => { if (!this.$refs.closePreview?.closest('[role=dialog]')?.contains(document.activeElement)) this.$refs.closePreview.focus(); });
            else this.previewTrigger?.focus({ preventScroll: true });
          });
          // Adjust absolute paths of images to be relative paths (remove leading slash)
          this.projects.forEach(p => {
            if (p.thumbnail.startsWith('/')) p.thumbnail = p.thumbnail.substring(1);
            if (p.images.hero && p.images.hero.startsWith('/')) p.images.hero = p.images.hero.substring(1);
            ['desktop', 'mobile', 'tablet', 'branding'].forEach(key => {
              if (p.images[key]) {
                p.images[key] = p.images[key].map(img => img.startsWith('/') ? img.substring(1) : img);
              }
            });
          });

          // Stable role text avoids unexpected layout changes.

          // Scrolled listener for Header
          window.addEventListener('scroll', () => {
            this.scrolled = window.scrollY > 20;
          });

          window.addEventListener('popstate', () => {
            this.activeImage = null;
            if (location.hash) this.handleInitialHash();
            else this.currentRoute = 'home';
          });
          this.handleInitialHash();
        },

        showResume() {
          this.mobileMenuOpen = false;
          this.currentRoute = 'resume';
          this.$nextTick(() => document.getElementById('resume-heading')?.focus({ preventScroll: true, focusVisible: false }));
          if (location.hash !== '#resume') history.pushState(null, '', '#resume');
          window.scrollTo({ top: 0, behavior: 'instant' });
        },
        handleInitialHash() {
          if (location.hash === '#resume') return this.showResume();
          if (window.location.hash) {
            const hash = window.location.hash.replace('#', '');
            // If it's a project slug, open it
            const proj = this.projects.find(p => p.slug === hash);
            if (proj) {
              this.openProject(proj);
            } else {
              this.currentRoute = 'home';
              this.$nextTick(() => {
                this.scrollToSection(hash);
              });
            }
          }
        },

        navigateHome() {
          this.currentRoute = 'home';
          this.activeSection = 'home';
          window.connectedJourney?.reset();
          window.location.hash = '';
          window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
        },

        handleNavClick(item) {
          this.mobileMenuOpen = false;
          if (item.isHash) {
            this.currentRoute = 'home';
            this.$nextTick(() => {
              this.scrollToSection(item.id);
            });
          }
        },

        isActive(item) {
          return this.currentRoute === 'home' && this.activeSection === item.id;
        },

        scrollToSection(id) {
          const el = document.getElementById(id);
          if (el) {
            this.activeSection = id;
            if(window.portfolioStory) window.portfolioStory.goToSection(id);
            else el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
            if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
          }
        },

        filteredProjects() {
          return this.projects.filter(project => {
            const matchesCategory =
              this.selectedCategory === "All" ||
              (this.selectedCategory === "UI/UX Design" && project.category !== "Logo") ||
              project.category.toLowerCase() === this.selectedCategory.toLowerCase();

            const matchesSearch =
              project.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
              project.description.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
              [project.role, ...project.software, ...project.tags].some(tag => tag.toLowerCase().includes(this.searchQuery.toLowerCase()));

            return matchesCategory && matchesSearch;
          });
        },

        previews(project) {
          const { desktop, mobile } = project.images;
          if (project.category === 'Website' && desktop?.length) {
            const optimized = { 'flowery-website':'assets/previews/flowery.webp', 'farmbaskets':'assets/previews/farmbaskets.webp', 'riyadh-tamil-sangam':'assets/previews/riyadh.webp' };
            return [optimized[project.slug] || desktop[0]];
          }
          if (project.category === 'Mobile App' && mobile?.length) return (project.slug === 'asset-lite' ? mobile.slice(1, 4) : mobile.slice(0, 3));
          return [project.thumbnail];
        },

        openProject(project) {
          document.title = project.title + ' | Syed Baduralam Hussaini';
          this.activeProject = project;
          this.currentRoute = 'project';
          window.scrollTo({ top: 0, behavior: 'instant' });
          if (location.hash !== '#' + project.slug) history.pushState(null, '', '#' + project.slug);
          this.$nextTick(() => document.getElementById('project-heading')?.focus({ preventScroll: true }));

          // Load lightbox images
          const imgs = [];
          if (project.category === "Mobile App") {
            // For mobile app, only show screenshots, exclude hero banner and branding
            if (project.images.mobile) imgs.push(...project.images.mobile);
            this.allProjectImages = imgs.filter(img =>
              !img.toLowerCase().includes('logo') &&
              !img.toLowerCase().includes('banner') &&
              !img.toLowerCase().includes('brand')
            );
          } else if (project.category === "Logo") {
            // For logo projects, show branding assets (including logos and brand collateral)
            if (project.images.branding) imgs.push(...project.images.branding);
            if (project.images.hero) imgs.push(project.images.hero);
            this.allProjectImages = [...new Set(imgs)];
          } else {
            // For other categories, include desktop, mobile, tablet screenshots
            if (project.images.desktop) imgs.push(...project.images.desktop);
            if (project.images.mobile) imgs.push(...project.images.mobile);
            if (project.images.tablet) imgs.push(...project.images.tablet);
            this.allProjectImages = imgs.filter(img =>
              !img.toLowerCase().includes('logo') &&
              !img.toLowerCase().includes('banner') &&
              !img.toLowerCase().includes('brand')
            );
          }
        },

        getProjectTitle(slug) {
          const p = this.projects.find(proj => proj.slug === slug);
          return p ? p.title : '';
        },

        navigateProject(slug) {
          const p = this.projects.find(proj => proj.slug === slug);
          if (p) {
            this.openProject(p);
          }
        },

        async copyToClipboard(text, key) {
          try { await navigator.clipboard.writeText(text); }
          catch { const e = document.createElement('textarea'); e.value=text; e.style.position='fixed'; e.style.opacity='0'; document.body.append(e); e.select(); const ok=document.execCommand('copy'); e.remove(); if (!ok) return; }
          this.copiedText = key;
          setTimeout(() => this.copiedText = null, 2000);
        },
        trapTab(event) {
          if (!this.activeImage) return;
          const items=[...event.currentTarget.querySelectorAll('button:not([disabled])')].filter(el=>el.offsetWidth);
          if (!items.length) return;
          if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus(); }
          else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus(); }
        },

        // Lightbox functions
        openLightbox(img, trigger) {
          this.previewTrigger = trigger;
          this.activeImage = img;
          this.zoomScale = 1;
        },

        prevImage() {
          if (!this.activeImage) return;
          const currentIndex = this.allProjectImages.indexOf(this.activeImage);
          const prevIndex = (currentIndex - 1 + this.allProjectImages.length) % this.allProjectImages.length;
          this.activeImage = this.allProjectImages[prevIndex];
          this.zoomScale = 1;
        },

        nextImage() {
          if (!this.activeImage) return;
          const currentIndex = this.allProjectImages.indexOf(this.activeImage);
          const nextIndex = (currentIndex + 1) % this.allProjectImages.length;
          this.activeImage = this.allProjectImages[nextIndex];
          this.zoomScale = 1;
        }
      };
    }

