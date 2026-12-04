/**
 * Unique Home Edit — global layout components.
 *
 * Reusable, dependency-free builders for the site shell and page structure.
 * Every builder returns an HTML string; escaping is handled here so callers
 * only pass plain text.
 *
 *   Shell:     header(), footer(), mount()
 *   Structure: container(), section(), pageTitle(), breadcrumbs(), cta()
 *   Controls:  button()
 *   Content:   featureSection()
 *   Page:      render(mainElement, parts)
 *
 * Pages place <div data-site-header></div> and <div data-site-footer></div>
 * where the shell belongs; mount() replaces them with the real elements.
 * Load this file before main.js.
 */
(function (global) {
  "use strict";

  var U = (global.UHE = global.UHE || {});
  var doc = global.document;

  /* ------------------------------------------------------------------ *
   * Site configuration — the single source of truth for navigation
   * ------------------------------------------------------------------ */

  var CONTACT = {
    phone: "+91 96765 72260",
    tel: "tel:+919676572260",
    email: "uniquehomeedit@gmail.com",
    place: "Hitech City, Hyderabad"
  };

  function svc(id) {
    return "service.html?id=" + id;
  }

  /* Top-level items with `children` render as dropdowns (disclosure menus).
     A dropdown's first child is always its overview page, so the parent
     button can stay a pure toggle. */
  var NAV = [
    { label: "Home", href: "index.html" },
    {
      label: "Interior",
      href: "interior.html",
      children: [
        { label: "Interior overview", href: "interior.html" },
        { label: "Living Room Design", href: svc("living-room-design") },
        { label: "Bedroom Design", href: svc("bedroom-design") },
        { label: "Kitchen Design", href: svc("kitchen-design") },
        { label: "Space Planning", href: svc("space-planning") },
        { label: "Complete Home Interiors", href: svc("complete-home-interior-design") }
      ]
    },
    { label: "Room Ideas", href: "room-ideas.html" },
    {
      label: "Home Styling",
      href: "home-styling.html",
      children: [
        { label: "Home Styling overview", href: "home-styling.html" },
        { label: "Home Styling Service", href: svc("home-styling") },
        { label: "Room Makeover", href: svc("room-makeover") },
        { label: "Decor Consultation", href: svc("decor-consultation") },
        { label: "Color Consultation", href: svc("color-consultation") }
      ]
    },
    {
      label: "Inspiration",
      href: "inspiration.html",
      children: [
        { label: "Inspiration overview", href: "inspiration.html" },
        { label: "Our Work", href: "work.html" },
        { label: "Seasons", href: "seasons.html" }
      ]
    },
    { label: "Our Services", href: "services.html" },
    { label: "About", href: "about.html" },
    { label: "Contact", href: "contact.html", cta: true }
  ];

  /* Pages that exist but are not part of the primary navigation. */
  var EXTRA_TRAILS = {
    "consultation.html": [
      { label: "Our Services", href: "services.html" },
      { label: "Consultation" }
    ],
    "privacy.html": [{ label: "Privacy Policy" }],
    "terms.html": [{ label: "Terms & Conditions" }]
  };

  var FOOTER_COLUMNS = [
    {
      heading: "Interior",
      links: [
        { label: "Interior overview", href: "interior.html" },
        { label: "Living Room Design", href: svc("living-room-design") },
        { label: "Bedroom Design", href: svc("bedroom-design") },
        { label: "Kitchen Design", href: svc("kitchen-design") },
        { label: "Space Planning", href: svc("space-planning") }
      ]
    },
    {
      heading: "Home Styling",
      links: [
        { label: "Home Styling overview", href: "home-styling.html" },
        { label: "Home Styling Service", href: svc("home-styling") },
        { label: "Room Makeover", href: svc("room-makeover") },
        { label: "Decor Consultation", href: svc("decor-consultation") },
        { label: "Color Consultation", href: svc("color-consultation") }
      ]
    },
    {
      heading: "Services",
      links: [
        { label: "Our Services", href: "services.html" },
        { label: "Interior Design Consultation", href: svc("interior-design-consultation") },
        { label: "Complete Home Interiors", href: svc("complete-home-interior-design") },
        { label: "Book a consultation", href: "consultation.html" }
      ]
    }
  ];

  var SOCIALS = ["Instagram", "Pinterest", "Facebook", "YouTube"];

  /* ------------------------------------------------------------------ *
   * Helpers
   * ------------------------------------------------------------------ */

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function splitHref(href) {
    var i = href.indexOf("?");
    return i < 0
      ? { file: href, search: "" }
      : { file: href.slice(0, i), search: href.slice(i) };
  }

  function currentPage() {
    var file = global.location.pathname.split("/").pop();
    return { file: file || "index.html", search: global.location.search };
  }

  function isCurrent(href) {
    var target = splitHref(href);
    var here = currentPage();
    if (target.file !== here.file) {
      return false;
    }
    return target.search ? target.search === here.search : true;
  }

  /* ------------------------------------------------------------------ *
   * Controls
   * ------------------------------------------------------------------ */

  /**
   * @param {{label:string, href:string, variant?:'primary'|'secondary'|'light',
   *          onDark?:boolean, className?:string, current?:boolean}} opts
   */
  function button(opts) {
    var classes = ["btn"];
    var variant = opts.variant || "primary";
    if (variant === "secondary") {
      classes.push(opts.onDark ? "btn-ghost-on-dark" : "btn-secondary");
    } else if (variant === "light") {
      classes.push("btn-light");
    }
    if (opts.className) {
      classes.push(opts.className);
    }
    return (
      '<a class="' + classes.join(" ") + '" href="' + esc(opts.href) + '"' +
      (opts.current ? ' aria-current="page"' : "") + ">" +
      esc(opts.label) + "</a>"
    );
  }

  /* ------------------------------------------------------------------ *
   * Structure components
   * ------------------------------------------------------------------ */

  function container(inner, className) {
    return '<div class="wrap page-container' + (className ? " " + className : "") + '">' + inner + "</div>";
  }

  /**
   * @param {{tone?:'white'|'light'|'warm'|'navy', labelledBy?:string,
   *          id?:string, tight?:boolean, content:string}} opts
   */
  function section(opts) {
    var tone = opts.tone || "white";
    return (
      '<section class="section section-' + tone + (opts.tight ? " tight" : "") + '"' +
      (opts.id ? ' id="' + esc(opts.id) + '"' : "") +
      (opts.labelledBy ? ' aria-labelledby="' + esc(opts.labelledBy) + '"' : "") + ">" +
      container(opts.content, "section-container") +
      "</section>"
    );
  }

  /** Breadcrumb trail. The last item is the current page and is not a link. */
  function breadcrumbs(items) {
    if (!items || items.length < 2) {
      return "";
    }
    var last = items.length - 1;
    return (
      '<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>' +
      items
        .map(function (item, index) {
          if (index === last || !item.href) {
            return '<li><span aria-current="page">' + esc(item.label) + "</span></li>";
          }
          return '<li><a href="' + esc(item.href) + '">' + esc(item.label) + "</a></li>";
        })
        .join("") +
      "</ol></nav>"
    );
  }

  /** Breadcrumb trail for the page currently open, derived from NAV. */
  function trailForCurrentPage() {
    var here = currentPage();
    var home = { label: "Home", href: "index.html" };
    var i;
    var j;

    if (here.file === "index.html") {
      return null;
    }
    if (EXTRA_TRAILS[here.file]) {
      return [home].concat(EXTRA_TRAILS[here.file]);
    }

    for (i = 0; i < NAV.length; i += 1) {
      var top = NAV[i];
      if (splitHref(top.href).file === here.file) {
        return [home, { label: top.label }];
      }
      if (top.children) {
        for (j = 0; j < top.children.length; j += 1) {
          var child = top.children[j];
          if (child.href !== top.href && isCurrent(child.href)) {
            return [home, { label: top.label, href: top.href }, { label: child.label }];
          }
        }
      }
    }
    return [home, { label: doc.title.replace(/\s*[—|-].*$/, "") }];
  }

  /**
   * Page title block (dark editorial hero used by inner pages).
   * `crumbs`: array of items, `false` to omit, or omitted for automatic.
   */
  function pageTitle(opts) {
    var crumbs = opts.crumbs === undefined ? trailForCurrentPage() : opts.crumbs;
    return (
      '<section class="page-hero"><div class="wrap page-container">' +
      (crumbs ? breadcrumbs(crumbs) : "") +
      (opts.eyebrow ? '<p class="eyebrow">' + esc(opts.eyebrow) + "</p>" : "") +
      "<h1>" + esc(opts.title) + "</h1>" +
      (opts.lede ? '<p class="lede">' + esc(opts.lede) + "</p>" : "") +
      (opts.actions ? '<div class="hero-actions">' + opts.actions + "</div>" : "") +
      "</div></section>"
    );
  }

  /** Closing call-to-action band. */
  function cta(opts) {
    var id = opts.id || "cta-heading";
    return (
      '<section class="cta" aria-labelledby="' + esc(id) + '"><div class="wrap page-container">' +
      '<h2 id="' + esc(id) + '">' + esc(opts.title) + "</h2>" +
      (opts.text ? "<p>" + esc(opts.text) + "</p>" : "") +
      button({ label: opts.buttonLabel, href: opts.buttonHref, variant: "light" }) +
      "</div></section>"
    );
  }

  /* ------------------------------------------------------------------ *
   * Image-based feature section
   * ------------------------------------------------------------------ */

  /**
   * @param {{id:string, eyebrow?:string, title:string, paragraphs:string[],
   *          image:string, imageAlt:string, reverse?:boolean,
   *          tone?:string, actions?:string}} opts
   */
  function featureSection(opts) {
    var headingId = opts.id + "-heading";
    var copy =
      '<div class="feature-copy">' +
      (opts.eyebrow ? '<p class="eyebrow">' + esc(opts.eyebrow) + "</p>" : "") +
      '<h2 id="' + esc(headingId) + '">' + esc(opts.title) + "</h2>" +
      opts.paragraphs
        .map(function (text) {
          return "<p>" + esc(text) + "</p>";
        })
        .join("") +
      (opts.actions ? '<div class="feature-actions">' + opts.actions + "</div>" : "") +
      "</div>";
    var media =
      '<figure class="feature-media">' +
      '<img src="' + esc(opts.image) + '" width="1200" height="900" alt="' + esc(opts.imageAlt) + '" loading="lazy">' +
      "</figure>";

    return section({
      tone: opts.tone || "white",
      id: opts.id,
      labelledBy: headingId,
      content: '<div class="feature-section' + (opts.reverse ? " is-reverse" : "") + '">' + copy + media + "</div>"
    });
  }

  /* ------------------------------------------------------------------ *
   * Header
   * ------------------------------------------------------------------ */

  function renderNavItem(item, index) {
    var active;
    var id;

    if (item.cta) {
      return (
        '<li class="uhe-nav-item uhe-nav-cta">' +
        button({ label: item.label, href: item.href, className: "btn-nav", current: isCurrent(item.href) }) +
        "</li>"
      );
    }

    if (item.children) {
      id = "uhe-sub-" + index;
      active = item.children.some(function (child) {
        return isCurrent(child.href);
      });
      return (
        '<li class="uhe-nav-item has-sub' + (active ? " is-active" : "") + '" data-sub>' +
        '<button type="button" class="uhe-nav-trigger" aria-expanded="false" aria-controls="' + id + '">' +
        "<span>" + esc(item.label) + "</span>" +
        '<span class="uhe-chevron" aria-hidden="true"></span></button>' +
        '<ul class="uhe-sub" id="' + id + '">' +
        item.children
          .map(function (child) {
            var here = isCurrent(child.href);
            return (
              '<li><a href="' + esc(child.href) + '"' + (here ? ' aria-current="page"' : "") + ">" +
              esc(child.label) + "</a></li>"
            );
          })
          .join("") +
        "</ul></li>"
      );
    }

    active = isCurrent(item.href);
    return (
      '<li class="uhe-nav-item' + (active ? " is-active" : "") + '">' +
      '<a class="uhe-nav-link" href="' + esc(item.href) + '"' + (active ? ' aria-current="page"' : "") + ">" +
      "<span>" + esc(item.label) + "</span></a></li>"
    );
  }

  function header() {
    /* A single-service page (service.html?id=…) belongs to "Our Services"
       unless one of the dropdowns already lists it. */
    var here = currentPage();
    var listedInDropdown = NAV.some(function (item) {
      return (item.children || []).some(function (child) {
        return isCurrent(child.href);
      });
    });
    var markup = NAV.map(renderNavItem).join("");
    if (here.file === "service.html" && !listedInDropdown) {
      markup = markup.replace(
        'class="uhe-nav-item"><a class="uhe-nav-link" href="services.html"',
        'class="uhe-nav-item is-active"><a class="uhe-nav-link" href="services.html"'
      );
    }

    return (
      '<header class="uhe-header">' +
      '<div class="uhe-header-inner">' +
      '<a href="index.html" class="site-logo-link brand-lockup" aria-label="Unique Home Edit, home">' +
      '<span class="brand-emblem" aria-hidden="true">' +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<path fill="#7F9278" d="M13 33c-6.2-.4-9.4 4.2-7.2 8.6 4.6-.6 7.2-4 7.2-8.6z"/>' +
      '<path fill="#6E8468" d="M14.2 26.5c-5.4-2.6-9.6 1.2-8 6.2 4.4.4 7.6-2.2 8-6.2z"/>' +
      '<path fill="#C7A56A" d="M43 12h6v11h-6z"/>' +
      '<path fill="none" stroke="#C7A56A" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" d="M9 31.5 32 9l23 22.5"/>' +
      '<path fill="none" stroke="#C7A56A" stroke-width="2.6" stroke-linejoin="round" d="M16 30.2V55h32V30.2"/>' +
      '<circle cx="32" cy="24" r="3.1" fill="none" stroke="#C7A56A" stroke-width="1.8"/>' +
      '<rect x="22" y="36" width="8.5" height="19" rx="1" fill="#541C45"/>' +
      '<rect x="33.5" y="36" width="8.5" height="19" rx="1" fill="#7F9278"/>' +
      "</svg></span>" +
      '<span class="brand-text">' +
      '<span class="brand-name">Unique<br>Home Edit</span>' +
      '<span class="brand-tagline">Interiors, styling &amp; organising</span>' +
      "</span></a>" +
      '<button class="uhe-toggle" type="button" aria-expanded="false" aria-controls="site-menu">' +
      '<span class="uhe-toggle-label">Menu</span><span class="uhe-bars" aria-hidden="true"></span></button>' +
      '<nav id="site-menu" class="uhe-nav" aria-label="Primary">' +
      '<div class="uhe-nav-head"><span class="menu-label">Menu</span>' +
      '<button class="uhe-nav-close" type="button">Close</button></div>' +
      '<ul class="uhe-nav-list">' + markup + "</ul>" +
      "</nav></div></header>"
    );
  }

  /* ------------------------------------------------------------------ *
   * Footer
   * ------------------------------------------------------------------ */

  function footerColumn(column) {
    return (
      "<div>" +
      '<p class="footer-heading">' + esc(column.heading) + "</p>" +
      '<ul class="footer-links">' +
      column.links
        .map(function (link) {
          return '<li><a href="' + esc(link.href) + '">' + esc(link.label) + "</a></li>";
        })
        .join("") +
      "</ul></div>"
    );
  }

  function footer() {
    return (
      '<footer class="site-footer uhe-footer">' +
      /* Newsletter */
      '<div class="uhe-newsletter"><div class="wrap page-container uhe-newsletter-inner">' +
      "<div>" +
      '<p class="footer-heading">The Edit</p>' +
      '<h2 class="uhe-newsletter-title">A considered note on rooms, colour and styling.</h2>' +
      '<p class="uhe-newsletter-copy">Occasional ideas from the studio. No noise, and you can leave at any time.</p>' +
      "</div>" +
      '<form class="newsletter-form" id="newsletter-form" novalidate>' +
      '<label for="newsletter-email">Email address</label>' +
      '<div class="newsletter-row">' +
      '<input id="newsletter-email" name="email" type="email" autocomplete="email" ' +
      'placeholder="you@example.com" required aria-required="true" aria-describedby="newsletter-status">' +
      '<button class="btn btn-light" type="submit">Subscribe</button></div>' +
      '<p id="newsletter-status" class="newsletter-status" role="status" aria-live="polite"></p>' +
      "</form></div></div>" +
      /* Columns */
      '<div class="wrap page-container uhe-footer-grid">' +
      '<div class="footer-brand">' +
      '<p class="footer-name">Unique Home Edit</p>' +
      "<p>A Hyderabad interior design and home styling studio. We shape rooms around how you live, with quiet materials, honest planning and a finished eye.</p>" +
      '<p class="footer-about-link"><a href="about.html">About the studio</a></p>' +
      "</div>" +
      FOOTER_COLUMNS.map(footerColumn).join("") +
      "<div>" +
      '<p class="footer-heading">Contact</p>' +
      '<ul class="contact-placeholders">' +
      '<li class="contact-phone"><a href="' + CONTACT.tel + '">' + CONTACT.phone + "</a></li>" +
      '<li class="contact-email"><a href="mailto:' + CONTACT.email + '">' + CONTACT.email + "</a></li>" +
      '<li class="contact-place">' + CONTACT.place + "</li></ul>" +
      '<p class="footer-heading footer-social-heading">Follow</p>' +
      '<ul class="footer-social" aria-label="Social media, coming soon">' +
      SOCIALS.map(function (name) {
        return '<li><span class="social-chip" title="Coming soon">' + name + "</span></li>";
      }).join("") +
      "</ul></div></div>" +
      /* Base */
      '<div class="wrap page-container uhe-footer-base">' +
      "<p>© " + new Date().getFullYear() + " Unique Home Edit. All rights reserved.</p>" +
      '<ul class="footer-legal">' +
      '<li><a href="privacy.html">Privacy Policy</a></li>' +
      '<li><a href="terms.html">Terms &amp; Conditions</a></li></ul>' +
      "</div></footer>"
    );
  }

  /* ------------------------------------------------------------------ *
   * Behaviour
   * ------------------------------------------------------------------ */

  function bindHeader(root) {
    var toggle = root.querySelector(".uhe-toggle");
    var nav = root.querySelector(".uhe-nav");
    var closeButton = root.querySelector(".uhe-nav-close");
    var subs = Array.prototype.slice.call(root.querySelectorAll("[data-sub]"));
    var desktop = global.matchMedia("(min-width: 1100px)");
    var hoverTimer = null;

    function isOpen(sub) {
      return sub.classList.contains("is-open");
    }

    function setSub(sub, open) {
      sub.classList.toggle("is-open", open);
      sub.querySelector(".uhe-nav-trigger").setAttribute("aria-expanded", open ? "true" : "false");
    }

    function closeSubs(except) {
      subs.forEach(function (sub) {
        if (sub !== except) {
          setSub(sub, false);
        }
      });
    }

    function setMenu(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      doc.body.classList.toggle("menu-open", open);
      if (!open) {
        closeSubs();
      }
    }

    function menuIsOpen() {
      return nav.classList.contains("is-open");
    }

    toggle.addEventListener("click", function () {
      var willOpen = !menuIsOpen();
      setMenu(willOpen);
      if (willOpen) {
        closeButton.focus();
      }
    });

    closeButton.addEventListener("click", function () {
      setMenu(false);
      toggle.focus();
    });

    nav.addEventListener("click", function (event) {
      var link = event.target.closest && event.target.closest("a");
      if (link) {
        global.setTimeout(function () {
          setMenu(false);
        }, 0);
      }
    });

    subs.forEach(function (sub) {
      var trigger = sub.querySelector(".uhe-nav-trigger");
      var links = Array.prototype.slice.call(sub.querySelectorAll(".uhe-sub a"));

      trigger.addEventListener("click", function () {
        var willOpen = !isOpen(sub);
        if (desktop.matches) {
          closeSubs(sub);
        }
        setSub(sub, willOpen);
      });

      trigger.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          if (desktop.matches) {
            closeSubs(sub);
          }
          setSub(sub, true);
          links[0].focus();
        }
      });

      sub.querySelector(".uhe-sub").addEventListener("keydown", function (event) {
        var index = links.indexOf(doc.activeElement);
        if (event.key === "ArrowDown") {
          event.preventDefault();
          links[(index + 1) % links.length].focus();
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          links[(index - 1 + links.length) % links.length].focus();
        } else if (event.key === "Home") {
          event.preventDefault();
          links[0].focus();
        } else if (event.key === "End") {
          event.preventDefault();
          links[links.length - 1].focus();
        }
      });

      /* Hover opens dropdowns for mouse users on desktop only. */
      sub.addEventListener("pointerenter", function (event) {
        if (!desktop.matches || event.pointerType !== "mouse") {
          return;
        }
        global.clearTimeout(hoverTimer);
        closeSubs(sub);
        setSub(sub, true);
      });

      sub.addEventListener("pointerleave", function (event) {
        if (!desktop.matches || event.pointerType !== "mouse") {
          return;
        }
        hoverTimer = global.setTimeout(function () {
          setSub(sub, false);
        }, 160);
      });

      /* Keyboard focus leaving the dropdown closes it. */
      sub.addEventListener("focusout", function (event) {
        if (desktop.matches && !sub.contains(event.relatedTarget)) {
          setSub(sub, false);
        }
      });
    });

    doc.addEventListener("click", function (event) {
      if (desktop.matches && !root.contains(event.target)) {
        closeSubs();
      }
    });

    doc.addEventListener("keydown", function (event) {
      var open;
      var focusables;
      var first;
      var last;

      if (event.key === "Escape") {
        open = subs.filter(isOpen)[0];
        if (open && desktop.matches) {
          setSub(open, false);
          open.querySelector(".uhe-nav-trigger").focus();
        } else if (menuIsOpen()) {
          setMenu(false);
          toggle.focus();
        }
        return;
      }

      /* Keep keyboard focus inside the mobile drawer while it is open. */
      if (event.key === "Tab" && menuIsOpen() && !desktop.matches) {
        focusables = Array.prototype.slice
          .call(nav.querySelectorAll("a[href], button"))
          .filter(function (el) {
            return el.offsetParent !== null;
          });
        first = focusables[0];
        last = focusables[focusables.length - 1];
        if (event.shiftKey && doc.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && doc.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    function onBreakpoint() {
      setMenu(false);
      closeSubs();
    }
    if (desktop.addEventListener) {
      desktop.addEventListener("change", onBreakpoint);
    } else {
      desktop.addListener(onBreakpoint);
    }

    /* Subtle elevation once the page has scrolled. */
    var ticking = false;
    function onScroll() {
      if (ticking) {
        return;
      }
      ticking = true;
      global.requestAnimationFrame(function () {
        root.classList.toggle("is-scrolled", global.scrollY > 8);
        ticking = false;
      });
    }
    global.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function bindNewsletter(root) {
    var form = root.querySelector("#newsletter-form");
    if (!form) {
      return;
    }
    var input = form.querySelector("input");
    var submit = form.querySelector("button");
    var status = form.querySelector(".newsletter-status");

    function setStatus(type, message) {
      status.textContent = message;
      status.className = "newsletter-status is-visible newsletter-status--" + type;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = input.value.trim();
      var problem = "";

      if (!value) {
        problem = "Please enter your email address.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        problem = "Please enter a valid email address.";
      }

      input.setAttribute("aria-invalid", problem ? "true" : "false");
      if (problem) {
        setStatus("error", problem);
        input.focus();
        return;
      }

      var service = U.SubmissionService;
      if (!service || typeof service.subscribe !== "function") {
        setStatus("error", "Subscriptions are unavailable right now. Please write to " + CONTACT.email + ".");
        return;
      }

      submit.disabled = true;
      service.subscribe(value).then(function (result) {
        submit.disabled = false;
        if (result.ok) {
          setStatus("success", result.message);
          form.reset();
        } else if (result.reason === "unavailable") {
          setStatus("info", result.message);
        } else {
          setStatus("error", result.message);
        }
      });
    });

    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") {
        input.setAttribute("aria-invalid", "false");
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * Mounting
   * ------------------------------------------------------------------ */

  function toElement(html) {
    var template = doc.createElement("template");
    template.innerHTML = html.trim();
    return template.content.firstElementChild;
  }

  /** Replace the page's mount points with the shared header and footer. */
  function mount() {
    var headerSlot = doc.querySelector("[data-site-header]");
    var footerSlot = doc.querySelector("[data-site-footer]");
    var headerEl;
    var footerEl;
    var heroWrap;
    var trail;

    if (headerSlot) {
      headerEl = toElement(header());
      headerSlot.replaceWith(headerEl);
      bindHeader(headerEl);
    }
    if (footerSlot) {
      footerEl = toElement(footer());
      footerSlot.replaceWith(footerEl);
      bindNewsletter(footerEl);
    }

    /* Existing static pages get breadcrumbs without editing their markup. */
    heroWrap = doc.querySelector(".page-hero > .wrap");
    if (heroWrap && !heroWrap.querySelector(".breadcrumbs")) {
      trail = trailForCurrentPage();
      if (trail) {
        heroWrap.insertAdjacentHTML("afterbegin", breadcrumbs(trail));
      }
    }
  }

  /** Fill <main> with a list of component strings. */
  function render(main, parts) {
    main.innerHTML = parts.join("");
  }

  U.layout = {
    ownsMenu: true,
    nav: NAV,
    contact: CONTACT,
    mount: mount,
    render: render,
    header: header,
    footer: footer,
    container: container,
    section: section,
    pageTitle: pageTitle,
    breadcrumbs: breadcrumbs,
    cta: cta,
    button: button,
    featureSection: featureSection
  };

  mount();
})(window);
