/**
 * Submission service for Unique Home Edit enquiry forms.
 *
 * UI components call this module instead of posting directly.
 * When a backend endpoint is available, set `endpoint` and flip
 * `available` to true. Until then, submit() returns an explicit
 * unavailable result — no fake success and no silent network call.
 */
(function (global) {
  "use strict";

  var SubmissionService = {
    /** Flip to true and set endpoint when a real API is ready. */
    available: false,
    endpoint: "",

    /**
     * @param {object} payload Validated form values
     * @returns {Promise<{ok: boolean, reason?: string, message: string}>}
     */
    submit: function (payload) {
      if (!this.available || !this.endpoint) {
        return Promise.resolve({
          ok: false,
          reason: "unavailable",
          message:
            "Your details were validated, but this site is not connected to a submission service yet. Please email uniquehomeedit@gmail.com or call +91 96765 72260."
        });
      }

      return fetch(this.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      }).then(function (response) {
        if (!response.ok) {
          return {
            ok: false,
            reason: "server",
            message: "We could not send your enquiry just now. Please try again or contact us directly."
          };
        }
        return {
          ok: true,
          message: "Thank you. Your consultation enquiry has been received. We will be in touch shortly."
        };
      }).catch(function () {
        return {
          ok: false,
          reason: "network",
          message: "A network error stopped the enquiry from sending. Please try again or reach us by phone or email."
        };
      });
    }
  };

  global.UHE = global.UHE || {};
  global.UHE.SubmissionService = SubmissionService;
})(window);
