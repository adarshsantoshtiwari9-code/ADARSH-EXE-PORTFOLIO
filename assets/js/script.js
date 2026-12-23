/* =====================================================
   ADARSH.EXE — MAIN JAVASCRIPT
   Features:
   1. Centralized Contact Configuration (privacy-safe)
   2. Mobile Navigation & Active Section Tracking
   3. Scroll Reveal Animations (reduced-motion safe)
   4. Reusable Project & Skill Detail Modal
   5. Service "Request a Quote" Category Pre-selection
   6. Zero-Backend Project Enquiry Form (Email / Copy / Optional Business WhatsApp)
   7. Automatic Copyright Year
   ===================================================== */

(() => {
    "use strict";

    /* =====================================================
       1. CONTACT CONFIGURATION
       Keep personal phone numbers out of this public file.
       Add a dedicated business WhatsApp number (country code + digits,
       no '+' or spaces) or verified LinkedIn URL only when approved.
       ===================================================== */
    const CONTACT_CONFIG = {
        email: "adarshsantoshtiwari9@gmail.com",
        businessWhatsAppNumber: "", // Intentionally blank until a dedicated business number is configured
        linkedinUrl: "",            // Intentionally blank until verified LinkedIn URL is provided
        githubUrl: "https://github.com/adarshsantoshtiwari9-code",
        instagramUrl: "https://www.instagram.com/just_adarsh.exe/"
    };

    const hasBusinessWhatsApp = () =>
        /^\d{10,15}$/.test(CONTACT_CONFIG.businessWhatsAppNumber.trim());

    const hasLinkedin = () =>
        /^https:\/\/(www\.)?linkedin\.com\/.+/.test(CONTACT_CONFIG.linkedinUrl.trim());

    /* =====================================================
       2. PROJECT & SKILL DETAILS DATA
       ===================================================== */
    const PROJECT_DETAILS = {
        "smartconnect-qr": {
            eyebrow: "LIVE PRODUCT · DIGITAL IDENTITY PLATFORM",
            title: "ADARSH.EXE — SmartConnect QR",
            images: [
                {
                    src: "assets/images/projects/smartconnect-qr/cover.svg",
                    alt: "Stylized product overview illustration for SmartConnect QR",
                    caption: "Stylized concept visual representing SmartConnect QR (One Scan. Multiple Connections.)"
                }
            ],
            summary:
                "One Scan. Multiple Connections. A digital identity platform that brings professional links together through one scannable QR code.",
            description:
                "SmartConnect QR is a live ADARSH.EXE product designed to simplify sharing professional profiles, social links, and contact destinations via a single scannable QR code. Visitors scan once and reach a clean, mobile-friendly hub instead of searching across separate platforms. Source code is maintained in a private repository and is not publicly accessible.",
            meta: [
                ["Status", "Live Product"],
                ["Live URL", "smartconnect-qr.onrender.com"],
                ["Brand / Builder", "ADARSH.EXE · Adarsh Tiwari"],
                ["Source Code", "Private repository (not public)"],
                ["Primary Purpose", "Unified digital identity via QR code"],
                ["Platform", "Web application hosted on Render"]
            ],
            tags: ["Live Product", "QR Identity", "Web Platform", "Mobile-Ready", "Render"],
            liveUrl: "https://smartconnect-qr.onrender.com",
            liveLabel: "Open Live Demo"
        },

        "skillproof": {
            eyebrow: "IN PROGRESS · EDTECH PROTOTYPE",
            title: "SkillProof",
            images: [
                {
                    src: "assets/images/projects/skillproof/cover.svg",
                    alt: "SkillProof student overview reconstructed UI preview",
                    caption: "Student Overview — reconstructed UI preview from implemented screens"
                },
                {
                    src: "assets/images/projects/skillproof/skill-passport.svg",
                    alt: "SkillProof Skill Passport reconstructed UI preview",
                    caption: "Skill Passport — reconstructed preview based on saved test structure"
                }
            ],
            summary:
                "An independent web application for recording student competencies, submitting project evidence, and receiving structured teacher evaluations.",
            description:
                "SkillProof connects teacher-created challenges with student evidence submissions and rubric-based evaluation. Students submit a repository URL, optional demo link, project explanation, and reflection. Teachers and administrators review submissions, score rubric criteria, and leave written feedback to update each student's Skill Passport. The gallery visuals are reconstructed UI previews, not raw browser screenshots. Development and final testing are still in progress, and no public live demo is claimed here.",
            meta: [
                ["Project Type", "Independent web application"],
                ["Role", "Individual project development"],
                ["Core Workflow", "Challenges → Evidence → Evaluation → Skill Passport"],
                ["Technologies", "Python 3.14, MySQL, HTML5, CSS3, JavaScript"],
                ["Security Notes", "PBKDF2-HMAC-SHA256 hashing, CSRF protection & headers"],
                ["Status", "In Progress (final testing ongoing)"]
            ],
            tags: ["Python", "MySQL", "HTML5", "CSS3", "JavaScript", "EdTech", "Prototype"]
        },

        "arywarth-food": {
            eyebrow: "COMPLETED CONCEPT · PACKAGING DESIGN",
            title: "Arywarth Food — Makhana Packaging",
            images: [
                {
                    src: "assets/images/projects/arywarth-food/cover.jpg",
                    alt: "Arywarth Makhana packaging design concept showing plain and roasted variants",
                    caption: "Arywarth — Plain and Roasted Makhana packaging concept"
                }
            ],
            summary:
                "Makhana packaging design concept focused on clean product presentation and visual identity.",
            description:
                "A packaging design concept for plain (raw) and roasted Makhana in 100 g and 250 g variants. The visual explores a green, cream, and gold identity with clear product-focused hierarchy. Presented as a design concept board rather than a claim of mass production.",
            meta: [
                ["Client / Brand", "Arywarth Food Private Limited"],
                ["Project Type", "Packaging / Graphic Design"],
                ["Product", "Plain and Roasted Makhana"],
                ["Variants", "100 g and 250 g"],
                ["Status", "Completed Concept"]
            ],
            tags: ["Packaging", "Visual Identity", "Graphic Design", "Brand Presentation"]
        },

        "lazzle": {
            eyebrow: "COMPLETED · PROMOTIONAL DESIGN",
            title: "LAZZLE — Kitchen Sink Banner",
            images: [
                {
                    src: "assets/images/projects/lazzle/cover.jpg",
                    alt: "LAZZLE kitchen sink promotional banner",
                    caption: "LAZZLE — Kitchen Sink Promotional Banner"
                }
            ],
            summary:
                "A promotional banner designed in Canva to present the LAZZLE kitchen sink range for digital communication.",
            description:
                "Created for UrbanEdge Sinks LLP, this promotional banner highlights the LAZZLE kitchen sink lineup in a clean, product-forward layout tailored for digital sharing and brand communication.",
            meta: [
                ["Brand", "LAZZLE"],
                ["Client", "UrbanEdge Sinks LLP"],
                ["Tool Used", "Canva"],
                ["Project Type", "Promotional Banner / Graphic Design"],
                ["Status", "Completed"]
            ],
            tags: ["Kitchen Sinks", "Banner Design", "Canva", "Digital Media"]
        }
    };

    const CAPABILITY_DETAILS = {
        "web-development": {
            eyebrow: "SKILL · WORKING KNOWLEDGE",
            title: "HTML5 & CSS3",
            summary: "Structuring accessible, responsive, and modern website layouts.",
            description:
                "Used directly to build ADARSH.EXE and other static web layouts with semantic HTML5, CSS Grid and Flexbox, custom properties, clean spacing, mobile responsiveness, and reduced-motion support.",
            meta: [
                ["Level", "Working Knowledge"],
                ["Applied In", "ADARSH.EXE Portfolio, SkillProof UI"]
            ],
            tags: ["HTML5", "CSS3", "Responsive Design", "Grid & Flexbox", "Accessibility"]
        },
        "javascript-interactivity": {
            eyebrow: "SKILL · DEVELOPING",
            title: "JavaScript (Vanilla)",
            summary: "Adding clean client-side interactions without unnecessary framework overhead.",
            description:
                "Focused on readable, practical Vanilla JavaScript for responsive navigation, accessible modal dialogs, scroll reveal observers, dynamic configuration, and client-side form validation.",
            meta: [
                ["Level", "Developing"],
                ["Applied In", "ADARSH.EXE Portfolio, SkillProof UI"]
            ],
            tags: ["JavaScript", "DOM API", "Form Validation", "UI Interactions"]
        },
        "creative-design": {
            eyebrow: "SKILL · WORKING KNOWLEDGE",
            title: "Visual & Promotional Design",
            summary: "Creating clear visual communication for products and digital brands.",
            description:
                "Experience designing promotional banners in Canva and creating packaging design concepts focused on hierarchy, readability, and product presentation.",
            meta: [
                ["Level", "Working Knowledge"],
                ["Applied In", "LAZZLE Banner, Arywarth Food Concept"]
            ],
            tags: ["Canva", "Banner Design", "Packaging Concept", "Visual Hierarchy"]
        },
        "git-workflow": {
            eyebrow: "SKILL · PRACTICAL USE",
            title: "Git & GitHub",
            summary: "Version control and clean static site publishing workflows.",
            description:
                "Used to track portfolio revisions, keep project assets organized, and prepare static web builds for hosting platforms such as Render.",
            meta: [
                ["Level", "Practical Use"],
                ["Applied In", "ADARSH.EXE Repository, Render Hosting"]
            ],
            tags: ["Git", "GitHub", "Version Control", "Static Deployment"]
        },
        "python-basics": {
            eyebrow: "SKILL · FOUNDATIONAL",
            title: "Python & MySQL Basics",
            summary: "Core programming logic and relational data fundamentals.",
            description:
                "Applied inside the SkillProof prototype for structured workflows and database modeling. Deeper Python, Data Science, AI, and ML topics remain part of my active learning roadmap rather than claimed professional expertise.",
            meta: [
                ["Level", "Foundational"],
                ["Applied In", "SkillProof Prototype"]
            ],
            tags: ["Python Basics", "MySQL Basics", "Structured Logic"]
        },
        "problem-solving": {
            eyebrow: "APPROACH · CORE HABIT",
            title: "Structured Problem Solving",
            summary: "Breaking down requirements into clear, manageable steps.",
            description:
                "Working method: understand the real requirement first, map inputs and outputs, plan the layout or flow, build cleanly, and test across devices before handoff.",
            meta: [
                ["Approach", "Analyze → Plan → Build → Test"],
                ["Focus", "Practical, maintainable solutions"]
            ],
            tags: ["Logical Thinking", "Planning", "Testing", "Continuous Learning"]
        }
    };

    document.addEventListener("DOMContentLoaded", () => {
        /* -------------------------------------------------
           1. Apply Privacy-Safe Contact Configuration
           ------------------------------------------------- */
        const directEmailLink = document.getElementById("direct-email-link");
        const directEmailValue = document.getElementById("direct-email-value");
        if (directEmailLink && CONTACT_CONFIG.email) {
            directEmailLink.href =
                `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent("ADARSH.EXE Project Enquiry")}`;
            if (directEmailValue) directEmailValue.textContent = CONTACT_CONFIG.email;
        }

        const directWhatsappLink = document.getElementById("direct-whatsapp-link");
        const preferredContactSelect = document.getElementById("preferred-contact");
        if (hasBusinessWhatsApp()) {
            if (directWhatsappLink) {
                directWhatsappLink.href =
                    `https://wa.me/${CONTACT_CONFIG.businessWhatsAppNumber}?text=${encodeURIComponent("Hello ADARSH.EXE, I would like to discuss a project.")}`;
                directWhatsappLink.hidden = false;
            }
            if (preferredContactSelect) {
                const waOption = document.createElement("option");
                waOption.value = "Business WhatsApp";
                waOption.textContent = "Business WhatsApp";
                preferredContactSelect.appendChild(waOption);
            }
        }

        if (hasLinkedin()) {
            const directLinkedin = document.getElementById("direct-linkedin-link");
            const footerLinkedinItem = document.getElementById("footer-linkedin-item");
            const footerLinkedinLink = document.getElementById("footer-linkedin-link");
            if (directLinkedin) {
                directLinkedin.href = CONTACT_CONFIG.linkedinUrl;
                directLinkedin.hidden = false;
            }
            if (footerLinkedinItem && footerLinkedinLink) {
                footerLinkedinLink.href = CONTACT_CONFIG.linkedinUrl;
                footerLinkedinItem.hidden = false;
            }
        }

        /* -------------------------------------------------
           2. Mobile Navigation
           ------------------------------------------------- */
        const menuToggle = document.querySelector(".menu-toggle");
        const navLinks = document.querySelector(".navigation-links");

        function closeMenu() {
            if (!menuToggle || !navLinks) return;
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }

        if (menuToggle && navLinks) {
            menuToggle.addEventListener("click", () => {
                const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
                navLinks.classList.toggle("active", !isOpen);
                menuToggle.setAttribute("aria-expanded", String(!isOpen));
            });

            navLinks.querySelectorAll("a").forEach((link) => {
                link.addEventListener("click", closeMenu);
            });

            document.addEventListener("click", (event) => {
                if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
                    closeMenu();
                }
            });

            document.addEventListener("keydown", (event) => {
                if (event.key === "Escape") closeMenu();
            });
        }

        /* -------------------------------------------------
           3. Active Navigation Highlight & Scroll Reveal
           ------------------------------------------------- */
        const sections = document.querySelectorAll("main section[id]");
        const navItems = document.querySelectorAll(".navigation-links a[href^='#']");

        if ("IntersectionObserver" in window) {
            const navObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const id = entry.target.id;
                        navItems.forEach((link) => {
                            const match = link.getAttribute("href") === `#${id}`;
                            link.classList.toggle("active", match);
                        });
                    });
                },
                { rootMargin: "-25% 0px -65% 0px" }
            );
            sections.forEach((section) => navObserver.observe(section));

            const revealEls = document.querySelectorAll("[data-reveal]");
            const revealObserver = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        entry.target.classList.add("is-visible");
                        obs.unobserve(entry.target);
                    });
                },
                { threshold: 0.12 }
            );
            revealEls.forEach((el) => revealObserver.observe(el));
        } else {
            document.querySelectorAll("[data-reveal]").forEach((el) => {
                el.classList.add("is-visible");
            });
        }

        /* -------------------------------------------------
           4. Reusable Detail Modal
           ------------------------------------------------- */
        const dialog = document.getElementById("detail-dialog");
        const eyebrow = document.getElementById("detail-dialog-eyebrow");
        const title = document.getElementById("detail-dialog-title");
        const summary = document.getElementById("detail-dialog-summary");
        const description = document.getElementById("detail-dialog-description");
        const gallery = document.getElementById("detail-dialog-gallery");
        const meta = document.getElementById("detail-dialog-meta");
        const tags = document.getElementById("detail-dialog-tags");
        const actions = document.getElementById("detail-dialog-actions");
        const closeButton = document.getElementById("detail-dialog-close");

        function closeDialog() {
            if (!dialog) return;
            if (typeof dialog.close === "function" && dialog.open) {
                dialog.close();
            } else {
                dialog.removeAttribute("open");
            }
        }

        function openDetails(type, id) {
            const collection = type === "project" ? PROJECT_DETAILS : CAPABILITY_DETAILS;
            const item = collection[id];
            if (!item || !dialog) return;

            eyebrow.textContent = item.eyebrow || "DETAILS";
            title.textContent = item.title || "Details";
            summary.textContent = item.summary || "";
            description.textContent = item.description || "";

            gallery.replaceChildren();
            meta.replaceChildren();
            tags.replaceChildren();
            actions.replaceChildren();

            if (Array.isArray(item.images)) {
                item.images.forEach((info) => {
                    const figure = document.createElement("figure");
                    const img = document.createElement("img");
                    img.src = info.src;
                    img.alt = info.alt || item.title;
                    img.loading = "lazy";
                    img.addEventListener(
                        "error",
                        () => {
                            figure.replaceChildren();
                            const note = document.createElement("p");
                            note.className = "detail-dialog__image-note";
                            note.textContent = "Preview image could not be loaded.";
                            figure.appendChild(note);
                        },
                        { once: true }
                    );
                    figure.appendChild(img);

                    if (info.caption) {
                        const caption = document.createElement("figcaption");
                        caption.textContent = info.caption;
                        figure.appendChild(caption);
                    }
                    gallery.appendChild(figure);
                });
            }

            if (Array.isArray(item.meta)) {
                item.meta.forEach(([label, value]) => {
                    const wrap = document.createElement("div");
                    wrap.className = "detail-dialog__meta-item";
                    const dt = document.createElement("dt");
                    dt.textContent = label;
                    const dd = document.createElement("dd");
                    dd.textContent = value;
                    wrap.append(dt, dd);
                    meta.appendChild(wrap);
                });
            }

            if (Array.isArray(item.tags)) {
                item.tags.forEach((tagText) => {
                    const tag = document.createElement("span");
                    tag.className = "detail-dialog__tag";
                    tag.textContent = tagText;
                    tags.appendChild(tag);
                });
            }

            if (item.liveUrl) {
                const liveBtn = document.createElement("a");
                liveBtn.className = "btn btn-primary";
                liveBtn.href = item.liveUrl;
                liveBtn.target = "_blank";
                liveBtn.rel = "noopener noreferrer";
                liveBtn.textContent = `${item.liveLabel || "Open Live Demo"} ↗`;
                actions.appendChild(liveBtn);
            }

            if (type === "project") {
                const enquireBtn = document.createElement("a");
                enquireBtn.className = "btn btn-outline";
                enquireBtn.href = "#contact";
                enquireBtn.textContent = "Discuss a Similar Project →";
                enquireBtn.addEventListener("click", closeDialog);
                actions.appendChild(enquireBtn);
            }

            if (!dialog.open) {
                if (typeof dialog.showModal === "function") {
                    dialog.showModal();
                } else {
                    dialog.setAttribute("open", "");
                }
            }
        }

        document.querySelectorAll("[data-detail-type][data-detail-id]").forEach((trigger) => {
            trigger.addEventListener("click", (event) => {
                event.preventDefault();
                openDetails(trigger.dataset.detailType, trigger.dataset.detailId);
            });
        });

        document.addEventListener("keydown", (event) => {
            const card = event.target.closest(".skill-card[data-detail-type][data-detail-id]");
            if (!card || (event.key !== "Enter" && event.key !== " ")) return;
            event.preventDefault();
            openDetails(card.dataset.detailType, card.dataset.detailId);
        });

        if (closeButton) closeButton.addEventListener("click", closeDialog);
        if (dialog) {
            dialog.addEventListener("click", (event) => {
                if (event.target === dialog) closeDialog();
            });
        }

        /* -------------------------------------------------
           5. Service "Request a Quote" Pre-selection
           ------------------------------------------------- */
        const categorySelect = document.getElementById("project-category");
        const contactSection = document.getElementById("contact");

        document.querySelectorAll("[data-service-category]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const category = btn.dataset.serviceCategory;
                if (categorySelect && category) {
                    categorySelect.value = category;
                    categorySelect.dispatchEvent(new Event("change"));
                }
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: "smooth" });
                }
                const nameInput = document.getElementById("client-name");
                if (nameInput) {
                    setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
                }
            });
        });

        /* -------------------------------------------------
           6. Zero-Backend Project Enquiry Form
           ------------------------------------------------- */
        const form = document.getElementById("enquiry-form");
        const handoffPanel = document.getElementById("enquiry-handoff");
        const previewEl = document.getElementById("enquiry-preview");
        const handoffEmailBtn = document.getElementById("handoff-email-btn");
        const handoffWhatsappBtn = document.getElementById("handoff-whatsapp-btn");
        const copyBtn = document.getElementById("copy-enquiry-btn");
        const copyStatus = document.getElementById("copy-status");
        const resetBtn = document.getElementById("reset-enquiry-btn");

        let lastPreparedMessage = "";

        function setFieldError(inputId, errorId, message) {
            const input = document.getElementById(inputId);
            const error = document.getElementById(errorId);
            if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
            if (error) error.textContent = message;
        }

        function validateEnquiry() {
            const name = document.getElementById("client-name").value.trim();
            const email = document.getElementById("client-email").value.trim();
            const category = document.getElementById("project-category").value.trim();
            const description = document.getElementById("project-description").value.trim();

            let valid = true;

            if (name.length < 2) {
                setFieldError("client-name", "error-client-name", "Please enter your name (at least 2 characters).");
                valid = false;
            } else {
                setFieldError("client-name", "error-client-name", "");
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                setFieldError("client-email", "error-client-email", "Please enter a valid email address.");
                valid = false;
            } else {
                setFieldError("client-email", "error-client-email", "");
            }

            if (!category) {
                setFieldError("project-category", "error-project-category", "Please select a project category.");
                valid = false;
            } else {
                setFieldError("project-category", "error-project-category", "");
            }

            if (description.length < 15) {
                setFieldError(
                    "project-description",
                    "error-project-description",
                    "Please share a short project description (at least 15 characters)."
                );
                valid = false;
            } else {
                setFieldError("project-description", "error-project-description", "");
            }

            return valid;
        }

        if (form) {
            form.addEventListener("submit", (event) => {
                event.preventDefault();
                if (!validateEnquiry()) {
                    const firstInvalid = form.querySelector("[aria-invalid='true']");
                    if (firstInvalid) firstInvalid.focus();
                    return;
                }

                const name = document.getElementById("client-name").value.trim();
                const email = document.getElementById("client-email").value.trim();
                const business = document.getElementById("business-name").value.trim() || "Not specified";
                const category = document.getElementById("project-category").value.trim();
                const budget = document.getElementById("budget-range").value.trim() || "Prefer to discuss";
                const method = document.getElementById("preferred-contact").value.trim();
                const details = document.getElementById("project-description").value.trim();

                const subject = `ADARSH.EXE Project Enquiry — ${category}`;
                lastPreparedMessage = [
                    `Hello ADARSH.EXE,`,
                    ``,
                    `I would like to enquire about a project:`,
                    ``,
                    `Name: ${name}`,
                    `Email: ${email}`,
                    `Business / Brand: ${business}`,
                    `Project Category: ${category}`,
                    `Budget Range: ${budget}`,
                    `Preferred Contact Method: ${method}`,
                    ``,
                    `Project Description:`,
                    details
                ].join("\n");

                previewEl.textContent = lastPreparedMessage;
                copyStatus.textContent = "";

                handoffEmailBtn.href =
                    `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastPreparedMessage)}`;

                if (hasBusinessWhatsApp() && handoffWhatsappBtn) {
                    handoffWhatsappBtn.href =
                        `https://wa.me/${CONTACT_CONFIG.businessWhatsAppNumber}?text=${encodeURIComponent(lastPreparedMessage)}`;
                    handoffWhatsappBtn.hidden = false;
                } else if (handoffWhatsappBtn) {
                    handoffWhatsappBtn.hidden = true;
                }

                handoffPanel.hidden = false;
                handoffPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
            });
        }

        if (copyBtn) {
            copyBtn.addEventListener("click", async () => {
                if (!lastPreparedMessage) return;
                try {
                    await navigator.clipboard.writeText(lastPreparedMessage);
                    copyStatus.textContent = "Message copied to clipboard. Paste it into your email or Instagram DM.";
                } catch {
                    copyStatus.textContent = "Could not copy automatically — please select and copy the preview text above.";
                }
            });
        }

        if (resetBtn && form) {
            resetBtn.addEventListener("click", () => {
                form.reset();
                lastPreparedMessage = "";
                if (handoffPanel) handoffPanel.hidden = true;
                if (copyStatus) copyStatus.textContent = "";
                ["client-name", "client-email", "project-category", "project-description"].forEach((id) => {
                    setFieldError(id, `error-${id}`, "");
                });
            });
        }

        /* -------------------------------------------------
           7. Automatic Copyright Year
           ------------------------------------------------- */
        const yearEl = document.getElementById("current-year");
        if (yearEl) {
            yearEl.textContent = String(new Date().getFullYear());
        }
    });
})();
