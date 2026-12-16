(function () {
    const storageKey = "hustava-clarity-consent";
    const clarityProjectId = "zqemrp6jy2";
    const consentLifetime = 180 * 24 * 60 * 60 * 1000;
    let consent = null;

    try {
        const storedConsent = window.localStorage.getItem(storageKey);
        if (storedConsent) {
            const parsedConsent = JSON.parse(storedConsent);
            if (
                parsedConsent &&
                (parsedConsent.value === "granted" || parsedConsent.value === "denied") &&
                Number.isFinite(parsedConsent.expiresAt) &&
                parsedConsent.expiresAt > Date.now()
            ) {
                consent = parsedConsent.value;
            }
        }
    } catch (error) {
        console.warn("Cookie preferences could not be read from local storage.", error);
    }

    function setClarityConsent(analyticsGranted) {
        if (typeof window.clarity === "function") {
            window.clarity("consentv2", {
                ad_Storage: "denied",
                analytics_Storage: analyticsGranted ? "granted" : "denied"
            });
        }
    }

    function loadClarity() {
        if (document.querySelector('script[data-clarity-project="' + clarityProjectId + '"]')) {
            setClarityConsent(true);
            return;
        }

        window.clarity = window.clarity || function () {
            (window.clarity.q = window.clarity.q || []).push(arguments);
        };
        setClarityConsent(true);

        const script = document.createElement("script");
        script.async = true;
        script.src = "https://www.clarity.ms/tag/" + clarityProjectId;
        script.dataset.clarityProject = clarityProjectId;
        script.onerror = function () {
            console.error("Microsoft Clarity could not be loaded.");
        };
        document.head.appendChild(script);
    }

    function saveConsent(analyticsGranted) {
        consent = analyticsGranted ? "granted" : "denied";

        try {
            window.localStorage.setItem(storageKey, JSON.stringify({
                value: consent,
                expiresAt: Date.now() + consentLifetime
            }));
        } catch (error) {
            console.warn("Cookie preferences could not be saved to local storage.", error);
        }

        if (analyticsGranted) {
            loadClarity();
        } else {
            setClarityConsent(false);
        }

        banner.hidden = true;
    }

    const banner = document.createElement("section");
    banner.className = "cookie-consent-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-labelledby", "cookie-consent-title");
    banner.hidden = true;
    banner.innerHTML = `
        <div class="cookie-consent-content">
            <h2 id="cookie-consent-title" tabindex="-1">Your privacy choices</h2>
            <p>
                We use Microsoft Clarity to understand how visitors use this site. If you agree, it
                may collect pages viewed, clicks and scrolling. It is optional; rejecting it won't
                affect the site. Your choice is saved in this browser for up to six months and can
                be changed later using Cookie settings.
            </p>
            <p class="cookie-consent-links">
                <a href="https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-cookies" target="_blank" rel="noopener noreferrer">Clarity cookie details</a>
                <span aria-hidden="true">·</span>
                <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer">Microsoft Privacy Statement</a>
                <span class="cookie-consent-contact">Questions? <a href="mailto:marta@hustava.com">Contact Hustava Research</a>.</span>
            </p>
            <div class="cookie-consent-actions">
                <button type="button" class="cookie-consent-choice" data-consent="granted">Accept analytics</button>
                <button type="button" class="cookie-consent-choice" data-consent="denied">Reject analytics</button>
                <button type="button" class="cookie-consent-dismiss" data-dismiss>Not now</button>
            </div>
        </div>
    `;
    document.body.appendChild(banner);

    banner.querySelectorAll("[data-consent]").forEach(function (button) {
        button.addEventListener("click", function () {
            saveConsent(button.dataset.consent === "granted");
        });
    });

    banner.querySelector("[data-dismiss]").addEventListener("click", function () {
        banner.hidden = true;
    });

    document.querySelectorAll("[data-cookie-settings]").forEach(function (button) {
        button.addEventListener("click", function () {
            banner.hidden = false;
            banner.querySelector("h2").focus();
        });
    });

    if (consent === "granted") {
        loadClarity();
    } else if (consent !== "denied") {
        banner.hidden = false;
    }
})();
