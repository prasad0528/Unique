/**
 * Unique Home Edit — Interior design services content.
 * Shared by the services listing and individual service pages.
 */
(function (global) {
  "use strict";

  var gallery = [
    "images/gallery/gallery-01.jpg",
    "images/gallery/gallery-02.jpg",
    "images/gallery/gallery-03.jpg",
    "images/gallery/1.png",
    "images/gallery/2.png",
    "images/gallery/5.png",
    "images/gallery/6.png",
    "images/gallery/pexels-olga-solo-84330351-10693869.jpg",
    "images/gallery/pexels-vladimirsrajber-18436011.jpg",
    "images/gallery/pexels-nietjuhart-18239360.jpg"
  ];

  var sharedProcess = [
    {
      title: "Discovery conversation",
      detail: "We learn how you live, what the room needs to do, and the atmosphere you want to create."
    },
    {
      title: "Concept and direction",
      detail: "We propose a clear design direction with materials, palette, and layout options suited to your home."
    },
    {
      title: "Refinement",
      detail: "Together we refine finishes, furniture, and styling choices until the plan feels settled."
    },
    {
      title: "Delivery",
      detail: "We guide installation and styling so the finished space feels composed, practical, and personal."
    }
  ];

  var services = [
    {
      id: "interior-design-consultation",
      title: "Interior Design Consultation",
      shortTitle: "Consultation",
      summary: "A focused session to clarify direction, priorities, and next steps for your home.",
      description:
        "An Interior Design Consultation gives you expert eyes on your space without committing to a full project. We walk through your goals, assess the room, and leave you with clear recommendations you can act on.",
      image: gallery[0],
      imageAlt: "Styled living space used as a placeholder for design consultation. Not a photograph of our work.",
      benefits: [
        "Clarity on what to keep, change, or invest in first",
        "A professional second opinion on layout and flow",
        "Practical advice tailored to your budget and timeline",
        "Confidence before larger purchases or renovations"
      ],
      included: [
        "On-site or virtual walkthrough of the space",
        "Discussion of lifestyle needs and design goals",
        "Priority recommendations for furniture, colour, and layout",
        "Written summary of next steps after the session"
      ],
      process: sharedProcess,
      faq: [
        {
          q: "How long is a consultation?",
          a: "Most sessions last 60–90 minutes, with time afterward for a concise written summary."
        },
        {
          q: "Do I need drawings or mood boards ready?",
          a: "No. Bring any photos, measurements, or references you have. We can work from the room itself."
        },
        {
          q: "Can this lead into a full design project?",
          a: "Yes. Many clients begin with a consultation and continue into a room or whole-home project."
        }
      ],
      related: ["complete-home-interior-design", "space-planning", "color-consultation"]
    },
    {
      id: "complete-home-interior-design",
      title: "Complete Home Interior Design",
      shortTitle: "Complete home",
      summary: "End-to-end design for every primary room, composed as one coherent home.",
      description:
        "Complete Home Interior Design shapes your entire residence as a single composition. From entry to private suites, we align layout, materials, lighting, and furnishings so every room belongs to the same calm, elevated story.",
      image: gallery[1],
      imageAlt: "Open living and dining area used as a placeholder for complete home design. Not a photograph of our work.",
      benefits: [
        "A unified look across living, dining, bedrooms, and more",
        "Fewer mismatched purchases and unfinished corners",
        "Spaces planned for how your household actually lives",
        "One design partner from concept through styling"
      ],
      included: [
        "Whole-home discovery and spatial assessment",
        "Concept boards, palette, and material direction",
        "Furniture and layout plans for key rooms",
        "Styling guidance and finish coordination",
        "Phased recommendations if you prefer to roll out over time"
      ],
      process: sharedProcess,
      faq: [
        {
          q: "Do you work on apartments and villas?",
          a: "Yes. We design for apartments, villas, and townhomes, adapting the plan to the architecture you have."
        },
        {
          q: "Can we renovate in phases?",
          a: "Absolutely. We can sequence rooms so the home stays livable while the design unfolds."
        },
        {
          q: "Are furnishings included?",
          a: "We specify and guide selection. Procurement can be managed with you or through preferred vendors."
        }
      ],
      related: ["interior-design-consultation", "space-planning", "home-styling"]
    },
    {
      id: "living-room-design",
      title: "Living Room Design",
      shortTitle: "Living room",
      summary: "A living room that hosts well, relaxes easily, and feels refined every day.",
      description:
        "Living Room Design balances comfort and presence. We refine seating layout, lighting, textiles, and focal points so the room works for conversation, quiet evenings, and guests alike.",
      image: gallery[2],
      imageAlt: "Living room seating vignette used as a placeholder. Not a photograph of our work.",
      benefits: [
        "Better seating arrangements and traffic flow",
        "A clear focal point without visual clutter",
        "Layered lighting for day and evening use",
        "A room that feels finished, not temporary"
      ],
      included: [
        "Layout plan for seating and circulation",
        "Furniture and rug scale recommendations",
        "Colour, textile, and accent guidance",
        "Styling of surfaces, art, and soft furnishings"
      ],
      process: sharedProcess,
      faq: [
        {
          q: "Can you work with existing sofas and storage?",
          a: "Yes. We often reconfigure and restyle what you already own before suggesting new pieces."
        },
        {
          q: "What if the room is open to the dining area?",
          a: "We design the living zone so it connects gracefully with adjacent spaces rather than competing with them."
        }
      ],
      related: ["home-styling", "space-planning", "decor-consultation"]
    },
    {
      id: "bedroom-design",
      title: "Bedroom Design",
      shortTitle: "Bedroom",
      summary: "Restful bedrooms with calm colour, soft layers, and thoughtful storage.",
      description:
        "Bedroom Design centres on rest. We shape the bed wall, lighting, textiles, and storage so the room feels quiet, personal, and easy to keep composed.",
      image: gallery[3],
      imageAlt: "Bedroom corner used as a placeholder for bedroom design. Not a photograph of our work.",
      benefits: [
        "A calmer palette and softer evening lighting",
        "Bed and storage placement that feels intentional",
        "Textiles chosen for comfort and longevity",
        "A private retreat that still fits the rest of the home"
      ],
      included: [
        "Layout for bed, storage, and bedside zones",
        "Colour and material direction",
        "Bedding, curtain, and lighting recommendations",
        "Styling for dressers, niches, and seating corners"
      ],
      process: sharedProcess,
      faq: [
        {
          q: "Do you design wardrobes?",
          a: "We advise on wardrobe layout and finishes, and can coordinate with carpenters or modular makers."
        },
        {
          q: "Can guest bedrooms be included?",
          a: "Yes. Guest rooms can be designed for flexibility without feeling sparse or hotel-like."
        }
      ],
      related: ["room-makeover", "color-consultation", "home-styling"]
    },
    {
      id: "kitchen-design",
      title: "Kitchen Design",
      shortTitle: "Kitchen",
      summary: "Kitchens planned for daily cooking, clear work zones, and lasting materials.",
      description:
        "Kitchen Design focuses on how you cook and gather. We refine work triangles, storage, finishes, and lighting so the kitchen feels efficient, bright, and consistent with the rest of your home.",
      image: gallery[4],
      imageAlt: "Kitchen and dining setting used as a placeholder. Not a photograph of our work.",
      benefits: [
        "Smarter storage and clearer prep zones",
        "Materials chosen for durability and ease of care",
        "Lighting that supports cooking and ambience",
        "A kitchen that connects cleanly to dining or living areas"
      ],
      included: [
        "Workflow and layout assessment",
        "Cabinet and countertop material direction",
        "Appliance and hardware guidance",
        "Backsplash, lighting, and styling recommendations"
      ],
      process: sharedProcess,
      faq: [
        {
          q: "Do you handle full kitchen renovations?",
          a: "We provide the design direction and coordinate with contractors. Construction is managed by your build team."
        },
        {
          q: "Can you refresh a kitchen without replacing cabinets?",
          a: "Often yes — through hardware, colour, lighting, counters, and carefully chosen styling."
        }
      ],
      related: ["space-planning", "complete-home-interior-design", "color-consultation"]
    },
    {
      id: "home-styling",
      title: "Home Styling",
      shortTitle: "Home styling",
      summary: "Edit, layer, and finish rooms so they feel intentional and lived-in.",
      description:
        "Home Styling elevates rooms you already have. We curate furniture placement, textiles, art, and objects so surfaces feel considered and the home reads as one polished environment.",
      image: gallery[5],
      imageAlt: "Styled console and decor used as a placeholder for home styling. Not a photograph of our work.",
      benefits: [
        "Immediate visual impact without major renovation",
        "Cohesive styling across multiple rooms",
        "Less clutter and stronger focal points",
        "A finished look ready for everyday living or hosting"
      ],
      included: [
        "Styling plan for key rooms and surfaces",
        "Furniture rearrangement where helpful",
        "Textile, art, and accessory curation",
        "Optional shopping list for missing pieces"
      ],
      process: [
        {
          title: "Walkthrough and edit",
          detail: "We assess what stays, what moves, and what no longer serves the room."
        },
        {
          title: "Layer and compose",
          detail: "We build depth with textiles, lighting, and objects in balanced groupings."
        },
        {
          title: "Finish and photograph",
          detail: "Final adjustments leave the home camera-ready and easy to maintain."
        }
      ],
      faq: [
        {
          q: "Will you use items I already own?",
          a: "Whenever possible. We prefer editing and elevating your pieces before buying more."
        },
        {
          q: "How is this different from a full redesign?",
          a: "Styling focuses on arrangement and finishing layers rather than structural or cabinetry changes."
        }
      ],
      related: ["decor-consultation", "room-makeover", "living-room-design"]
    },
    {
      id: "room-makeover",
      title: "Room Makeover",
      shortTitle: "Room makeover",
      summary: "A concentrated transformation of one room with high visual return.",
      description:
        "A Room Makeover is ideal when one space needs attention now. We rework layout, colour accents, lighting, and styling to deliver a noticeable change within a defined scope.",
      image: gallery[6],
      imageAlt: "Transformed room vignette used as a placeholder for room makeover. Not a photograph of our work.",
      benefits: [
        "Fast, focused improvement in a single room",
        "Clear budget boundaries from the start",
        "A refreshed look that still respects the home",
        "Momentum for future rooms if you choose to continue"
      ],
      included: [
        "Scope definition for one primary room",
        "Layout and palette recommendations",
        "Furniture and styling updates",
        "Before-and-after guidance for maintenance"
      ],
      process: sharedProcess,
      faq: [
        {
          q: "Which rooms work best for a makeover?",
          a: "Living rooms, bedrooms, dining areas, and home offices typically see the strongest results."
        },
        {
          q: "How long does a makeover take?",
          a: "Most makeovers move from brief to finished styling within a few weeks, depending on sourcing."
        }
      ],
      related: ["home-styling", "bedroom-design", "living-room-design"]
    },
    {
      id: "space-planning",
      title: "Space Planning",
      shortTitle: "Space planning",
      summary: "Layouts that improve flow, scale, and how each room is used.",
      description:
        "Space Planning solves circulation and proportion first. We map furniture footprints, clearances, and zones so rooms feel open, usable, and correctly scaled before finishes are chosen.",
      image: gallery[7],
      imageAlt: "Open-plan interior used as a placeholder for space planning. Not a photograph of our work.",
      benefits: [
        "Rooms that feel larger without structural changes",
        "Furniture sized correctly for the footprint",
        "Clear zones for living, dining, work, or play",
        "Fewer costly layout mistakes later"
      ],
      included: [
        "Measured assessment of the space",
        "One or more layout options",
        "Furniture scale and placement guidance",
        "Notes on lighting and storage opportunities"
      ],
      process: [
        {
          title: "Measure and observe",
          detail: "We record dimensions and how people currently move through the room."
        },
        {
          title: "Propose layouts",
          detail: "We present options that balance aesthetics with daily function."
        },
        {
          title: "Lock the plan",
          detail: "You choose a direction that becomes the foundation for design or styling."
        }
      ],
      faq: [
        {
          q: "Do I need architectural drawings?",
          a: "Helpful but not required. We can measure on site and work from clear floor sketches."
        },
        {
          q: "Is this useful before buying furniture?",
          a: "Yes. Space planning is the best safeguard against pieces that overwhelm or under-serve a room."
        }
      ],
      related: ["interior-design-consultation", "complete-home-interior-design", "living-room-design"]
    },
    {
      id: "color-consultation",
      title: "Color Consultation",
      shortTitle: "Colour",
      summary: "Palettes that feel calm, cohesive, and true to natural light in your home.",
      description:
        "Color Consultation helps you choose wall colours, accents, and material tones with confidence. We study your light, finishes, and adjoining rooms so the palette feels intentional from morning to evening.",
      image: gallery[8],
      imageAlt: "Softly lit interior used as a placeholder for colour consultation. Not a photograph of our work.",
      benefits: [
        "Colours that flatter your light and existing finishes",
        "A palette that connects rooms instead of isolating them",
        "Fewer paint samples and second-guessing",
        "Guidance for accents, textiles, and metal tones"
      ],
      included: [
        "Review of current finishes and lighting",
        "Primary, secondary, and accent colour recommendations",
        "Notes for walls, ceilings, and trim where relevant",
        "Suggestions for carrying the palette into soft furnishings"
      ],
      process: [
        {
          title: "Observe the light",
          detail: "We look at orientation, existing materials, and how colours shift through the day."
        },
        {
          title: "Build the palette",
          detail: "We propose a restrained set of tones with clear roles for each surface."
        },
        {
          title: "Apply with confidence",
          detail: "You receive practical notes for testing and painting or specifying finishes."
        }
      ],
      faq: [
        {
          q: "Do you recommend specific paint brands?",
          a: "We can suggest finishes and sample approaches. Brand choice can follow availability and preference."
        },
        {
          q: "Can colour work cover the whole home?",
          a: "Yes. Whole-home palettes keep transitions soft while giving each room its own character."
        }
      ],
      related: ["decor-consultation", "interior-design-consultation", "bedroom-design"]
    },
    {
      id: "decor-consultation",
      title: "Decor Consultation",
      shortTitle: "Decor",
      summary: "Curated guidance for art, objects, textiles, and finishing details.",
      description:
        "Decor Consultation focuses on the finishing layer. We help you select and place art, mirrors, accessories, and textiles so shelves, walls, and corners feel edited rather than crowded.",
      image: gallery[9],
      imageAlt: "Decor and object styling used as a placeholder. Not a photograph of our work.",
      benefits: [
        "Decor that supports the room instead of competing with it",
        "Balanced vignettes and wall compositions",
        "A shopping shortlist with clear priorities",
        "A more personal, collected atmosphere"
      ],
      included: [
        "Assessment of existing decor and empty zones",
        "Recommendations for art scale and placement",
        "Accessory and textile guidance",
        "Optional shopping accompaniment or source list"
      ],
      process: [
        {
          title: "Edit first",
          detail: "We remove visual noise and identify what already earns its place."
        },
        {
          title: "Select with intent",
          detail: "New pieces are chosen for scale, material, and how they sit with your palette."
        },
        {
          title: "Style and settle",
          detail: "We place everything so the room feels finished and easy to refresh later."
        }
      ],
      faq: [
        {
          q: "Do I have to buy everything new?",
          a: "No. We often restyle what you own and only fill deliberate gaps."
        },
        {
          q: "Can this be combined with home styling?",
          a: "Yes. Decor consultation pairs naturally with a broader styling session."
        }
      ],
      related: ["home-styling", "color-consultation", "room-makeover"]
    }
  ];

  function getServiceById(id) {
    for (var i = 0; i < services.length; i += 1) {
      if (services[i].id === id) {
        return services[i];
      }
    }
    return null;
  }

  function getRelatedServices(service) {
    if (!service || !service.related) {
      return [];
    }
    return service.related
      .map(getServiceById)
      .filter(function (item) {
        return Boolean(item);
      });
  }

  global.UHE = global.UHE || {};
  global.UHE.services = services;
  global.UHE.getServiceById = getServiceById;
  global.UHE.getRelatedServices = getRelatedServices;
})(window);
