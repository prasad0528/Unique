/**
 * Reusable UI builders for Unique Home Edit services pages.
 */
(function (global) {
  "use strict";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function serviceCard(service) {
    return (
      '<a class="service-card" href="service.html?id=' +
      encodeURIComponent(service.id) +
      '">' +
      '<div class="service-card-media">' +
      '<img src="' +
      escapeHtml(service.image) +
      '" width="1200" height="900" alt="' +
      escapeHtml(service.imageAlt) +
      '" loading="lazy">' +
      "</div>" +
      '<div class="service-card-body">' +
      "<h3>" +
      escapeHtml(service.title) +
      "</h3>" +
      "<p>" +
      escapeHtml(service.summary) +
      "</p>" +
      '<span class="service-card-link">View service</span>' +
      "</div>" +
      "</a>"
    );
  }

  function renderServicesGrid(container) {
    if (!container || !global.UHE || !global.UHE.services) {
      return;
    }
    container.innerHTML = global.UHE.services.map(serviceCard).join("");
  }

  function listItems(items) {
    return items
      .map(function (item) {
        return "<li>" + escapeHtml(item) + "</li>";
      })
      .join("");
  }

  function processSteps(steps) {
    return (
      '<ol class="service-process">' +
      steps
        .map(function (step, index) {
          var num = String(index + 1).padStart(2, "0");
          return (
            "<li>" +
            '<span class="step-num">' +
            num +
            "</span>" +
            "<h3>" +
            escapeHtml(step.title) +
            "</h3>" +
            "<p>" +
            escapeHtml(step.detail) +
            "</p>" +
            "</li>"
          );
        })
        .join("") +
      "</ol>"
    );
  }

  function faqList(faq) {
    return (
      '<div class="faq-list">' +
      faq
        .map(function (item, index) {
          var panelId = "faq-panel-" + index;
          var buttonId = "faq-button-" + index;
          return (
            '<div class="faq-item">' +
            '<h3 class="faq-question">' +
            '<button type="button" id="' +
            buttonId +
            '" class="faq-toggle" aria-expanded="false" aria-controls="' +
            panelId +
            '">' +
            '<span>' +
            escapeHtml(item.q) +
            "</span>" +
            '<span class="faq-icon" aria-hidden="true"></span>' +
            "</button>" +
            "</h3>" +
            '<div id="' +
            panelId +
            '" class="faq-panel" role="region" aria-labelledby="' +
            buttonId +
            '" hidden>' +
            "<p>" +
            escapeHtml(item.a) +
            "</p>" +
            "</div>" +
            "</div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function relatedProjects(related) {
    if (!related.length) {
      return (
        '<p class="related-empty">Explore more of our approach in the <a href="work.html">work gallery</a>.</p>'
      );
    }

    return (
      '<div class="related-grid">' +
      related
        .map(function (service) {
          return (
            '<a class="related-card" href="service.html?id=' +
            encodeURIComponent(service.id) +
            '">' +
            '<img src="' +
            escapeHtml(service.image) +
            '" width="800" height="600" alt="' +
            escapeHtml(service.imageAlt) +
            '" loading="lazy">' +
            "<h3>" +
            escapeHtml(service.title) +
            "</h3>" +
            "<p>" +
            escapeHtml(service.summary) +
            "</p>" +
            "</a>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function bindFaq(root) {
    if (!root) {
      return;
    }
    root.querySelectorAll(".faq-toggle").forEach(function (button) {
      button.addEventListener("click", function () {
        var expanded = button.getAttribute("aria-expanded") === "true";
        var panel = document.getElementById(button.getAttribute("aria-controls"));
        button.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (panel) {
          if (expanded) {
            panel.setAttribute("hidden", "");
          } else {
            panel.removeAttribute("hidden");
          }
        }
      });
    });
  }

  function getQueryId() {
    var params = new URLSearchParams(window.location.search);
    return params.get("id");
  }

  function renderServiceDetail(root) {
    if (!root || !global.UHE) {
      return;
    }

    var id = getQueryId();
    var service = global.UHE.getServiceById(id);

    if (!service) {
      root.innerHTML =
        '<section class="page-hero"><div class="wrap">' +
        '<p class="eyebrow">Services</p>' +
        "<h1>Service not found</h1>" +
        '<p class="lede">That service page is unavailable. Please choose from our current offerings.</p>' +
        '<p class="hero-actions"><a class="btn btn-light" href="services.html">Browse services</a></p>' +
        "</div></section>";
      document.title = "Service not found — Unique Home Edit";
      return;
    }

    document.title = service.title + " — Unique Home Edit";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", service.summary);
    }

    var related = global.UHE.getRelatedServices(service);
    var crumbs = global.UHE.layout
      ? global.UHE.layout.breadcrumbs([
          { label: "Home", href: "index.html" },
          { label: "Our Services", href: "services.html" },
          { label: service.title }
        ])
      : "";

    root.innerHTML =
      '<section class="service-hero">' +
      '<div class="wrap service-hero-grid">' +
      '<div class="service-hero-copy">' +
      crumbs +
      '<p class="eyebrow">Service</p>' +
      "<h1>" +
      escapeHtml(service.title) +
      "</h1>" +
      '<p class="lede">' +
      escapeHtml(service.description) +
      "</p>" +
      '<div class="hero-actions">' +
      '<a class="btn btn-light" href="consultation.html?service=' +
      encodeURIComponent(service.id) +
      '">Book a consultation</a>' +
      '<a class="btn btn-ghost-on-dark" href="services.html">All services</a>' +
      "</div>" +
      "</div>" +
      '<figure class="service-hero-media">' +
      '<div class="hero-frame">' +
      '<img src="' +
      escapeHtml(service.image) +
      '" width="1200" height="900" alt="' +
      escapeHtml(service.imageAlt) +
      '">' +
      "</div>" +
      "</figure>" +
      "</div>" +
      "</section>" +
      '<section class="section section-white" aria-labelledby="benefits-heading">' +
      '<div class="wrap split">' +
      "<div>" +
      '<p class="eyebrow">Benefits</p>' +
      '<h2 id="benefits-heading">Why clients choose this service.</h2>' +
      "</div>" +
      '<ul class="benefit-list">' +
      listItems(service.benefits) +
      "</ul>" +
      "</div>" +
      "</section>" +
      '<section class="section section-light" aria-labelledby="included-heading">' +
      '<div class="wrap split">' +
      "<div>" +
      '<p class="eyebrow">Scope</p>' +
      '<h2 id="included-heading">What is included.</h2>' +
      "</div>" +
      '<ul class="include-list">' +
      listItems(service.included) +
      "</ul>" +
      "</div>" +
      "</section>" +
      '<section class="section section-navy" aria-labelledby="process-heading">' +
      '<div class="wrap">' +
      '<p class="eyebrow">Design process</p>' +
      '<h2 id="process-heading">How we work together.</h2>' +
      processSteps(service.process) +
      "</div>" +
      "</section>" +
      '<section class="section section-ice" aria-labelledby="faq-heading">' +
      '<div class="wrap faq-layout">' +
      "<div>" +
      '<p class="eyebrow">FAQ</p>' +
      '<h2 id="faq-heading">Questions we often hear.</h2>' +
      "</div>" +
      faqList(service.faq) +
      "</div>" +
      "</section>" +
      '<section class="section section-warm" aria-labelledby="related-heading">' +
      '<div class="wrap">' +
      '<p class="eyebrow">Related</p>' +
      '<h2 id="related-heading">Related projects &amp; services.</h2>' +
      '<p class="section-intro">Placeholder imagery shows related directions. Photographs of completed Unique Home Edit projects will replace these frames.</p>' +
      relatedProjects(related) +
      '<p class="section-link"><a href="work.html">View the work gallery</a></p>' +
      "</div>" +
      "</section>" +
      '<section class="cta" aria-labelledby="service-cta-heading">' +
      '<div class="wrap">' +
      '<h2 id="service-cta-heading">Ready to shape this space?</h2>' +
      "<p>Tell us about your home, timeline, and the feeling you want to create. We will guide the next step.</p>" +
      '<a class="btn btn-light" href="consultation.html?service=' +
      encodeURIComponent(service.id) +
      '">Start a consultation</a>' +
      "</div>" +
      "</section>";

    bindFaq(root);
  }

  global.UHE = global.UHE || {};
  global.UHE.ui = {
    renderServicesGrid: renderServicesGrid,
    renderServiceDetail: renderServiceDetail,
    bindFaq: bindFaq
  };
})(window);
