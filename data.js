// DDF pooled-fund programs and co-funders.
// Each roster is taken from the cited source. "Doris Duke Foundation" (DDF) is in every program.
// Areas use the official DDF program names: Arts, Child Well-being, Environment, Medical Research.
// "Cross-program" marks a fund that is not tied to one DDF program.
window.DDF_DATA = {
  center: "Doris Duke Foundation",
  areas: [
    { id: "Arts", color: "#6a4ce2" },
    { id: "Child Well-being", color: "#f2a600" },
    { id: "Environment", color: "#00b894" },
    { id: "Medical Research", color: "#ec4647" },
    { id: "Cross-program", color: "#8c8c8c" }
  ],
  programs: [
    {
      id: "artist-relief", name: "Artist Relief", area: "Arts", year: 2020,
      amount: "$25M raised", admin: "Coalition of 7 arts grantmakers (Creative Capital, USA, FCA and others)",
      blurb: "Emergency $5,000 grants to artists hit by COVID-19. Mellon gave a $5M seed gift, matched by more than 20 foundations; a 2021 round was led by the Rauschenberg Foundation.",
      sources: [
        { t: "Artist Relief — About", u: "https://www.artistrelief.org/about" },
        { t: "Academy of American Poets press release (Apr 8, 2020)", u: "https://poets.org/coalition-arts-funders-launches-emergency-artist-relief-fund" }
      ],
      funders: ["Mellon", "7|G Foundation", "Gottlieb Foundation", "Amazon Literary Partnership", "Warhol Foundation", "Arison Arts", "Emily Hall Tremaine", "Ford", "Frankenthaler Foundation", "Jerome Foundation", "Joan Mitchell Foundation", "Knight", "Kraus Family Foundation", "Neiman Foundation", "Metabolic Studio", "Mike Kelley Foundation", "Open Society", "Pritzker Pucker", "Salomon Family Foundation", "Rauschenberg Foundation", "Hostetler-Wrigley", "Teiger Foundation", "Wallace Foundation", "de Kooning Foundation", "Lily Auchincloss", "DeWitt Stern", "Imperfect Family Foundation", "Kinkade Family Foundation", "Schneemann Foundation", "Tawney Foundation"]
    },
    {
      id: "nyc-covid", name: "NYC COVID-19 Response & Impact Fund", area: "Cross-program", year: 2020,
      amount: "$75M from 18 founders (>$110M total)", admin: "New York Community Trust; loans by Nonprofit Finance Fund",
      blurb: "Grants and interest-free loans to New York City social-service and arts nonprofits during the pandemic.",
      sources: [
        { t: "Bloomberg Philanthropies launch release", u: "https://www.bloomberg.org/?p=6407" },
        { t: "Carnegie Corporation update (Jul 29, 2020)", u: "https://carnegie.org/?p=2087" }
      ],
      funders: ["Bloomberg", "Carnegie Corporation", "Ford", "Cooney & Peterson Fund", "Griffin Charitable Fund", "JPB Foundation", "Estée Lauder Foundation", "Mellon", "NY Community Trust", "Jennifer & Jonathan Soros", "Stryker & Randjelović", "Revson Foundation", "Robin Hood", "Rockefeller Brothers Fund", "Laurie M. Tisch Fund", "UJA-Federation", "Wells Fargo Foundation"]
    },
    {
      id: "frcs", name: "COVID-19 Fund to Retain Clinical Scientists", area: "Medical Research", year: 2021,
      amount: "$12.1M to 22 medical schools", admin: "Doris Duke Foundation",
      blurb: "One-time grants helping early-career researchers keep working while caregiving demands rose during COVID-19.",
      sources: [
        { t: "DDF program page", u: "https://dorisduke.org/funding-areas/medical-research/fund-to-retain-clinical-scientists" },
        { t: "Duke Pediatrics announcement (Nov 17, 2021)", u: "https://pediatrics.duke.edu/news/duke-awarded-grant-through-covid-19-fund-retain-clinical-scientists" }
      ],
      funders: ["American Heart Assoc.", "Burroughs Wellcome Fund", "Templeton Foundation", "Rita Allen Foundation", "Walder Foundation"]
    },
    {
      id: "catalyst", name: "Catalyst Fund (landscape conservation)", area: "Environment", year: 2021,
      amount: "Not disclosed", admin: "Network for Landscape Conservation",
      blurb: "Grants that build the capacity of place-based landscape conservation partnerships, with a portion for Tribal-led work. 2021 is the earliest grant round in this dataset.",
      sources: [
        { t: "Catalyst Fund 2024 grant descriptions", u: "https://landscapeconservation.org/wp-content/uploads/2017/12/Catalyst-Fund_2024-Grant-Descriptions_FINAL.pdf" },
        { t: "Catalyst Fund 2021 grant descriptions", u: "https://landscapeconservation.org/wp-content/uploads/2017/12/Catalyst-Fund_2021-Grant-Descriptions_FINAL.pdf" }
      ],
      funders: ["Hewlett"]
    },
    {
      id: "tribal", name: "Tribal Nations Conservation Pledge", area: "Environment", year: 2023,
      amount: "$102.5M (DDF: $32M)", admin: "Native Americans in Philanthropy & Biodiversity Funders Group",
      blurb: "Fifteen philanthropies pledged support for conservation led by Tribes and inter-Tribal organizations, announced at the White House.",
      sources: [
        { t: "DDF press release (Mar 21, 2023)", u: "https://www.dorisduke.org/news/doris-duke-foundation-and-partners-announce-over-100-million-for-tribal-led-conservation" },
        { t: "Philanthropy New York — full funder list", u: "https://philanthropynewyork.org/node/39933" }
      ],
      funders: ["Alaska Conservation Fdn.", "Christensen Fund", "Decolonizing Wealth", "Moore", "Grousemont Foundation", "J.M. Kaplan Fund", "Packard", "Resources Legacy Fund", "Re:wild", "Walton Family", "Water Foundation", "Wilburforce", "Hewlett", "Wyss"]
    },
    {
      id: "think-of-us", name: "Think of Us (Audacious Project)", area: "Child Well-being", year: 2023,
      amount: "$47.5M over 5 years", admin: "The Audacious Project (TED)",
      blurb: "Funding for Think of Us to redesign child-welfare systems with people who have lived experience of foster care.",
      sources: [
        { t: "Inside Philanthropy (May 2023)", u: "https://www.insidephilanthropy.com/home/2023/5/11/an-audacious-effort-to-transform-the-foster-care-system-gets-a-big-funding-boost" },
        { t: "Annie E. Casey Foundation blog", u: "https://aecf.org/blog/think-of-us-to-expand-its-efforts-with-investment-from-the-audacious-project" }
      ],
      funders: ["Audacious Project", "Annie E. Casey", "Hilton", "Aviv Foundation"]
    },
    {
      id: "opt-in", name: "OPT-In for Families", area: "Child Well-being", year: 2024,
      amount: "$33M across 4 sites", admin: "Doris Duke Foundation",
      blurb: "Tests new ways to support families before problems escalate, in Kentucky, Oregon, South Carolina and Washington, D.C.",
      sources: [
        { t: "Inside Philanthropy (Apr 2024)", u: "https://www.insidephilanthropy.com/home/2024-4-15-the-doris-duke-charitable-foundation-stands-up-an-initiative-to-transform-the-child-welfare-system" }
      ],
      funders: ["Duke Endowment", "Aviv Foundation"]
    },
    {
      id: "pathways", name: "Collective to Strengthen Pathways for Health Research", area: "Medical Research", year: 2024,
      amount: "Not disclosed", admin: "Doris Duke Foundation (lead)",
      blurb: "A funder collective building the field of health solutions science: research on preventing disease and improving care.",
      sources: [
        { t: "DDF Strengthening Pathways page", u: "https://www.dorisduke.org/StrengtheningPathways" },
        { t: "Chicago CARE — member list", u: "https://voices.uchicago.edu/ccare" }
      ],
      funders: ["American Cancer Society", "American Heart Assoc.", "Burroughs Wellcome Fund", "Dana Foundation", "Donaghue Foundation", "Prebys Foundation", "Robertson Foundation", "Susan G. Komen"]
    },
    {
      id: "humanity-ai", name: "Humanity AI", area: "Arts", year: 2025,
      amount: "$500M over 5 years", admin: "Rockefeller Philanthropy Advisors (pooled fund)",
      blurb: "A ten-foundation coalition funding a people-centered future for AI. DDF has no AI program; it is placed under Arts because of its humanities and creativity focus.",
      sources: [
        { t: "MacArthur press release (Oct 14, 2025)", u: "https://www.macfound.org/press/press-releases/humanity-ai-commits-500-million-to-build-a-people-centered-future-for-ai" },
        { t: "Omidyar Network announcement", u: "https://omidyar.com/?p=30473" }
      ],
      funders: ["MacArthur", "Omidyar", "Ford", "Lumina", "Kapor", "Mellon", "Mozilla", "Siegel Family Endowment", "Packard"]
    },
    {
      id: "amt", name: "Artists Make Technology", area: "Arts", year: 2026,
      amount: "$11M goal over 3 years", admin: "Mozilla Foundation & DDF",
      blurb: "Funds performing artists who build technology. Hewlett and Ford joined at launch; MacArthur and Omidyar joined later.",
      sources: [
        { t: "DDF announcement (Jan 7, 2026)", u: "https://dorisduke.org/news/doris-duke-foundation-and-mozilla-foundation-announce-usd6-5m-commitment-to-ensure-performing-artists-are-at-the-center-of-technology-innovation" },
        { t: "Mozilla Foundation — AMT", u: "https://www.mozillafoundation.org/ca/artists-make-technology/" }
      ],
      funders: ["Mozilla", "Hewlett", "Ford", "MacArthur", "Omidyar"]
    },
    {
      id: "ford-tech", name: "Performing-arts technology grants", area: "Arts", year: 2026,
      amount: "Not disclosed per grant", admin: "Doris Duke Foundation",
      blurb: "Five grants for technology infrastructure in the performing arts, announced in partnership with the Ford Foundation.",
      sources: [
        { t: "DDF announcement (Jul 6, 2026)", u: "https://www.dorisduke.org/news/doris-duke-foundation-announces-new-grants-supporting-technology-infrastructure-in-the-performing-arts" }
      ],
      funders: ["Ford"]
    }
  ],
  // Full names shown in the detail panel
  fullNames: {
    "Mellon": "Andrew W. Mellon Foundation", "Ford": "Ford Foundation", "Hewlett": "William and Flora Hewlett Foundation",
    "MacArthur": "John D. and Catherine T. MacArthur Foundation", "Omidyar": "Omidyar Network", "Mozilla": "Mozilla Foundation",
    "Packard": "David and Lucile Packard Foundation", "Moore": "Gordon and Betty Moore Foundation", "Wyss": "Wyss Foundation",
    "Walton Family": "Walton Family Foundation", "Hilton": "Conrad N. Hilton Foundation", "Annie E. Casey": "Annie E. Casey Foundation",
    "Lumina": "Lumina Foundation", "Kapor": "Kapor Foundation", "Knight": "John S. and James L. Knight Foundation",
    "Bloomberg": "Bloomberg Philanthropies", "Open Society": "Open Society Foundations", "Warhol Foundation": "Andy Warhol Foundation for the Visual Arts",
    "Gottlieb Foundation": "Adolph and Esther Gottlieb Foundation", "Frankenthaler Foundation": "Helen Frankenthaler Foundation",
    "de Kooning Foundation": "Willem de Kooning Foundation", "Rauschenberg Foundation": "Robert Rauschenberg Foundation",
    "American Heart Assoc.": "American Heart Association", "Templeton Foundation": "John Templeton Foundation",
    "Neiman Foundation": "LeRoy Neiman and Janet Byrne Neiman Foundation", "Hostetler-Wrigley": "Sue Hostetler and Beau Wrigley Family Foundation",
    "Salomon Family Foundation": "Richard Salomon Family Foundation", "Schneemann Foundation": "Carolee Schneemann Foundation",
    "Tawney Foundation": "Lenore G. Tawney Foundation", "Cooney & Peterson Fund": "Joan Ganz Cooney & Holly Peterson Fund",
    "Griffin Charitable Fund": "Kenneth C. Griffin Charitable Fund", "Estée Lauder Foundation": "The Estée Lauder Companies Charitable Foundation",
    "NY Community Trust": "The New York Community Trust", "Stryker & Randjelović": "Jon Stryker and Slobodan Randjelović",
    "Revson Foundation": "Charles H. Revson Foundation", "Laurie M. Tisch Fund": "Laurie M. Tisch Illumination Fund",
    "UJA-Federation": "UJA-Federation of New York", "Alaska Conservation Fdn.": "Alaska Conservation Foundation",
    "Decolonizing Wealth": "Decolonizing Wealth Project", "Lily Auchincloss": "Lily Auchincloss Foundation",
    "DeWitt Stern": "DeWitt Stern (Risk Strategies Company)", "Audacious Project": "The Audacious Project (TED)",
    "Arison Arts": "Arison Arts Foundation", "Emily Hall Tremaine": "Emily Hall Tremaine Foundation",
    "Wilburforce": "Wilburforce Foundation", "Siegel Family Endowment": "Siegel Family Endowment"
  }
};
