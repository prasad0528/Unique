/*
  Unique Home Edit
  - Mobile menu open / close
  - Contact form preview validation
  - Consultation form validation + SubmissionService handoff

  Forms never pretend a message was delivered.
  Submission is delegated to UHE.SubmissionService when present.
*/

(function () {
  "use strict";

  var button = document.querySelector(".menu-toggle");
  var menu = document.querySelector("#site-menu");
  var closeButton = document.querySelector(".menu-close");
  var menuLabel = button ? button.querySelector(".sr-only") : null;

  function setMenu(open) {
    if (!button || !menu) {
      return;
    }

    menu.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("menu-open", open);

    if (menuLabel) {
      menuLabel.textContent = open ? "Close menu" : "Open menu";
    }
  }

  if (button && menu) {
    button.addEventListener("click", function () {
      var isOpen = button.getAttribute("aria-expanded") === "true";
      setMenu(!isOpen);

      if (!isOpen && closeButton) {
        closeButton.focus();
      }
    });

    if (closeButton) {
      closeButton.addEventListener("click", function () {
        setMenu(false);
        button.focus();
      });
    }

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        window.setTimeout(function () {
          setMenu(false);
        }, 0);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenu(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 768px)").matches) {
        setMenu(false);
      }
    });
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidPhone(value) {
    var digits = value.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15;
  }

  function setFieldState(input, errorEl, problem, message) {
    if (!input) {
      return;
    }
    input.setAttribute("aria-invalid", problem ? "true" : "false");
    if (errorEl) {
      errorEl.textContent = problem ? message : "";
    }
  }

  function validateFields(fields) {
    var firstInvalid = null;
    var valid = true;

    fields.forEach(function (field) {
      var input = document.getElementById(field.id);
      var error = document.getElementById(field.id + "-error");
      if (!input) {
        return;
      }

      var value = input.value.trim();
      var message = field.message;
      var problem = value.length === 0;

      if (!problem && field.email && !isValidEmail(value)) {
        problem = true;
        message = "Please enter a valid email address.";
      }

      if (!problem && field.phone && !isValidPhone(value)) {
        problem = true;
        message = "Please enter a valid phone number with at least 10 digits.";
      }

      if (!problem && field.minLength && value.length < field.minLength) {
        problem = true;
        message = field.minMessage || message;
      }

      setFieldState(input, error, problem, message);

      if (problem) {
        valid = false;
        if (!firstInvalid) {
          firstInvalid = input;
        }
      }
    });

    return { valid: valid, firstInvalid: firstInvalid };
  }

  /* Legacy contact enquiry form (preview only) */
  var enquiryForm = document.querySelector("#enquiry-form");
  if (enquiryForm) {
    var note = document.querySelector("#form-note");

    enquiryForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var result = validateFields([
        { id: "name", message: "Please enter your name." },
        { id: "phone", message: "Please enter a phone number.", phone: true },
        { id: "email", message: "Please enter an email address.", email: true },
        { id: "style-space", message: "Please choose a space to style." },
        { id: "occasion", message: "Please choose a season or celebration." }
      ]);

      if (!result.valid) {
        if (note) {
          note.classList.remove("is-visible");
          note.textContent = "";
        }
        if (result.firstInvalid) {
          result.firstInvalid.focus();
        }
        return;
      }

      if (note) {
        note.textContent =
          "This is a preview only. The form is not connected yet, so nothing was sent. When you add your own email address, enquiries can go there.";
        note.classList.add("is-visible");
      }
    });
  }

  /* Consultation form — UI validation + SubmissionService */
  var consultationForm = document.querySelector("#consultation-form");
  if (consultationForm) {
    var statusEl = document.querySelector("#form-status");
    var submitButton = consultationForm.querySelector('[type="submit"]');
    var defaultLabel = submitButton ? submitButton.textContent : "Send consultation enquiry";

    var params = new URLSearchParams(window.location.search);
    var preselected = params.get("service");
    var serviceSelect = document.getElementById("service-interest");
    if (preselected && serviceSelect) {
      serviceSelect.value = preselected;
    }

    function setStatus(type, message) {
      if (!statusEl) {
        return;
      }
      statusEl.textContent = message;
      statusEl.className = "form-status is-visible form-status--" + type;
    }

    function clearStatus() {
      if (!statusEl) {
        return;
      }
      statusEl.textContent = "";
      statusEl.className = "form-status";
    }

    function collectPayload() {
      var data = {};
      var elements = consultationForm.elements;
      for (var i = 0; i < elements.length; i += 1) {
        var el = elements[i];
        if (!el.name || el.type === "submit") {
          continue;
        }
        data[el.name] = el.value.trim();
      }
      return data;
    }

    consultationForm.addEventListener("input", function (event) {
      var target = event.target;
      if (!target || !target.id) {
        return;
      }
      var error = document.getElementById(target.id + "-error");
      if (target.getAttribute("aria-invalid") === "true") {
        var value = target.value.trim();
        var problem = value.length === 0;
        if (!problem && target.type === "email" && !isValidEmail(value)) {
          problem = true;
        }
        if (!problem && target.type === "tel" && !isValidPhone(value)) {
          problem = true;
        }
        if (!problem) {
          setFieldState(target, error, false, "");
        }
      }
    });

    consultationForm.addEventListener("submit", function (event) {
      event.preventDefault();
      clearStatus();

      var result = validateFields([
        { id: "name", message: "Please enter your name." },
        { id: "email", message: "Please enter an email address.", email: true },
        { id: "phone", message: "Please enter a phone number.", phone: true },
        { id: "property-type", message: "Please select a property type." },
        { id: "room-type", message: "Please select a room type." },
        { id: "project-location", message: "Please enter the project location." },
        { id: "budget-range", message: "Please select a budget range." },
        { id: "preferred-style", message: "Please select a preferred style." },
        { id: "consultation-type", message: "Please select a consultation type." },
        {
          id: "project-description",
          message: "Please describe your project.",
          minLength: 20,
          minMessage: "Please add a little more detail (at least 20 characters)."
        }
      ]);

      if (!result.valid) {
        setStatus("error", "Please correct the highlighted fields and try again.");
        if (result.firstInvalid) {
          result.firstInvalid.focus();
        }
        return;
      }

      var service = window.UHE && window.UHE.SubmissionService;
      if (!service) {
        setStatus(
          "error",
          "The submission service is missing. Please email uniquehomeedit@gmail.com or call +91 96765 72260."
        );
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Checking enquiry…";
      }

      service.submit(collectPayload()).then(function (response) {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = defaultLabel;
        }

        if (response.ok) {
          setStatus("success", response.message);
          consultationForm.reset();
          if (preselected && serviceSelect) {
            serviceSelect.value = preselected;
          }
          return;
        }

        /* Unavailable backend is an honest informational state, not a fake success */
        if (response.reason === "unavailable") {
          setStatus("info", response.message);
          return;
        }

        setStatus("error", response.message);
      });
    });
  }
})();
