/**
 * Portafolio Julián Vargas — Capa Visual Icecrown Citadel (Zero-Lag GPU)
 * No modifica app.js ni appP.js; usa exclusivamente animaciones CSS aceleradas por GPU
 * (transform/opacity) para mantener fluidez sin consumo de CPU.
 */

(function () {
    function marcarNavActivo() {
        const ruta = window.location.pathname.split("/").pop() || "index.html";
        const enlaces = document.querySelectorAll("header nav a");
        enlaces.forEach(a => {
            const href = (a.getAttribute("href") || "").split("/").pop();
            if (href === ruta) {
                a.classList.add("active");
            }
        });
    }

    function montarAmbienteHielo() {
        const estilo = document.createElement("style");
        estilo.textContent = `
            .ice-tech-grid {
                position: fixed;
                inset: 0;
                pointer-events: none;
                z-index: 0;
                background-image:
                    linear-gradient(to right, rgba(56, 189, 248, 0.035) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(56, 189, 248, 0.035) 1px, transparent 1px);
                background-size: 48px 48px;
                -webkit-mask-image: radial-gradient(ellipse 75% 70% at 50% 45%, #000 35%, transparent 100%);
                mask-image: radial-gradient(ellipse 75% 70% at 50% 45%, #000 35%, transparent 100%);
            }

            .forge-nav-beam {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                height: 2px;
                background: linear-gradient(90deg, transparent, #7dd3fc, #38bdf8, transparent);
                z-index: 1200;
                pointer-events: none;
                opacity: 0;
                transform: scaleX(0);
                transform-origin: left center;
                animation: beamProgress 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }

            main, #sm, #conocimientos {
                position: relative;
                z-index: 2;
                animation: sectionReveal 0.35s cubic-bezier(0.22, 1, 0.36, 1);
            }

            .ice-snow-layer {
                position: fixed;
                inset: 0;
                pointer-events: none;
                z-index: 0;
                overflow: hidden;
            }

            .ice-flake {
                position: absolute;
                top: -10px;
                border-radius: 50%;
                opacity: 0;
                will-change: transform, opacity;
                animation: frostFall var(--dur, 18s) linear var(--delay, 0s) infinite;
            }

            @keyframes beamProgress {
                0% { opacity: 1; transform: scaleX(0); }
                70% { opacity: 1; transform: scaleX(1); }
                100% { opacity: 0; transform: scaleX(1); }
            }

            @keyframes sectionReveal {
                from { opacity: 0; transform: translateY(8px); }
                to { opacity: 1; transform: translateY(0); }
            }

            @keyframes frostFall {
                0% { opacity: 0; transform: translate3d(0, 0, 0); }
                15% { opacity: var(--peak, 0.24); }
                85% { opacity: var(--peak, 0.24); }
                100% { opacity: 0; transform: translate3d(var(--drift, 28px), 105vh, 0); }
            }

            @media (prefers-reduced-motion: reduce) {
                .ice-flake, .forge-nav-beam { animation: none; }
                .ice-snow-layer { display: none; }
            }
        `;
        document.head.appendChild(estilo);

        const grid = document.createElement("div");
        grid.className = "ice-tech-grid";
        grid.setAttribute("aria-hidden", "true");
        document.body.appendChild(grid);

        const beam = document.createElement("div");
        beam.className = "forge-nav-beam";
        document.body.appendChild(beam);
    }

    function montarNieveEscarcha() {
        const capa = document.createElement("div");
        capa.className = "ice-snow-layer";
        capa.setAttribute("aria-hidden", "true");

        const copos = [
            { left: "4%",  size: 2,   color: "#e0f2fe", dur: "18s", delay: "-2s",  drift: "24px",  peak: "0.24" },
            { left: "11%", size: 1.5, color: "#7dd3fc", dur: "22s", delay: "-11s", drift: "-18px", peak: "0.20" },
            { left: "17%", size: 2.5, color: "#38bdf8", dur: "16s", delay: "-6s",  drift: "32px",  peak: "0.28" },
            { left: "23%", size: 2,   color: "#e0f2fe", dur: "24s", delay: "-15s", drift: "-22px", peak: "0.18" },
            { left: "30%", size: 3,   color: "#7dd3fc", dur: "15s", delay: "-4s",  drift: "26px",  peak: "0.30" },
            { left: "37%", size: 1.5, color: "#38bdf8", dur: "20s", delay: "-9s",  drift: "-16px", peak: "0.22" },
            { left: "44%", size: 2,   color: "#e0f2fe", dur: "17s", delay: "-13s", drift: "20px",  peak: "0.26" },
            { left: "51%", size: 2.5, color: "#7dd3fc", dur: "21s", delay: "-3s",  drift: "-28px", peak: "0.24" },
            { left: "57%", size: 1.5, color: "#38bdf8", dur: "23s", delay: "-17s", drift: "18px",  peak: "0.20" },
            { left: "64%", size: 3,   color: "#e0f2fe", dur: "14.5s",delay: "-7s", drift: "-24px", peak: "0.32" },
            { left: "71%", size: 2,   color: "#7dd3fc", dur: "19s", delay: "-12s", drift: "30px",  peak: "0.22" },
            { left: "77%", size: 2.5, color: "#38bdf8", dur: "16.5s",delay: "-5s", drift: "-20px", peak: "0.26" },
            { left: "83%", size: 1.5, color: "#e0f2fe", dur: "22.5s",delay: "-14s",drift: "16px",  peak: "0.18" },
            { left: "89%", size: 2,   color: "#7dd3fc", dur: "18.5s",delay: "-8s", drift: "-26px", peak: "0.25" },
            { left: "94%", size: 3,   color: "#38bdf8", dur: "15.5s",delay: "-1s", drift: "22px",  peak: "0.28" },
            { left: "98%", size: 2,   color: "#e0f2fe", dur: "20.5s",delay: "-10s",drift: "-18px", peak: "0.21" }
        ];

        copos.forEach(c => {
            const f = document.createElement("span");
            f.className = "ice-flake";
            f.style.left = c.left;
            f.style.width = `${c.size}px`;
            f.style.height = `${c.size}px`;
            f.style.backgroundColor = c.color;
            f.style.boxShadow = `0 0 6px ${c.color}`;
            f.style.setProperty("--dur", c.dur);
            f.style.setProperty("--delay", c.delay);
            f.style.setProperty("--drift", c.drift);
            f.style.setProperty("--peak", c.peak);
            capa.appendChild(f);
        });

        document.body.appendChild(capa);
    }

    function init() {
        marcarNavActivo();
        montarAmbienteHielo();
        montarNieveEscarcha();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
