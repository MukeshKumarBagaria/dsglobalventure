import type { ImageKey } from "@/lib/images";
import type { ProductSlug } from "@/content/products";

/**
 * Blog articles. Body text supports two inline marks: **bold** and [label](/internal-path).
 * Copy follows the site's claims policy — general, verifiable technical guidance; nothing about DS Global
 * Ventures beyond what the rest of the site already states.
 */
export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type BlogPost = {
  slug: string;
  title: string;
  /** <title> / search snippet — keep under ~60 characters */
  seoTitle: string;
  description: string;
  excerpt: string;
  category: string;
  /** ISO date */
  published: string;
  image: ImageKey;
  /** Products discussed — linked from the article sidebar */
  products: ProductSlug[];
  body: BlogBlock[];
};

export const posts: BlogPost[] = [
  {
    slug: "how-to-check-a-chemical-supplier-before-your-first-order",
    title: "How to Check a Chemical Supplier Before Your First Order",
    seoTitle: "How to Check a Chemical Supplier in India",
    description:
      "Simple checks before you pay a new chemical supplier: GSTIN, documents, a sample, the bank account name, references and red flags to watch for.",
    excerpt:
      "A first order with a new supplier is where most buying problems start: wrong grade, late material, or money paid to the wrong account. These checks take an hour or two and save a lot of trouble.",
    category: "Buying Guide",
    published: "2026-12-31",
    image: "tankerTrucks",
    products: ["phenol", "methanol", "acetone", "formaldehyde", "paraformaldehyde"],
    body: [
      {
        type: "p",
        text: "**Short answer:** before you pay a new supplier, check four things. That the business is real and registered. That the documents match the product you asked for. That the material works, ideally through a sample or a small first lot. And that the bank account you are paying belongs to the same business. Most problems with a first order fail at least one of these.",
      },
      {
        type: "p",
        text: "None of this is about distrust. Good suppliers expect these questions and answer them quickly. In fact, how a supplier handles them tells you a lot about how they will handle your orders later.",
      },
      { type: "h2", text: "1. Check that the business is registered" },
      {
        type: "p",
        text: "Ask for the supplier’s GSTIN, the 15-character GST number on their invoices. You can look it up yourself on the government GST portal, using its search-taxpayer option. Check three things there: the legal name, the state of registration, and that the status shows as active.",
      },
      {
        type: "ul",
        items: [
          "**The name should match** the name on the quote, the invoice and the bank account.",
          "**The address should make sense** for a business that trades chemicals.",
          "**For imports,** a supplier who imports directly should also hold an Importer Exporter Code (IEC). See our [import checklist](/blog/how-to-import-chemicals-into-india-checklist) for what that involves.",
        ],
      },
      { type: "h2", text: "2. Ask for the documents before you pay" },
      {
        type: "p",
        text: "A supplier who has the product should be able to share its documents before the order, not after. Ask for:",
      },
      {
        type: "ul",
        items: [
          "**A specification sheet** for the grade you want.",
          "**A recent certificate of analysis (COA)** for that grade. Read it with our guide on [how to read a COA](/blog/how-to-read-a-certificate-of-analysis).",
          "**The safety data sheet (SDS).** Check that the product name and concentration match. Our [SDS guide](/blog/how-to-read-a-safety-data-sheet-sds) shows what to look for.",
        ],
      },
      {
        type: "p",
        text: "Look for consistency. The product name, CAS number and grade should be the same on all three documents and on the quote. If one says 99.5% and another says 99%, ask why before you go further.",
      },
      { type: "h2", text: "3. Test the material" },
      {
        type: "p",
        text: "For a product that matters to your process, ask for a sample if the supplier can provide one, and run it through your own tests or a trial batch. If a sample isn’t possible, start with a smaller first order rather than a full load. It costs a little more per kilo, but it is cheap insurance.",
      },
      {
        type: "p",
        text: "When the material arrives, match the batch number on the packaging with the COA, and keep a retained sample from the delivery. If anything goes wrong later, that sample is your evidence.",
      },
      { type: "h2", text: "4. Check who you are paying" },
      {
        type: "p",
        text: "This is the step that matters most, and the one most often skipped. Before the first payment:",
      },
      {
        type: "ol",
        items: [
          "**Get the bank details on the supplier’s letterhead or invoice,** not just in a chat message.",
          "**Check that the account name matches** the GST-registered business name. A personal account, or a different company, is a reason to stop and ask.",
          "**Confirm the details by phone** on a number you already know, not one given in the same message.",
          "**Treat any change in bank details as suspicious.** If an email or message says the supplier has a “new account”, call them on the number you used before and confirm it before paying anything.",
        ],
      },
      {
        type: "p",
        text: "Fraudsters often copy a real supplier’s name, logo and email style, then send their own bank details. A two-minute phone call stops most of these attempts.",
      },
      { type: "h2", text: "5. Ask for a reference or visit" },
      {
        type: "p",
        text: "For a large or regular order, ask the supplier for a reference: another buyer you can speak to. If you are nearby, a visit to their office or warehouse helps too. You learn a lot from how the stock is stored and handled.",
      },
      { type: "h2", text: "Red flags to watch for" },
      {
        type: "ul",
        items: [
          "**A price far below the market** with no clear reason.",
          "**Pressure to pay fast,** such as “price valid only today” or “stock almost gone”.",
          "**Full payment in advance** for a large first order, with no documents shared.",
          "**No GSTIN,** or a GSTIN that doesn’t match the business name.",
          "**Documents that don’t agree** with each other, or a COA with no batch number.",
          "**Only a mobile number and a free email address,** with no business address.",
          "**Bank details that change** between the quote and the invoice.",
        ],
      },
      {
        type: "p",
        text: "One red flag doesn’t prove fraud. Two or three together are a good reason to walk away.",
      },
      { type: "h2", text: "A simple first-order checklist" },
      {
        type: "table",
        head: ["Check", "How", "Done?"],
        rows: [
          ["GSTIN active and name matches", "GST portal, search taxpayer", "☐"],
          ["Spec sheet, COA and SDS received", "Ask before paying", "☐"],
          ["Documents agree with each other", "Name, CAS, grade, concentration", "☐"],
          ["Sample or small first lot tested", "Your lab or a trial batch", "☐"],
          ["Bank account name matches GST name", "Invoice or letterhead", "☐"],
          ["Bank details confirmed by phone", "Known number, not the email’s", "☐"],
          ["Batch number on delivery matches COA", "On arrival", "☐"],
        ],
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "How do I check a GST number?" },
      {
        type: "p",
        text: "Use the search-taxpayer option on the official GST portal. Enter the GSTIN and check that the legal name, state and status match what the supplier told you.",
      },
      { type: "h3", text: "Is it normal to pay in advance?" },
      {
        type: "p",
        text: "Advance payment is common in the chemical trade, especially for new buyers. What matters is that you pay a verified business, into an account in its own name, after you have the documents.",
      },
      { type: "h3", text: "What if the supplier won’t share documents before the order?" },
      {
        type: "p",
        text: "A specification sheet and an SDS are normally easy to share. If a supplier refuses both, treat it as a warning sign.",
      },
      { type: "h3", text: "What should I do if I get an email saying the bank account has changed?" },
      {
        type: "p",
        text: "Don’t pay. Call the supplier on the number you already have and confirm. Then tell your accounts team, so nobody pays the new account by mistake.",
      },
      { type: "h2", text: "Start with a clear enquiry" },
      {
        type: "p",
        text: "A complete enquiry makes every one of these checks easier. Our guide on [how to request a quote](/blog/how-to-request-a-quote-for-industrial-chemicals) lists what to include. When you [contact us](/contact), ask for the documents you need, and see our [quality page](/quality) for how documentation is coordinated with each supply.",
      },
    ],
  },
  {
    slug: "how-to-store-flammable-solvents-methanol-acetone",
    title: "How to Store Methanol, Acetone and Other Flammable Solvents Safely",
    seoTitle: "How to Store Flammable Solvents Safely",
    description:
      "Practical storage rules for methanol, acetone and other flammable solvents: location, earthing, bunding, segregation, fire safety and stock rotation.",
    excerpt:
      "Most solvent fires start during storage or transfer, not in the process. Here are the practical rules for keeping methanol, acetone and similar solvents safe on your site, plus a few notes for phenol, formaldehyde and paraformaldehyde.",
    category: "Safety & Handling",
    published: "2026-12-30",
    image: "processPlant",
    products: ["methanol", "acetone", "phenol", "formaldehyde", "paraformaldehyde"],
    body: [
      {
        type: "p",
        text: "**Short answer:** keep flammable solvents in closed, labelled containers, in a cool, well-ventilated area away from heat, sparks and oxidising chemicals. Stand them on a bunded floor that can hold a spill. Earth and bond containers when you transfer liquid. Keep the right extinguishers and a spill kit close by. And follow the safety data sheet and your local licensing rules, because they set the limits for your site.",
      },
      {
        type: "p",
        text: "[Methanol](/products/methanol) and [acetone](/products/acetone) are two of the most common solvents in Indian factories. Both catch fire easily. Both give off vapour that is heavier than air, so it can drift along the floor to a spark some distance away. A few simple habits remove most of the risk.",
      },
      { type: "h2", text: "Start with the safety data sheet" },
      {
        type: "p",
        text: "Every solvent you buy should come with a safety data sheet (SDS). Section 7 covers handling and storage. Section 10 lists what the product must not be stored with. Section 9 gives the flash point. Read those three before you decide where the drums go. Our guide on [how to read a safety data sheet](/blog/how-to-read-a-safety-data-sheet-sds) shows where to find each one.",
      },
      { type: "h2", text: "Choose the right place" },
      {
        type: "ul",
        items: [
          "**Cool and shaded.** Keep drums out of direct sun. Heat raises vapour pressure, and drums can bulge or leak.",
          "**Well ventilated.** Good airflow stops vapour building up. Low-level ventilation matters because the vapour sinks.",
          "**Away from ignition sources.** No welding, grinding, open flames, smoking or ordinary electrical fittings nearby. In areas where vapour may be present, use electrical equipment rated for that hazardous area.",
          "**Separate from the main building** where you can, or in a dedicated fire-rated store.",
          "**Easy to reach for fire services,** with clear access and exits.",
        ],
      },
      { type: "h2", text: "Use bunding to catch spills" },
      {
        type: "p",
        text: "Stand drums and IBCs on a bunded floor or spill pallets. A bund is a low wall or tray that holds a leak in one place instead of letting it run into drains or soil. A common rule of thumb is to size it to hold more than the largest container in it. Keep the bund clean and dry, and don’t let rainwater collect in an outdoor bund, or it will overflow when you need it.",
      },
      { type: "h2", text: "Keep incompatible chemicals apart" },
      {
        type: "p",
        text: "Flammable solvents must not sit next to oxidising chemicals, such as peroxides, nitrates or chlorine-based products. Together they can start or feed a fire. Section 10 of each SDS lists what to avoid. A simple way to manage it is to give each hazard group its own marked area or store, with space between them.",
      },
      { type: "h2", text: "Earth and bond when you transfer" },
      {
        type: "p",
        text: "Pouring or pumping a solvent can build up static electricity. A static spark is enough to ignite the vapour. So when you move liquid from a drum or tanker:",
      },
      {
        type: "ol",
        items: [
          "**Earth the container** you are pumping from, and bond it to the container you are filling with an earthing clamp and cable.",
          "**Use metal or approved conductive equipment,** not ordinary plastic funnels and buckets.",
          "**Pump slowly at first,** especially into an empty container.",
          "**Close containers** straight after use. An open drum keeps giving off vapour.",
        ],
      },
      {
        type: "p",
        text: "For road tankers, the same idea applies at a larger scale: the vehicle should be earthed before the hose is connected, and unloading should follow a written procedure.",
      },
      { type: "h2", text: "Be ready for a fire or spill" },
      {
        type: "ul",
        items: [
          "**Pick the right extinguishers.** Check section 5 of the SDS. For methanol and other water-soluble solvents, ordinary foam breaks down, so alcohol-resistant foam is often specified. Dry powder and CO2 are also common for small fires.",
          "**Know that a methanol flame can be hard to see** in daylight. Train staff to treat any methanol spill as a fire risk, even if they see no flame.",
          "**Keep a spill kit** with absorbent pads or granules, a drain cover and protective gloves near the store.",
          "**Put up signs:** “Flammable liquids”, “No smoking”, and the emergency contact number.",
          "**Train the people** who work there, and walk through what to do in a spill at least once.",
        ],
      },
      { type: "h2", text: "Labels, stock and paperwork" },
      {
        type: "ul",
        items: [
          "**Keep the original labels** on every drum and IBC. If you decant into smaller containers, label those too.",
          "**Use first in, first out.** Older stock goes first. Check the batch number against the [certificate of analysis](/blog/how-to-read-a-certificate-of-analysis).",
          "**Keep the SDS** in the store and with your safety officer.",
          "**Check your licence.** Storing flammable liquids above certain quantities can need a licence from PESO or your state authority. Your safety consultant can confirm the limits for your site.",
        ],
      },
      { type: "h2", text: "Notes for other common resin chemicals" },
      {
        type: "table",
        head: ["Product", "What to watch in storage"],
        rows: [
          ["[Phenol](/products/phenol)", "Toxic and corrosive to skin. Keep containers tightly closed; it picks up moisture and can discolour with air and light."],
          ["[Formaldehyde solution](/products/formaldehyde)", "Keep within the storage temperature range on the SDS. If it gets too cold, solids can form."],
          ["[Paraformaldehyde](/products/paraformaldehyde)", "A flammable solid. Keep bags closed and dry, away from heat and ignition sources."],
        ],
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "Can methanol and acetone be stored together?" },
      {
        type: "p",
        text: "They are both flammable liquids, so they usually share the same type of store. What matters is keeping them away from oxidisers and other incompatible products listed in each SDS, and staying within the quantity your store and licence allow.",
      },
      { type: "h3", text: "Can solvent drums be stored outdoors?" },
      {
        type: "p",
        text: "Often, yes, under a roof or shade, on a bund, and away from buildings and ignition sources. Avoid direct sun and standing water, and keep the area secure.",
      },
      { type: "h3", text: "How much solvent can we store without a licence?" },
      {
        type: "p",
        text: "It depends on the product, the quantity and the type of store, and the limits are set by the rules that apply to your site. Ask PESO, your state authority or your safety consultant before you increase stock levels.",
      },
      { type: "h3", text: "Do IBCs need the same care as drums?" },
      {
        type: "p",
        text: "Yes, and more, because one IBC holds about five drums of liquid. Earth it during transfer, keep it on a bund that can hold its contents, and check the valve for leaks.",
      },
      { type: "h2", text: "Plan supply around your storage" },
      {
        type: "p",
        text: "The safest stock level is the one your store can handle. When you [send an enquiry](/contact), tell us your storage set-up and how often you want deliveries, so the pack size and dispatch plan fit your site. Our guide to [choosing packaging](/blog/choosing-packaging-for-industrial-chemicals) can help you decide between drums, IBCs and bulk.",
      },
    ],
  },
  {
    slug: "incoterms-fob-cif-ddp-chemical-buyers",
    title: "FOB, CIF or DDP? Incoterms Explained for Chemical Buyers",
    seoTitle: "Incoterms for Chemical Buyers: FOB, CIF, DDP",
    description:
      "What FOB, CFR, CIF, FCA, DAP and DDP mean when you buy chemicals, who pays freight and insurance, and where the risk passes to you.",
    excerpt:
      "Two quotes for the same chemical can look very different just because of the Incoterm. Here is what the common terms mean, who pays for what, and when the risk becomes yours.",
    category: "Supply & Logistics",
    published: "2026-12-30",
    image: "tankerShip",
    products: ["phenol", "methanol", "acetone", "formaldehyde", "paraformaldehyde"],
    body: [
      {
        type: "p",
        text: "**Short answer:** an Incoterm tells you two things. Who pays for each part of the journey, and the exact point where the risk of loss or damage moves from the seller to you. Under FOB you pay the sea freight and the risk is yours once the goods are on board. Under CIF the seller pays freight and basic insurance, but the risk is still yours from the same point. Under DDP the seller handles almost everything up to your door. Always compare quotes on the same term.",
      },
      {
        type: "p",
        text: "Incoterms are trade rules published by the International Chamber of Commerce (ICC). The current set is Incoterms 2020, with 11 rules. You don’t need all of them. Chemical buyers mostly see five or six. The rest of this guide covers those, in plain words.",
      },
      { type: "h2", text: "Why the term changes the price" },
      {
        type: "p",
        text: "Say two suppliers quote you for 20 MT of [methanol](/products/methanol). One quote is FOB at a port in the Middle East. The other is CIF Nhava Sheva. The CIF price looks higher, but it already includes sea freight and insurance. The FOB price looks cheaper, but you still have to book a ship, pay the freight and arrange insurance. Until you put both on the same basis, you can’t tell which is cheaper.",
      },
      { type: "h2", text: "The common terms at a glance" },
      {
        type: "table",
        head: ["Term", "Seller pays up to", "Risk passes to you", "Good to know"],
        rows: [
          ["EXW (Ex Works)", "Making the goods ready at their premises", "At the seller’s premises", "You handle loading, export and everything after"],
          ["FCA (Free Carrier)", "Handing goods to your carrier at an agreed place", "At that handover", "ICC suggests it over FOB for containers"],
          ["FOB (Free on Board)", "Loading on the ship at the port of shipment", "Once on board the ship", "Sea and inland waterway only"],
          ["CFR (Cost and Freight)", "Sea freight to the destination port", "Once on board at the origin port", "You still need your own insurance"],
          ["CIF (Cost, Insurance, Freight)", "Sea freight plus minimum insurance", "Once on board at the origin port", "Insurance is basic cover only"],
          ["DAP (Delivered at Place)", "Transport to a named place, not unloaded", "At that place", "You handle import clearance and duty"],
          ["DDP (Delivered Duty Paid)", "Everything, including import clearance and duty", "At the named place", "Rarely offered into India by foreign sellers"],
        ],
      },
      { type: "h2", text: "FOB: you control the shipping" },
      {
        type: "p",
        text: "Under FOB, the seller delivers the goods on board a ship that you have booked. From that moment, freight, insurance and risk are yours. Many large buyers prefer FOB because they get better freight rates through their own forwarder and can pick the shipping line.",
      },
      {
        type: "p",
        text: "One detail trips people up. FOB is a sea term. For goods packed in containers, which are often handed to the shipping line at a container yard before they reach the ship, the ICC recommends FCA instead, so that the risk point matches where the goods actually change hands.",
      },
      { type: "h2", text: "CFR and CIF: the seller books the ship" },
      {
        type: "p",
        text: "With CFR and CIF, the seller arranges and pays the sea freight to your port. This is convenient if you don’t have a forwarder. But notice where the risk passes: on board the ship at the port of loading, not when it arrives in India. If the cargo is damaged at sea, it is your loss, and your claim is against the insurer.",
      },
      {
        type: "p",
        text: "That is why the insurance under CIF matters. The seller only has to buy minimum cover. Under Incoterms 2020 that means cover in line with Institute Cargo Clauses (C), for at least 110% of the contract value. For many chemicals, buyers ask for wider cover or arrange their own. Under CFR there is no insurance at all unless you buy it.",
      },
      { type: "h2", text: "DAP and DDP: delivered to your door" },
      {
        type: "p",
        text: "Under DAP, the seller gets the goods to a named place, such as your factory, ready for unloading. You still clear the goods through customs and pay the duty. Under DDP, the seller also does the import clearance and pays the duties.",
      },
      {
        type: "p",
        text: "DDP sounds easy, but it is uncommon for imports into India from overseas sellers. Indian customs clearance needs an importer with an Importer Exporter Code (IEC), and the foreign seller usually doesn’t have one. Our [import checklist](/blog/how-to-import-chemicals-into-india-checklist) explains the IEC and the other steps.",
      },
      { type: "h2", text: "Buying within India: ex-works or FOR" },
      {
        type: "p",
        text: "For domestic purchases, Indian buyers usually see two price bases. Ex-works, where you collect from the seller’s premises or arrange the truck yourself. And FOR destination, short for “free on road”, where the price includes delivery to your site. FOR is a local trade term, not one of the ICC Incoterms, so write down exactly what it includes: freight, loading, unloading and transit insurance.",
      },
      { type: "h2", text: "Which term should you pick?" },
      {
        type: "ul",
        items: [
          "**You have a good freight forwarder and regular volumes:** FOB for bulk liquids, FCA for containers.",
          "**You buy now and then and want less to manage:** CIF or CFR, with your own insurance top-up.",
          "**You want one landed price at your factory:** DAP, and handle customs through your broker.",
          "**You buy from a supplier who already holds stock in India:** a delivered price, such as FOR your site, takes the import work off your hands.",
        ],
      },
      { type: "h2", text: "Things chemical buyers should check" },
      {
        type: "ul",
        items: [
          "**Name the exact place.** “FOB Jebel Ali” or “CIF Nhava Sheva”, not just “FOB” or “CIF”.",
          "**Say which version.** Write “Incoterms 2020” on the contract, so nobody uses an older version of the rules.",
          "**Check the insurance.** For CIF, ask what cover is included. For FOB and CFR, arrange your own before the goods load.",
          "**Plan for hazardous cargo.** Flammable or toxic chemicals need suitable packaging, labels and documents whatever the term. See [choosing packaging for industrial chemicals](/blog/choosing-packaging-for-industrial-chemicals).",
          "**Add up the landed cost.** Product price, freight, insurance, port charges, customs duty, clearance and inland transport.",
        ],
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "What is the difference between CIF and CFR?" },
      {
        type: "p",
        text: "Both include sea freight to your port. CIF also includes minimum insurance bought by the seller. CFR has no insurance, so you need to buy your own.",
      },
      { type: "h3", text: "Under CIF, who carries the risk at sea?" },
      {
        type: "p",
        text: "You do. The risk passes to you once the goods are on board at the port of loading. The seller pays for insurance, but you are the one who claims on it if something goes wrong.",
      },
      { type: "h3", text: "Is FOB cheaper than CIF?" },
      {
        type: "p",
        text: "The FOB price is lower because it leaves out freight and insurance. Whether it works out cheaper depends on the freight rate and insurance you can get yourself.",
      },
      { type: "h3", text: "Are Incoterms the law?" },
      {
        type: "p",
        text: "No. They are standard rules that apply when the contract says so. They cover delivery, costs and risk, but not price, payment terms or who owns the goods. Those need their own clauses.",
      },
      { type: "h2", text: "Get a quote on the basis you need" },
      {
        type: "p",
        text: "When you [send an enquiry](/contact), say the delivery point and the price basis you want, such as delivered to your site. It makes quotes easy to compare. Our guide on [how to request a quote](/blog/how-to-request-a-quote-for-industrial-chemicals) lists the other details to include, and our [sourcing and supply page](/sourcing-supply) explains how dispatch and delivery are coordinated.",
      },
    ],
  },
  {
    slug: "how-to-read-a-safety-data-sheet-sds",
    title: "How to Read a Safety Data Sheet (SDS) in Five Minutes",
    seoTitle: "How to Read a Safety Data Sheet (SDS)",
    description:
      "An SDS has 16 sections, but buyers only need a few to plan storage, handling and transport. Here is which ones to read first, with real examples.",
    excerpt:
      "A safety data sheet runs to ten pages or more, and most people only skim the first one. Here are the sections that matter when you buy, store and move an industrial chemical, and what to look for in each.",
    category: "Quality & Documents",
    published: "2026-12-29",
    image: "stainlessTanks",
    products: ["methanol", "acetone", "phenol", "formaldehyde", "paraformaldehyde"],
    body: [
      {
        type: "p",
        text: "**Short answer:** read sections 1, 2, 7, 8, 9, 14 and 16 first. They tell you what the product is, how dangerous it is, how to store it, what protection your team needs, the key physical numbers, how it has to be transported and how current the sheet is. That takes about five minutes. The other sections matter too, but mostly when something goes wrong.",
      },
      {
        type: "p",
        text: "A safety data sheet, or SDS, is the standard document that comes with a hazardous chemical. Older sheets are often called MSDS, for material safety data sheet. The name changed when countries moved to the Globally Harmonized System (GHS), which fixed the layout at 16 sections in the same order. So once you know where to look on one SDS, you know where to look on all of them.",
      },
      { type: "h2", text: "SDS, COA and spec sheet: which is which" },
      {
        type: "p",
        text: "People mix these up all the time. The SDS is about safety: hazards, handling, storage, first aid and transport. It stays the same from batch to batch and is revised only when the information changes. The certificate of analysis (COA) is about quality: the test results for one batch. The specification sheet sets the limits a grade is sold against. You usually need all three. Our guide on [how to read a certificate of analysis](/blog/how-to-read-a-certificate-of-analysis) covers the COA.",
      },
      { type: "h2", text: "The seven sections to read first" },
      { type: "h3", text: "Section 1: Identification" },
      {
        type: "p",
        text: "This names the product, gives its recommended uses and lists the supplier with an emergency phone number. Check that the product name matches your order. A sheet for the wrong product, or the wrong concentration, is no use to you.",
      },
      { type: "h3", text: "Section 2: Hazard identification" },
      {
        type: "p",
        text: "This is the most important page. It shows the GHS pictograms, the signal word and the hazard statements. The signal word is either “Danger” for more severe hazards or “Warning” for less severe ones. Hazard statements start with H, for example “Highly flammable liquid and vapour”. Precautionary statements start with P and tell you what to do about it, such as “Keep away from heat and open flames”.",
      },
      {
        type: "p",
        text: "Take [methanol](/products/methanol). Its SDS will show it as a highly flammable liquid and as toxic if swallowed, inhaled or in contact with skin. That one page already tells your stores team it needs a cool, ventilated place away from ignition sources, and tells your safety officer the exposure risk is real.",
      },
      { type: "h3", text: "Section 7: Handling and storage" },
      {
        type: "p",
        text: "This gives practical rules: ventilation, earthing during transfer, the right storage temperature, and what not to store the product next to. For a flammable solvent like [acetone](/products/acetone), expect notes on keeping containers closed, avoiding sparks and bonding equipment to stop static. For [formaldehyde solution](/products/formaldehyde), expect a storage temperature range, because it can form solids if it gets too cold.",
      },
      { type: "h3", text: "Section 8: Exposure controls and personal protection" },
      {
        type: "p",
        text: "Here you find exposure limits for the workplace and the protective equipment your team should use: gloves, eye protection, respiratory protection and ventilation. Look at the glove type, not just the word “gloves”. Different chemicals need different glove materials.",
      },
      { type: "h3", text: "Section 9: Physical and chemical properties" },
      {
        type: "p",
        text: "This is the section of numbers: appearance, odour, boiling point, flash point, density, solubility and so on. Two of them matter most to buyers. The flash point tells you how easily the liquid catches fire. Methanol and acetone both have flash points below normal room temperature, which is why they are handled as flammable liquids. The density tells you how many kilograms fit in a drum or a tanker, which affects your order quantity and freight.",
      },
      { type: "h3", text: "Section 14: Transport information" },
      {
        type: "p",
        text: "This lists the UN number, the proper shipping name, the transport hazard class and the packing group. Your transporter needs these. For example, methanol is UN 1230 and acetone is UN 1090, both in Class 3 for flammable liquids. If the details here don’t match the labels and transport papers, sort it out before the vehicle leaves. Our article on [choosing packaging for industrial chemicals](/blog/choosing-packaging-for-industrial-chemicals) explains how the hazard class affects pack choice.",
      },
      { type: "h3", text: "Section 16: Other information" },
      {
        type: "p",
        text: "This shows the date the sheet was prepared or last revised, and often what changed. An SDS that is many years old may not reflect current classification. If the date looks old, ask the supplier for the latest version.",
      },
      { type: "h2", text: "The other nine sections, in one line each" },
      {
        type: "table",
        head: ["Section", "What it covers", "When you need it"],
        rows: [
          ["3. Composition", "The ingredients and their CAS numbers", "Checking you have the right product and concentration"],
          ["4. First-aid measures", "What to do after contact, inhalation or swallowing", "Training and incidents"],
          ["5. Fire-fighting measures", "Suitable extinguishers and fire hazards", "Fire planning for your store"],
          ["6. Accidental release", "How to contain and clean up a spill", "Spill kits and response"],
          ["10. Stability and reactivity", "Conditions and materials to avoid", "Storage layout and mixing risks"],
          ["11. Toxicological information", "Health effects in detail", "Your safety and medical team"],
          ["12. Ecological information", "Effects on water, soil and wildlife", "Environmental compliance"],
          ["13. Disposal", "How to dispose of waste and empty containers", "Handling residues and empties"],
          ["15. Regulatory information", "Rules that apply to the product", "Compliance checks"],
        ],
      },
      { type: "h2", text: "Who in your company should read what" },
      {
        type: "ul",
        items: [
          "**Purchasing:** sections 1, 2, 9 and 14, to confirm the product, plan quantities and book suitable transport.",
          "**Stores and warehouse:** sections 2, 7 and 10, to set up safe storage and keep incompatible products apart.",
          "**Safety officer:** sections 2, 4, 5, 6 and 8, for protective equipment, first aid and emergency plans.",
          "**Production:** sections 7, 8 and 9, for safe handling on the shop floor.",
        ],
      },
      { type: "h2", text: "Warning signs on an SDS" },
      {
        type: "ul",
        items: [
          "**No revision date,** or a date many years old.",
          "**Sections missing** or out of the standard order.",
          "**A different product or concentration** from what you ordered.",
          "**No emergency phone number** in section 1.",
          "**Transport details that don’t match** the labels on the drums or the vehicle documents.",
        ],
      },
      {
        type: "p",
        text: "None of these means the product is bad. But each one is a reason to ask for a corrected sheet before the material reaches your site.",
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "Is an MSDS the same as an SDS?" },
      {
        type: "p",
        text: "Mostly, yes. MSDS is the older name. SDS is the name used under GHS, with a fixed 16-section layout. Many people in India still say MSDS, and you will see both on documents.",
      },
      { type: "h3", text: "Does the SDS change with every batch?" },
      {
        type: "p",
        text: "No. The SDS describes the product, not the batch. It is revised when the hazard information or the rules change. The certificate of analysis is the document that changes with each batch.",
      },
      { type: "h3", text: "Where should we keep the SDS?" },
      {
        type: "p",
        text: "Where the people who handle the chemical can reach it quickly: in the store, near the point of use, and with your safety officer. Many sites keep a printed copy and a digital one.",
      },
      { type: "h3", text: "Can I see an SDS before I buy?" },
      {
        type: "p",
        text: "Yes, you should ask for it at the enquiry stage. It helps you check storage, protective equipment and transport before you commit. Our [product catalogue](/product-catalog) has MSDS documents for many of the products we handle.",
      },
      { type: "h2", text: "Ask for the documents with your enquiry" },
      {
        type: "p",
        text: "When you [send an enquiry](/contact), mention which documents you need with the supply, such as the SDS and a COA for each batch. Documentation is coordinated as applicable for each order; see our [quality page](/quality) for how it works.",
      },
    ],
  },
  {
    slug: "how-to-request-a-quote-for-industrial-chemicals",
    title: "How to Ask for a Chemical Quote That Gets You the Right Price, Fast",
    seoTitle: "How to Request a Quote for Industrial Chemicals",
    description:
      "What to put in a chemical enquiry so suppliers can quote quickly and accurately: product, grade, quantity, packaging, delivery and documents, with examples.",
    excerpt:
      "A vague enquiry gets a vague price, or no reply at all. Here is what to put in a request for quote for an industrial chemical, with a ready example you can copy.",
    category: "Buying Guide",
    published: "2026-12-29",
    image: "warehouse",
    products: ["phenol", "methanol", "acetone", "formaldehyde", "paraformaldehyde"],
    body: [
      {
        type: "p",
        text: "**Short answer:** tell the supplier six things. The product and its CAS number. The grade or specification. How much you need and how often. The packaging. Where it has to be delivered, and by when. And which documents you need with it. With those six, a supplier can give you a real price instead of a guess.",
      },
      {
        type: "p",
        text: "Most buyers send something like “Need methanol, please send best rate.” It feels quick. But the supplier now has to come back with five questions before they can quote. A day goes by. Sometimes the enquiry just sits there, because a complete one from another buyer gets answered first.",
      },
      { type: "h2", text: "Why the details change the price" },
      {
        type: "p",
        text: "A chemical price is not one number. It moves with the grade, the pack size, the quantity and the distance to your plant. Two tonnes of [acetone](/products/acetone) in drums to a factory 900 km away is a very different quote from a full tanker to a plant near a port. If the supplier has to assume these things, they will usually assume the safe, expensive version.",
      },
      { type: "h2", text: "The six things every enquiry needs" },
      { type: "h3", text: "1. The product, with its CAS number" },
      {
        type: "p",
        text: "Write the chemical name the way your plant uses it, then add the CAS number. Names vary. Formaldehyde solution is also called formalin. Paraformaldehyde is sometimes written as PFA or “para”. The CAS number removes the doubt in one line. Our product pages list the CAS number for each product, for example [phenol](/products/phenol) and [formaldehyde](/products/formaldehyde).",
      },
      { type: "h3", text: "2. The grade or specification" },
      {
        type: "p",
        text: "Say which grade you buy today, and the parameters your process cares about. For a solvent that might be purity and water content. For a resin raw material it might be purity, colour and acidity. If you have a specification sheet, attach it. If you are not sure which grade you need, say what the chemical is for and ask the supplier to suggest one.",
      },
      { type: "h3", text: "3. Quantity, and how often" },
      {
        type: "p",
        text: "Give the quantity with a unit: kilograms, tonnes (MT) or litres. Then say if it is a one-time order, a trial lot, or a regular need such as “20 MT a month”. A regular requirement often gets better terms, because the supplier can plan for it.",
      },
      { type: "h3", text: "4. Packaging" },
      {
        type: "p",
        text: "Drums, IBCs, bags or bulk tanker. Say what your site can receive and store. If you are unsure, say how you use the material and let the supplier suggest options. Our article on [choosing packaging for industrial chemicals](/blog/choosing-packaging-for-industrial-chemicals) explains the trade-offs.",
      },
      { type: "h3", text: "5. Delivery location and date" },
      {
        type: "p",
        text: "Give the city and pin code of the delivery point, not just the state. Freight can be a big part of the landed cost. Add when you need the material. “Within two weeks” and “end of next month” lead to different sourcing options.",
      },
      { type: "h3", text: "6. Documents" },
      {
        type: "p",
        text: "Say which documents you need with each delivery. Most buyers ask for a certificate of analysis (COA) and a safety data sheet (SDS). Some also need a specification sheet or other papers for their own customers or auditors. Asking up front avoids a delay at dispatch. If you want to know what a good COA looks like, read [how to read a certificate of analysis](/blog/how-to-read-a-certificate-of-analysis).",
      },
      { type: "h2", text: "A ready example you can copy" },
      {
        type: "p",
        text: "Here is what a complete enquiry looks like. Change the details to match your own need.",
      },
      {
        type: "table",
        head: ["Field", "Example"],
        rows: [
          ["Product", "Phenol, CAS 108-95-2"],
          ["Grade / specification", "Technical grade, purity 99.5% min, water 0.1% max (spec sheet attached)"],
          ["Quantity", "16 MT, then about 16 MT every month"],
          ["Packaging", "Drums"],
          ["Delivery", "Factory in Bhiwandi, Maharashtra, pin code included"],
          ["Needed by", "Within three weeks of order"],
          ["Documents", "COA for each batch, SDS"],
          ["Application", "Phenolic resin for plywood"],
        ],
      },
      {
        type: "p",
        text: "The numbers in this example are only there to show the format. Use the figures your process actually needs.",
      },
      { type: "h2", text: "Small things that get you a faster reply" },
      {
        type: "ul",
        items: [
          "**Say what the chemical is for.** “Phenolic resin for plywood” tells the supplier a lot about the grade and packaging that will work.",
          "**Mention your current supply.** If you already buy this product, say which grade and pack size. It saves a round of questions.",
          "**Give one contact person.** A name and a phone number that answers during working hours.",
          "**Ask for what matters to you.** If payment terms or a fixed delivery date matter more than a small price difference, say so.",
          "**Keep it in one message.** Five short messages over two days are harder to quote from than one complete one.",
        ],
      },
      { type: "h2", text: "Mistakes that slow quotes down" },
      {
        type: "ul",
        items: [
          "**“Best rate” with no quantity.** The price for 200 kg and for 20 MT is not the same.",
          "**A trade name only.** A brand or local name the supplier may not know. Add the chemical name and CAS number.",
          "**No delivery location.** Without it, the supplier can only quote ex-works, and you still don’t know your landed cost.",
          "**Grade left out.** The supplier may quote a grade that is cheaper but does not suit your process, or one that is better and costs more than you need.",
          "**Documents asked for at dispatch.** Asking late can hold up the delivery.",
        ],
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "What is an RFQ?" },
      {
        type: "p",
        text: "RFQ means request for quotation. It is the message you send a supplier asking for a price on a specific product, quantity and delivery. The more complete it is, the more accurate the price you get back.",
      },
      { type: "h3", text: "Do I need to share my exact specification?" },
      {
        type: "p",
        text: "You don’t have to share everything. But the parameters that matter to your process should be in the enquiry. If they are not, you may get a price for material that does not work for you.",
      },
      { type: "h3", text: "Can I ask for a sample first?" },
      {
        type: "p",
        text: "Yes, you can ask in the same enquiry. Say how much you need for trials and where it should go. Whether a sample is possible depends on the product and the source.",
      },
      { type: "h3", text: "Is it better to send the enquiry by form, email or WhatsApp?" },
      {
        type: "p",
        text: "Whichever you prefer, as long as it carries the six details above. A form makes sure nothing is missed. WhatsApp is handy when you want a quick back-and-forth.",
      },
      { type: "h2", text: "Send your requirement" },
      {
        type: "p",
        text: "Our [enquiry form](/contact) asks for exactly these details, so you can fill it in once and be done. You can also see how we work with buyers on our [sourcing and supply page](/sourcing-supply), and browse specification and safety documents in our [product catalogue](/product-catalog).",
      },
    ],
  },
  {
    slug: "resin-raw-materials-phenol-formaldehyde-paraformaldehyde",
    title: "Phenol, Formaldehyde and Paraformaldehyde: A Buyer’s Guide to Resin Raw Materials",
    seoTitle: "Resin Raw Materials Buyer’s Guide",
    description:
      "How phenol, formaldehyde, paraformaldehyde and methanol fit together in plywood, laminate and moulding resins — and what to specify before buying.",
    excerpt:
      "Plywood, laminates and moulding compounds all depend on formaldehyde-based resins. Here is how phenol, formaldehyde, paraformaldehyde and methanol fit together — and what to check before you order them.",
    category: "Product Knowledge",
    published: "2026-11-01",
    image: "plywood",
    products: ["phenol", "formaldehyde", "paraformaldehyde", "methanol"],
    body: [
      {
        type: "p",
        text: "Walk through a plywood mill, a laminate press or a foundry and you will find formaldehyde-based resins doing the structural work. They bind veneers into panels, harden decorative surfaces and hold sand cores in shape. Behind them sits a short chain of raw materials: [methanol](/products/methanol) is turned into [formaldehyde](/products/formaldehyde), which is then reacted with [phenol](/products/phenol), urea or melamine. [Paraformaldehyde](/products/paraformaldehyde) is the solid form of the same building block.",
      },
      { type: "h2", text: "The supply chain in one line" },
      {
        type: "p",
        text: "Formaldehyde is made by the catalytic oxidation of methanol, usually over a silver or a metal-oxide catalyst, and is sold as an aqueous solution. Resin makers condense it with phenol, urea or melamine. When a plant needs formaldehyde without the water that comes with a solution, it uses paraformaldehyde — a solid polymer that releases formaldehyde as it dissolves and reacts.",
      },
      { type: "h2", text: "Which resin does what" },
      {
        type: "table",
        head: ["Resin family", "Made from", "Typical uses", "Why it is chosen"],
        rows: [
          [
            "Phenol-formaldehyde (PF)",
            "Phenol + formaldehyde",
            "Exterior and marine plywood, laminate core papers, moulding compounds, foundry binders",
            "Strong water and heat resistance once cured",
          ],
          [
            "Urea-formaldehyde (UF)",
            "Urea + formaldehyde",
            "Interior plywood, particleboard and MDF",
            "Low cost and fast curing for indoor panels",
          ],
          [
            "Melamine-formaldehyde (MF)",
            "Melamine + formaldehyde",
            "Decorative laminate surfaces and coated panels",
            "Hard, scratch-resistant, light-coloured finish",
          ],
        ],
      },
      {
        type: "p",
        text: "Many mills blend these systems — melamine-urea-formaldehyde (MUF), for example — to balance cost against moisture resistance.",
      },
      { type: "h2", text: "Resols and novolacs" },
      {
        type: "p",
        text: "Phenolic resins come in two broad types. **Resols** are made with an alkaline catalyst and an excess of formaldehyde; they cure with heat alone, which is why plywood and laminate lines use them. **Novolacs** are made with an acid catalyst and an excess of phenol; they need a hardener — commonly hexamine — to cure, and are typical in moulding powders, friction materials and foundry work. The ratio a plant runs decides how much of each raw material it buys.",
      },
      { type: "h2", text: "Formaldehyde solution or paraformaldehyde?" },
      {
        type: "ul",
        items: [
          "**Formaldehyde solution** is the usual choice for plants with bulk storage. Commercial grades are commonly around 37% formaldehyde by weight, sometimes with methanol added as a stabiliser.",
          "**Paraformaldehyde** carries far less water — its formaldehyde content is typically above 90%. It suits high-solids resins, smaller or intermittent batches, and sites that would rather store a solid in bags than a liquid in tanks.",
          "Whichever form you use, agree the formaldehyde content, methanol content and acidity in the specification: they change how the resin reacts.",
        ],
      },
      { type: "h2", text: "Handling points that affect your order" },
      {
        type: "ul",
        items: [
          "**Phenol** melts at about 41 °C. In bulk it usually moves molten in heated, insulated tanks; smaller quantities arrive as a solid in drums and must be melted before use. It is toxic and readily absorbed through the skin, so handling procedures matter as much as price.",
          "**Formaldehyde solution** can deposit solid paraformaldehyde if it is stored too cold, so tanks and lines are kept within the temperature range given on the safety data sheet. It is also corrosive and a skin sensitiser.",
          "**Paraformaldehyde** is a flammable solid that gives off formaldehyde; store bags dry, cool and away from ignition sources.",
          "**Methanol** is flammable and toxic, and bulk deliveries need properly earthed unloading points.",
        ],
      },
      { type: "h2", text: "What to include in an enquiry" },
      {
        type: "ol",
        items: [
          "Product and grade — formaldehyde content for solutions, for example, or assay for phenol.",
          "The resin or process it is for, so the specification can be matched to it.",
          "Monthly or per-order quantity, and whether supply is one-time or recurring.",
          "The packaging you can receive: drums, IBCs, bags, ISO tanks or road tankers.",
          "Delivery location and the documents you need, such as a COA or SDS.",
        ],
      },
      {
        type: "p",
        text: "Share these details through our [enquiry form](/contact) and we can respond with options that fit your process, rather than a generic price list.",
      },
    ],
  },
  {
    slug: "how-to-read-a-certificate-of-analysis",
    title: "How to Read a Certificate of Analysis for Industrial Chemicals",
    seoTitle: "How to Read a COA for Industrial Chemicals",
    description:
      "A field-by-field guide to the certificate of analysis: how it differs from an SDS, which parameters matter for common chemicals, and warning signs.",
    excerpt:
      "A COA is the quickest way to check that a delivery matches what you ordered — if you know what to look for. A field-by-field guide, with the parameters that matter for common solvents and resin chemicals.",
    category: "Quality & Documents",
    published: "2026-11-01",
    image: "handshake",
    products: ["phenol", "methanol", "acetone", "formaldehyde", "paraformaldehyde"],
    body: [
      {
        type: "p",
        text: "Every consignment of an industrial chemical should be traceable to a tested batch. The certificate of analysis (COA) links the two: it records what the batch was tested for, the method used and the result. Read properly, it tells you in a few minutes whether the material suits your process.",
      },
      { type: "h2", text: "COA, SDS and specification sheet" },
      {
        type: "table",
        head: ["Document", "What it tells you", "Changes with each batch?"],
        rows: [
          ["Certificate of analysis (COA)", "Measured results for one specific batch against agreed limits", "Yes"],
          [
            "Safety data sheet (SDS / MSDS)",
            "Hazards, safe handling, storage, first aid and transport information, in 16 sections",
            "No — revised when the information changes",
          ],
          ["Specification or technical data sheet", "The limits or typical values a grade is sold against", "No"],
        ],
      },
      {
        type: "p",
        text: "You need all three, but only the COA says anything about the material actually in front of you. Our [product catalogue](/product-catalog) includes specification sheets and safety data sheets for many of the products we handle.",
      },
      { type: "h2", text: "The fields to check, in order" },
      {
        type: "ol",
        items: [
          "**Product name and grade** — the exact grade, not just the chemical name. Check the CAS number as well.",
          "**Batch or lot number** — it must match the labels on the drums, bags or tank seals you receive.",
          "**Dates** — the date of manufacture or testing, and a retest or expiry date where the product has one.",
          "**Test parameters and methods** — each parameter should name its method: an ASTM, ISO or IS standard, or the producer’s in-house method.",
          "**Limits and results** — the specification limit beside the measured value, with units.",
          "**Conclusion and sign-off** — a pass statement and the name or signature of whoever released the batch.",
        ],
      },
      { type: "h2", text: "Parameters that matter for common products" },
      {
        type: "table",
        head: ["Product", "Parameters usually reported"],
        rows: [
          ["[Phenol](/products/phenol)", "Purity (assay), freezing point, water content, colour"],
          ["[Methanol](/products/methanol)", "Purity, water content, acidity, colour, permanganate time, specific gravity"],
          ["[Acetone](/products/acetone)", "Purity, water content, acidity, non-volatile residue, colour"],
          ["[Formaldehyde solution](/products/formaldehyde)", "Formaldehyde content, methanol content, acidity (as formic acid), iron"],
          ["[Paraformaldehyde](/products/paraformaldehyde)", "Formaldehyde content, water, ash, physical form"],
        ],
      },
      {
        type: "p",
        text: "Colour is usually given on the platinum-cobalt (APHA or Hazen) scale and water by Karl Fischer titration. If your process is sensitive to a parameter that is not on the certificate, ask for it to be added before you place the order — not after the material arrives.",
      },
      { type: "h2", text: "Warning signs" },
      {
        type: "ul",
        items: [
          "Results written only as “conforms” or “passes”, with no measured values.",
          "No batch number, or a batch number that does not match the packaging.",
          "Results identical to the last decimal across several different batches.",
          "No test methods stated, or a certificate dated long before the shipment.",
          "A grade on the COA that differs from the one on your purchase order.",
        ],
      },
      {
        type: "p",
        text: "None of these proves a problem on its own, but each is a reason to ask questions before the material goes into production.",
      },
      { type: "h2", text: "Make the COA part of the order" },
      {
        type: "p",
        text: "The most reliable approach is to agree the specification — parameters, limits and test methods — at the enquiry stage and reference it on the purchase order. Ask for the COA with the dispatch documents, keep a retained sample from each delivery, and compare results over time. Our [quality page](/quality) explains how documentation is coordinated with each supply.",
      },
    ],
  },
  {
    slug: "choosing-packaging-for-industrial-chemicals",
    title: "Drums, IBCs, ISO Tanks or Road Tankers? Choosing Packaging for Industrial Chemicals",
    seoTitle: "Chemical Packaging: Drums, IBCs, ISO Tanks",
    description:
      "Compare drums, IBCs, bags, ISO tanks and road tankers for industrial chemicals, and match the format to your volumes, storage and transport rules.",
    excerpt:
      "The right pack size cuts handling, storage and per-kilo cost; the wrong one adds to all three. Compare drums, IBCs, bags, ISO tanks and road tankers, and match them to your volumes and your site.",
    category: "Supply & Logistics",
    published: "2026-11-01",
    image: "drums",
    products: ["methanol", "acetone", "phenol", "formaldehyde", "paraformaldehyde"],
    body: [
      {
        type: "p",
        text: "Packaging is often settled at the end of a chemical enquiry, yet it shapes the landed cost, the work your stores team does and how safely the product is handled. The same product can arrive as a few drums or as a full tanker; the right choice depends on how much you use, how you store it and what the product itself needs.",
      },
      { type: "h2", text: "The main options at a glance" },
      {
        type: "table",
        head: ["Format", "Typical size", "Best suited to"],
        rows: [
          ["Drums", "About 200 litres; net weight depends on the product’s density", "Trial lots, low monthly use, several small consumption points"],
          ["IBCs", "About 1,000 litres", "Regular mid-size use — one IBC replaces roughly five drums"],
          ["Bags and jumbo bags", "25 kg bags; jumbo bags of roughly 500–1,000 kg", "Solids such as paraformaldehyde"],
          ["ISO tank containers", "Roughly 20,000–26,000 litres", "International bulk liquids, including heated cargo such as molten phenol"],
          ["Road tankers", "Full or part loads", "Domestic bulk deliveries into your own storage tank"],
        ],
      },
      { type: "h2", text: "Four questions that decide the format" },
      { type: "h3", text: "1. How much do you use, and how often?" },
      {
        type: "p",
        text: "Bulk formats lower the packaging cost per kilogram, but only if you consume the material before storage becomes a problem. A plant using a tanker-load a month is a natural bulk buyer; one using a few drums a quarter is not.",
      },
      { type: "h3", text: "2. What can your site receive and store?" },
      {
        type: "p",
        text: "Road tankers and ISO tanks need a suitable storage tank, a pump or unloading arrangement and — for flammable liquids such as [methanol](/products/methanol) and [acetone](/products/acetone) — earthing and the right hazardous-area equipment. Drums and IBCs need racking, bunded storage and forklift access instead.",
      },
      { type: "h3", text: "3. What does the product need?" },
      {
        type: "p",
        text: "Some products decide the format for you. [Phenol](/products/phenol) is solid at room temperature, so bulk phenol travels molten in heated, insulated tanks, while drummed phenol has to be melted on site. [Formaldehyde solution](/products/formaldehyde) needs temperature control so that solids do not form. [Paraformaldehyde](/products/paraformaldehyde) is a powder or prill and comes in bags. Compatibility matters too: the container, or its lining, must suit the chemical.",
      },
      { type: "h3", text: "4. What do the transport rules require?" },
      {
        type: "p",
        text: "Most of these products are dangerous goods in transport — methanol and acetone as flammable liquids (Class 3), formaldehyde solution as corrosive (Class 8), phenol as toxic (Class 6.1) and paraformaldehyde as a flammable solid (Class 4.1). Packaging has to be approved for the product’s UN number, labelled correctly and accompanied by the right documents, including the safety data sheet.",
      },
      { type: "h2", text: "Hidden costs worth counting" },
      {
        type: "ul",
        items: [
          "**Handling time** — unloading, moving and decanting forty drums takes far longer than connecting one tanker.",
          "**Residues and empties** — drums and IBCs leave heels and empty packaging that must be drained, returned or disposed of properly.",
          "**Storage space** — packed goods use warehouse floor and bunded area; bulk needs a tank but little else.",
          "**Quality risk** — every transfer is a chance for contamination or moisture pick-up, which matters for grades with tight water limits.",
        ],
      },
      { type: "h2", text: "Tell us how you receive material" },
      {
        type: "p",
        text: "When you [send an enquiry](/contact), include your usual pack size, monthly volume, storage set-up and delivery location. Packaging options vary by product and availability, and the format, dispatch and delivery are coordinated against the terms agreed with you. Read more on our [sourcing and supply page](/sourcing-supply).",
      },
    ],
  },
  {
    slug: "chemical-grades-technical-lab-pharma-food",
    title: "Technical, Laboratory, Pharma or Food Grade? How to Choose the Right Chemical Grade",
    seoTitle: "Chemical Grades Explained: Technical to Pharma",
    description:
      "Technical, laboratory, AR, pharmacopoeia and food grades compared: what each grade guarantees, what it costs you, and how to specify the one you need.",
    excerpt:
      "The same chemical can be sold in several grades, and the label alone does not tell you which one your process needs. Here is what technical, laboratory, analytical, pharmacopoeia and food grades actually guarantee, and how to specify the right one.",
    category: "Product Knowledge",
    published: "2026-12-29",
    image: "pharma",
    products: ["methanol", "acetone", "phenol", "formaldehyde", "paraformaldehyde"],
    body: [
      {
        type: "p",
        text: "**Short answer:** buy the lowest grade whose specification covers every parameter your process is sensitive to, and no higher. Technical or industrial grade suits most manufacturing uses such as resins, coatings and solvents. Laboratory and analytical grades are for testing and research. Pharmacopoeia and food grades are needed only when the chemical ends up in a medicine or a food, and they come with regulatory and documentation duties that go well beyond purity.",
      },
      {
        type: "p",
        text: "A grade is a promise about two things: how pure the material is, and which impurities have been tested and limited. Two drums of [methanol](/products/methanol) can both be more than 99% pure and still behave differently in your process, because one grade limits water, acidity or non-volatile residue and the other does not. Choosing a grade is really choosing which of those limits you need written down.",
      },
      { type: "h2", text: "The common grades at a glance" },
      {
        type: "table",
        head: ["Grade", "Typical use", "What the specification covers", "Relative cost"],
        rows: [
          ["Technical / industrial", "Manufacturing: resins, adhesives, coatings, solvents, intermediates", "Main assay plus the few parameters that matter for industrial use", "Lowest"],
          ["Laboratory (LR)", "General lab work, teaching, non-critical tests", "Assay and a short list of common impurities", "Higher, sold in small packs"],
          ["Analytical reagent (AR / ACS)", "Quantitative analysis, quality control testing", "Tight limits on a defined list of impurities, set by a published standard", "Higher still"],
          ["Pharmacopoeia (IP, BP, USP, Ph. Eur.)", "Medicines: active ingredients, excipients, process solvents", "Every test in the pharmacopoeia monograph, plus GMP and traceability duties", "High"],
          ["Food grade (FCC, FSSAI)", "Food additives, processing aids, food-contact uses", "Identity, assay and limits for heavy metals and other contaminants", "High"],
        ],
      },
      {
        type: "p",
        text: "Grade names are not used the same way by every producer, and a name on its own guarantees nothing. What counts is the specification sheet behind it and the [certificate of analysis](/blog/how-to-read-a-certificate-of-analysis) that comes with each batch.",
      },
      { type: "h2", text: "Technical and industrial grade" },
      {
        type: "p",
        text: "Technical grade, also called industrial or commercial grade, is made for manufacturing. Its specification focuses on the main assay and the handful of properties that affect industrial use, such as water content, colour, acidity or density. It is the grade most plywood, laminate, paint, adhesive and chemical plants buy, because their processes are designed around it.",
      },
      {
        type: "p",
        text: "Technical grade is not a polite word for impure. A good technical-grade specification can be very tight on the parameters that matter. [Phenol](/products/phenol) for phenolic resins, for example, is usually bought on purity, freezing point, water content and colour, because those are the properties that change how the resin behaves. What technical grade does not do is test for impurities that only matter in a laboratory, a medicine or a food.",
      },
      { type: "h3", text: "When technical grade is the right choice" },
      {
        type: "ul",
        items: [
          "The chemical is a raw material or solvent in an industrial process, not an ingredient in a medicine or a food.",
          "Your process has been run successfully on this grade before, or the specification covers every parameter your technical team cares about.",
          "You buy in drums, IBCs, bags or bulk rather than in bottles.",
        ],
      },
      { type: "h2", text: "Laboratory and analytical reagent grades" },
      {
        type: "p",
        text: "Laboratory reagent (LR) grade is a general-purpose grade for teaching, routine lab work and tests where small impurities do not change the result. Analytical reagent (AR) grade goes further: it limits a defined list of impurities to low levels, so that the reagent itself does not distort a measurement. In many markets AR grades are written to the American Chemical Society (ACS) reagent specifications or an equivalent national standard.",
      },
      {
        type: "p",
        text: "These grades are usually sold in bottles and small cans, and they cost far more per kilogram than technical grade. Using AR grade as a production raw material is rarely worth it. If a production process genuinely needs a tighter limit on one impurity, it is normally cheaper to specify that one limit on a technical or special grade than to buy reagent-grade material in bulk.",
      },
      { type: "h2", text: "Pharmacopoeia grades: IP, BP, USP and Ph. Eur." },
      {
        type: "p",
        text: "A pharmacopoeia is an official book of standards for medicines and their ingredients. The Indian Pharmacopoeia (IP), British Pharmacopoeia (BP), United States Pharmacopeia (USP) and European Pharmacopoeia (Ph. Eur.) each publish monographs that list the tests, methods and limits a substance must meet. A product labelled IP, BP or USP grade claims to meet every requirement of the relevant monograph.",
      },
      {
        type: "p",
        text: "Purity is only part of it. A material used in a medicine also has to be made and handled under Good Manufacturing Practice (GMP), with traceability back to the manufacturing site, change control and the documents a drug regulator expects to see. That is why a high-purity technical product is not a substitute for a pharmacopoeia grade, even if the numbers on its certificate look similar.",
      },
      { type: "h3", text: "Questions to answer before buying a pharma grade" },
      {
        type: "ol",
        items: [
          "**Which pharmacopoeia and which edition** does your product registration or customer require?",
          "**What is the material's role:** active ingredient, excipient, or a solvent used in processing?",
          "**Which documents** does your quality team need: certificate of analysis, manufacturer details, GMP evidence, residual solvent or elemental impurity statements?",
          "**Does the manufacturing site need to be approved** in your own supplier qualification before the first order?",
        ],
      },
      { type: "h2", text: "Food grade" },
      {
        type: "p",
        text: "Food-grade chemicals are used as additives, processing aids or in contact with food. Specifications are often written to the Food Chemicals Codex (FCC) or to the standards set by the regulator in the country of use. In India that is the Food Safety and Standards Authority of India (FSSAI), whose regulations list the additives that may be used and the purity criteria they must meet. Food-grade specifications typically add identity tests and strict limits on heavy metals such as lead and arsenic.",
      },
      {
        type: "p",
        text: "As with pharma grades, the documentation matters as much as the material. Food manufacturers usually ask for a specification sheet, a certificate of analysis per batch and evidence that the product was handled so that it could not be contaminated on the way.",
      },
      { type: "h2", text: "How to choose: a five-step check" },
      {
        type: "ol",
        items: [
          "**Start from the end use.** If the chemical goes into a medicine or a food, you need the matching pharmacopoeia or food grade. If it goes into an industrial process, start with technical grade.",
          "**List the parameters your process is sensitive to.** Water, colour, acidity, metals and specific impurities are the usual ones. Ask your production or QC team, and check past problems.",
          "**Compare that list with the specification sheet,** not the grade name. Every parameter on your list should have a limit and a test method.",
          "**Decide which documents each delivery needs:** certificate of analysis, safety data sheet, specification sheet, and any regulatory statements.",
          "**Write the grade and specification on the purchase order,** so the delivery can be checked against it on arrival.",
        ],
      },
      { type: "h2", text: "Mistakes that cost buyers money" },
      {
        type: "ul",
        items: [
          "**Over-specifying:** buying reagent or pharma grade for an industrial process that runs perfectly well on technical grade.",
          "**Under-specifying:** ordering by chemical name only, then discovering that the water or colour limit your process needs was never part of the deal.",
          "**Trusting the label:** treating the words “pure” or “high grade” on a quote as a specification.",
          "**Switching grades without trials:** a different grade, or the same grade from another producer, can behave differently. Run a trial batch first.",
          "**Forgetting the documents:** a pharma or food customer may reject material that is chemically fine but arrives without the paperwork they need.",
        ],
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "Is technical grade lower quality than laboratory grade?" },
      {
        type: "p",
        text: "Not necessarily. Technical grade is tested for the properties that matter in manufacturing, often to tight limits. Laboratory grade is tested for a different set of impurities that matter in lab work. The right question is whether the specification covers what your process needs.",
      },
      { type: "h3", text: "Can I use an industrial-grade solvent in a pharmaceutical plant?" },
      {
        type: "p",
        text: "Only if your quality system and your regulator allow it for that specific use. Solvents used in making medicines are normally held to pharmacopoeia or equivalent standards, with GMP and traceability. Check with your quality assurance team before ordering.",
      },
      { type: "h3", text: "What do AR, LR and ACS mean?" },
      {
        type: "p",
        text: "LR stands for laboratory reagent, a general lab grade. AR stands for analytical reagent, a higher-purity grade with tight impurity limits for analysis. ACS refers to grades that meet the American Chemical Society's reagent specifications.",
      },
      { type: "h3", text: "How do I check which grade I actually received?" },
      {
        type: "p",
        text: "Compare the grade and batch number on the packaging with the certificate of analysis, and the results on the certificate with the specification you ordered against. Our guide on [how to read a certificate of analysis](/blog/how-to-read-a-certificate-of-analysis) walks through it field by field.",
      },
      { type: "h2", text: "Tell us the grade and the application" },
      {
        type: "p",
        text: "When you [send an enquiry](/contact), include the product, the grade or specification you work to, your application, the quantity and the delivery location. Specifications and documentation are coordinated as applicable for each supply; see our [quality page](/quality) and the specification sheets in our [product catalogue](/product-catalog).",
      },
    ],
  },
  {
    slug: "how-to-import-chemicals-into-india-checklist",
    title: "How to Import Chemicals into India: A Buyer’s Checklist",
    seoTitle: "How to Import Chemicals into India: Checklist",
    description:
      "A step-by-step checklist for importing industrial chemicals into India: IEC, HS code and import policy, BIS and safety rules, documents, duty and clearance.",
    excerpt:
      "Importing an industrial chemical into India is mostly a paperwork exercise, and most delays come from a missing licence or a document that does not match. Work through this checklist before the order is placed, not after the ship arrives.",
    category: "Supply & Logistics",
    published: "2026-12-29",
    image: "port",
    products: ["phenol", "methanol", "acetone", "formaldehyde", "paraformaldehyde"],
    body: [
      {
        type: "p",
        text: "**Short answer:** to import a chemical into India you need an Importer Exporter Code (IEC), the correct HS code for the product, confirmation that the import policy for that code allows it, any product-specific registrations or licences, a matching set of shipping and quality documents, and a customs broker to file the Bill of Entry and pay the duty. Most delays come from the steps buyers check last.",
      },
      {
        type: "p",
        text: "This checklist covers the general steps for industrial chemicals such as solvents and resin raw materials. Rules change and some products carry extra controls, so confirm the current position for your exact product with your customs broker and the relevant authority before you place the order.",
      },
      { type: "h2", text: "Step 1: Get an Importer Exporter Code (IEC)" },
      {
        type: "p",
        text: "An IEC is the registration that lets a business import or export goods in India. It is issued online by the Directorate General of Foreign Trade (DGFT) and is linked to the business's PAN. Customs will not clear a commercial import without it, so this is the first thing to have in place. Keep the IEC details updated on the DGFT portal, because an outdated IEC can hold up clearance.",
      },
      { type: "h2", text: "Step 2: Classify the product with the right HS code" },
      {
        type: "p",
        text: "Every product is classified under the Harmonised System (HS). India uses an eight-digit version of the code in its customs tariff and its import policy, known as ITC(HS). The HS code decides the duty rate, whether the import is free or restricted, and which other rules apply. Getting it wrong can mean paying the wrong duty, delays while customs reclassifies the goods, or penalties.",
      },
      {
        type: "ul",
        items: [
          "Classify by the chemical's exact identity, using its name and CAS number, and by its form (for example, a solution or a solid).",
          "Check the code against the supplier's commercial invoice and safety data sheet, so all documents agree.",
          "Ask your customs broker to confirm the classification before the first shipment.",
        ],
      },
      {
        type: "p",
        text: "Our [product pages](/products) list the HS code and CAS number for each product we handle, as a starting point for your own classification.",
      },
      { type: "h2", text: "Step 3: Check the import policy for that code" },
      {
        type: "p",
        text: "The ITC(HS) import policy marks each code as free, restricted or prohibited. Most industrial chemicals are free to import, but restricted items need an authorisation from DGFT before shipment, and some codes carry policy conditions. Read the policy and any notes for your code on the DGFT website, and check again for repeat orders, because policies are amended from time to time.",
      },
      { type: "h2", text: "Step 4: Check product-specific rules" },
      {
        type: "p",
        text: "Beyond customs, several sets of rules can apply to a chemical depending on what it is and how it will be stored and used. Work through each one:",
      },
      {
        type: "table",
        head: ["Rule area", "What to check", "Who to ask"],
        rows: [
          ["BIS Quality Control Orders", "Whether the product falls under a Quality Control Order that requires the producer to hold a BIS licence", "Bureau of Indian Standards list for your product"],
          ["Hazardous chemical rules", "Notification, storage and safety duties for hazardous chemicals at your site", "State factory or environment authority, your safety consultant"],
          ["Storage licences for flammables", "Whether the quantity of flammable solvent you will store needs a licence", "PESO or the state licensing authority"],
          ["Controlled substances", "Whether the product is notified as a controlled substance or precursor, which needs registration and import permission", "Narcotics Commissioner's current list"],
          ["Pharma and food uses", "Extra approvals if the chemical goes into a medicine or a food", "CDSCO or FSSAI, depending on the use"],
        ],
      },
      {
        type: "p",
        text: "BIS Quality Control Orders deserve special attention. When a product is covered, imports are generally allowed only if the overseas manufacturer holds a valid BIS licence for it, and the list of covered chemicals has changed several times in recent years. Check the current status for your product before you agree a source.",
      },
      { type: "h2", text: "Step 5: Agree the specification and the Incoterms" },
      {
        type: "p",
        text: "Before you sign, settle what is being bought and who is responsible for what along the way:",
      },
      {
        type: "ul",
        items: [
          "**Specification:** the grade, the parameters and limits, and the test methods, referenced on the purchase order. Our guide to [chemical grades](/blog/chemical-grades-technical-lab-pharma-food) explains how to set this.",
          "**Packaging:** drums, IBCs, bags or ISO tanks, matched to your storage. See [choosing packaging for industrial chemicals](/blog/choosing-packaging-for-industrial-chemicals).",
          "**Incoterms:** for example FOB, CFR or CIF, which decide who pays freight and insurance and where risk passes to you.",
          "**Port of discharge and final delivery location,** so freight and inland transport can be planned.",
        ],
      },
      { type: "h2", text: "Step 6: Collect a matching set of documents" },
      {
        type: "p",
        text: "Customs, your bank and your own quality team all rely on the same documents, and they must agree with each other on product name, HS code, quantity and value.",
      },
      {
        type: "table",
        head: ["Document", "Why it matters"],
        rows: [
          ["Commercial invoice", "States the product, quantity, value and Incoterms; the basis for duty"],
          ["Packing list", "Shows the packages, net and gross weights, and marks"],
          ["Bill of lading or airway bill", "The transport document; needed to take delivery"],
          ["Certificate of origin", "Needed to claim a lower duty under a trade agreement, where one applies"],
          ["Certificate of analysis (COA)", "Shows the batch meets the agreed specification"],
          ["Safety data sheet (SDS / MSDS)", "Hazard, handling and transport information for customs, the transporter and your site"],
          ["Insurance certificate", "Where you or the seller insure the cargo, depending on the Incoterms"],
          ["Licences and registrations", "Any BIS, controlled-substance or other permission from Step 4"],
        ],
      },
      {
        type: "p",
        text: "If you are not sure what a COA should show, read our guide on [how to read a certificate of analysis](/blog/how-to-read-a-certificate-of-analysis). Our [product catalogue](/product-catalog) also holds COA and MSDS examples for many of the products we handle.",
      },
      { type: "h2", text: "Step 7: File the Bill of Entry and pay the duty" },
      {
        type: "p",
        text: "Your customs broker files the Bill of Entry electronically on ICEGATE, the Indian customs portal, ideally before the cargo arrives. Customs may assess it on the documents alone or inspect the goods. Import duty on most chemicals is made up of Basic Customs Duty, the Social Welfare Surcharge and Integrated GST (IGST). IGST paid on import can usually be claimed as input tax credit by a GST-registered business. Check the current rates for your HS code, since they change with the annual budget and other notifications.",
      },
      { type: "h2", text: "Step 8: Clear, transport and receive" },
      {
        type: "ul",
        items: [
          "Once duty is paid and customs gives an out-of-charge order, arrange pick-up promptly, because port storage and container detention charges add up quickly.",
          "Hazardous chemicals must move by road in vehicles and with labelling that meet the transport rules for their hazard class.",
          "On arrival, check the batch numbers on the packaging against the COA, take a retained sample, and file the documents for your records.",
        ],
      },
      { type: "h2", text: "Common delays and how to avoid them" },
      {
        type: "ul",
        items: [
          "**Mismatched documents:** a different product name or HS code on the invoice and the SDS. Check every document against the purchase order before the ship sails.",
          "**A missing licence:** a BIS licence or controlled-substance permission discovered at the port. Settle Step 4 before you agree the source.",
          "**Wrong classification:** a code chosen on price rather than identity. Confirm it with your broker first.",
          "**Late filing:** filing the Bill of Entry after arrival instead of in advance, which adds days of port charges.",
        ],
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "Do I need an IEC to import chemicals into India?" },
      {
        type: "p",
        text: "Yes, for commercial imports. The IEC is issued online by DGFT and is linked to the business's PAN. A few narrow exemptions exist, such as imports for personal use, but they do not cover normal business purchases.",
      },
      { type: "h3", text: "How do I find the HS code for a chemical?" },
      {
        type: "p",
        text: "Start from the chemical's name, CAS number and form, and look it up in the Indian customs tariff. Confirm the code with your customs broker, and make sure the supplier uses the same code on the invoice.",
      },
      { type: "h3", text: "Can I import chemicals without a BIS licence?" },
      {
        type: "p",
        text: "For most chemicals, BIS certification is not required. For products covered by a Quality Control Order, the overseas manufacturer generally needs a valid BIS licence for the import to be cleared. Check the current list for your product.",
      },
      { type: "h3", text: "Can I avoid importing altogether?" },
      {
        type: "p",
        text: "Often, yes. Buying from a supplier who handles sourcing and supply within India means the import formalities, where there are any, are handled before the material reaches you.",
      },
      { type: "h2", text: "Share your requirement" },
      {
        type: "p",
        text: "If you would rather not manage every step yourself, [send us your requirement](/contact) with the product, grade, quantity and delivery location. Read how we work on our [sourcing and supply page](/sourcing-supply).",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

const WORDS_PER_MINUTE = 220;

/** Estimated reading time in whole minutes */
export function readingMinutes(post: BlogPost) {
  const text = post.body
    .flatMap((b) => ("text" in b ? [b.text] : "items" in b ? b.items : [...b.head, ...b.rows.flat()]))
    .join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / WORDS_PER_MINUTE));
}

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function formatPostDate(iso: string) {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`));
}
