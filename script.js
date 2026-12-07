// Ganti data contoh di bawah dengan karya, proyek, dan pengalaman milikmu.
const creativeWorks = [
  {
    title: "LAF Rendez-vous",
    event: "Institut Francais Indonesia",
    role: "Operator",
    year: "2025",
    category: "Panitia Event",
    description: "Ditugaskan sebagai operator film dan juga presentasi",
    image: "assets/LAF Rendez-vous/Poster.41.42.jpeg",
    alt: "Poster acara LAF Rendez-vous",
    gallery: [
      {
        src: "assets/LAF Rendez-vous/isi didalam/foto dalam1.jpeg",
        alt: "Peserta menghadiri pemutaran film di dalam auditorium"
      },
      {
        src: "assets/LAF Rendez-vous/isi didalam/foto dalam 2.jpeg",
        alt: "Suasana pemutaran film di auditorium"
      }
    ]
  },
  {
    title: "La Semaine de la Francophonie",
    event: "Institut Francais Indonesia",
    role: "Dokumentasi kegiatan",
    year: "2026",
    category: "Panitia Event",
    description: "Dokumentasi kegiatan dan pemutaran film dalam rangka La Semaine de la Francophonie.",
    image: "assets/La Semaine de la Francophonie 2026/buat poster.png",
    alt: "Poster La Semaine de la Francophonie 2026",
    gallery: [
      {
        src: "assets/La Semaine de la Francophonie 2026/film 1.png",
        alt: "Materi film pertama dalam rangkaian acara"
      },
      {
        src: "assets/La Semaine de la Francophonie 2026/film 2.png",
        alt: "Materi film kedua dalam rangkaian acara"
      },
      {
        src: "assets/La Semaine de la Francophonie 2026/didalam/buat didalam card1.jpeg",
        alt: "Dokumentasi kegiatan La Semaine de la Francophonie"
      },
      {
        src: "assets/La Semaine de la Francophonie 2026/didalam/buat dalam card 2.jpeg",
        alt: "Dokumentasi kegiatan La Semaine de la Francophonie"
      },
      {
        src: "assets/La Semaine de la Francophonie 2026/didalam/buat dalam card 3.jpeg",
        alt: "Dokumentasi kegiatan La Semaine de la Francophonie"
      }
    ]
  },
  {
    title: "Media Kreatif Event HIMTIKA",
    event: "Himpunan Mahasiswa Informatika",
    role: "Media kreatif",
    year: "2026",
    category: "Event",
    description: "Kumpulan materi visual untuk beberapa event HIMTIKA Pradita University.",
    image: "assets/gabungan1.jpeg",
    alt: "Poster Musyawarah Besar HIMTIKA 2026",
    gallery: [
      {
        src: "assets/gabungan2.jpeg",
        alt: "Poster acara Bits and Bytes"
      },
      {
        src: "assets/gabungan3.jpeg",
        alt: "Poster seminar AI as an Academic Co-Pilot"
      }
    ]
  }
];

const projects = [
  {
    title: "RepForge",
    role: "Membuat aplikasi mobile untuk pencatatan workout gym",
    year: "2026",
    tech: ["Flutter", "Laravel", "PostGreSql"],
    description: "RepForge adalah aplikasi mobile untuk mencatat latihan dan membantu pengguna memantau perkembangan latihan mereka secara konsisten.",
    image: "assets/gambarrepforge.jpeg",
    alt: "Tampilan aplikasi mobile RepForge untuk mencatat latihan"
  },
  {
    title: "PopCorner",
    role: "Membuat aplikasi untuk melihat review dan rating film",
    year: "2026",
    tech: ["HTML", "CSS", "PHP"],
    description: "Platform berbasis web untuk menemukan film dan serial TV, melihat informasi terperinci, serta berbagi penilaian dan ulasan pengguna.",
    image: "assets/fotopopcorner.png",
    alt: "Tampilan aplikasi web PopCorner untuk ulasan film"
  },
  {
    title: "Sunyi yang Diusik",
    role: "Pewawancara, pembuat videografis, penyusun pertanyaan & proposal",
    year: "2026",
    tech: ["Kewarganegaraan"],
    description: "Proyek tentang Nyepi di Bali dan suasana hening yang menjadi bagian penting dari perayaannya.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&w=1100&q=85",
    alt: "Pemandangan pura di Bali",
    gallery: [
      {
        src: "assets/sunyi yang diusik.png",
        alt: "Ilustrasi proyek Sunyi yang Diusik tentang Nyepi Bali"
      },
      {
        src: "assets/sunyi yang diusik2.png",
        alt: "Dokumentasi wawancara untuk proyek Sunyi yang Diusik"
      }
    ],
    link: "https://blog-sunyi-yang-di-usik.vercel.app/"
  }
];

const experiences = [
  {
    place: "CV Delima Putra Printing",
    position: "Peserta magang",
    duration: "18 Desember 2023 – 18 Maret 2024",
    points: [
      "Mengenal alur kerja dan tahapan produksi di lingkungan percetakan.",
      "Membantu menyiapkan file desain serta memeriksa detail sebelum proses cetak.",
      "Berkolaborasi dengan tim untuk menjaga kerapian dan ketepatan hasil kerja."
    ]
  },
  {
    place: "Himpunan Mahasiswa Informatika Pradita University",
    position: "Sekretaris",
    duration: "April 2026 - November 2026",
    points: [
      "Menyiapkan surat-menyurat untuk kebutuhan organisasi dan kegiatan.",
      "Mendukung kebutuhan administrasi dalam persiapan kegiatan HIMTIKA."
    ]
  },
  {
    place: "Argos Club Pradita University",
    position: "Sekretaris",
    duration: "Mei 2026 - Sekarang",
    points: [
      "Mendukung administrasi dan pencatatan kegiatan Argos Club.",
      "Membantu koordinasi kebutuhan sekretariat untuk kegiatan klub."
    ]
  }
];

const creativeGrid = document.querySelector("#creative-grid");
const filterContainer = document.querySelector("#creative-filters");
const projectGrid = document.querySelector("#project-grid");
const experienceTimeline = document.querySelector("#experience-timeline");
const modal = document.querySelector("#detail-modal");
const nav = document.querySelector("#site-nav");
const menuToggle = document.querySelector("#menu-toggle");
const themeToggle = document.querySelector("#theme-toggle");

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);

function renderFilters() {
  const categories = ["Semua", ...new Set(creativeWorks.map((work) => work.category))];
  filterContainer.innerHTML = categories.map((category, index) => `
    <button class="filter-button${index === 0 ? " is-active" : ""}" type="button"
      data-filter="${escapeHTML(category)}" aria-pressed="${index === 0}">
      ${escapeHTML(category)}
    </button>
  `).join("");
}

function renderCreativeWorks(filter = "Semua") {
  const visibleWorks = filter === "Semua"
    ? creativeWorks
    : creativeWorks.filter((work) => work.category === filter);

  creativeGrid.innerHTML = visibleWorks.map((work, index) => `
    <article class="work-card reveal" role="button" tabindex="0" data-detail="work"
      data-item-index="${creativeWorks.indexOf(work)}" aria-label="Lihat detail ${escapeHTML(work.title)}"
      style="transition-delay:${Math.min(index * 70, 280)}ms">
      <div class="work-image">
        <img src="${escapeHTML(work.image)}" alt="${escapeHTML(work.alt)}" loading="lazy">
        <span class="work-number">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="card-meta"><span class="card-category">${escapeHTML(work.category)}</span><span>${escapeHTML(work.year)}</span></div>
      <h3 class="card-title">${escapeHTML(work.title)}</h3>
      <p class="card-event">${escapeHTML(work.event)} · ${escapeHTML(work.role)}</p>
      <span class="card-action">Lihat detail ↗</span>
    </article>
  `).join("");
  observeReveals(creativeGrid.querySelectorAll(".reveal"));
}

function renderProjects() {
  projectGrid.innerHTML = projects.map((project, index) => `
    <article class="project-card reveal" role="button" tabindex="0" data-detail="project"
      data-item-index="${index}" aria-label="Lihat detail ${escapeHTML(project.title)}"
      style="transition-delay:${index * 100}ms">
      <div class="project-image">
        <img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.alt)}" loading="lazy">
        <span class="work-number">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="project-caption">
        <div>
          <h3>${escapeHTML(project.title)}</h3>
          <p>${escapeHTML(project.role)}</p>
        </div>
        <div class="project-tech">${project.tech.map((item) => `<span>${escapeHTML(item)}</span>`).join("")}</div>
        <span class="card-action">Lihat detail <span aria-hidden="true">↗</span></span>
      </div>
    </article>
  `).join("");
  observeReveals(projectGrid.querySelectorAll(".reveal"));
}

function renderExperience() {
  experienceTimeline.innerHTML = experiences.map((item, index) => `
    <article class="timeline-item reveal" style="transition-delay:${index * 80}ms">
      <p class="timeline-date">${escapeHTML(item.duration)}</p>
      <div class="timeline-content">
        <h3>${escapeHTML(item.place)}</h3>
        <p class="timeline-position">${escapeHTML(item.position)}</p>
        <ul>${item.points.map((point) => `<li>${escapeHTML(point)}</li>`).join("")}</ul>
      </div>
    </article>
  `).join("");
  observeReveals(experienceTimeline.querySelectorAll(".reveal"));
}

function showDetails(type, index) {
  const item = type === "work" ? creativeWorks[index] : projects[index];
  if (!item) return;
  const gallery = item.gallery ?? (item.image ? [{ src: item.image, alt: item.alt }] : []);
  const galleryContainer = document.querySelector("#modal-gallery");
  document.querySelector("#modal-kicker").textContent = type === "work" ? item.event : "Selected project";
  document.querySelector("#modal-title").textContent = item.title;
  document.querySelector("#modal-description").textContent = item.description;
  document.querySelector("#modal-role").textContent = item.role;
  document.querySelector("#modal-year").textContent = item.year;
  const projectLink = document.querySelector("#modal-project-link");
  projectLink.hidden = type !== "project" || !item.link;
  if (type === "project" && item.link) projectLink.href = item.link;
  galleryContainer.innerHTML = gallery.map((image) => `
    <figure class="modal-gallery-item">
      <img src="${escapeHTML(encodeURI(image.src))}" alt="${escapeHTML(image.alt)}" loading="lazy">
    </figure>
  `).join("");
  galleryContainer.hidden = gallery.length === 0;
  modal.showModal();
}

function observeReveals(elements = document.querySelectorAll(".reveal:not(.is-visible)")) {
  elements.forEach((element) => revealObserver.observe(element));
}

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" })
  : { observe: (element) => element.classList.add("is-visible") };

renderFilters();
renderCreativeWorks();
renderProjects();
renderExperience();
observeReveals();
document.querySelector("#current-year").textContent = new Date().getFullYear();

filterContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  filterContainer.querySelectorAll(".filter-button").forEach((filterButton) => {
    const isActive = filterButton === button;
    filterButton.classList.toggle("is-active", isActive);
    filterButton.setAttribute("aria-pressed", String(isActive));
  });
  renderCreativeWorks(button.dataset.filter);
});

function activateCard(event) {
  const card = event.target.closest("[data-detail]");
  if (!card) return;
  showDetails(card.dataset.detail, Number(card.dataset.itemIndex));
}

document.addEventListener("click", activateCard);
document.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-detail]")) {
    event.preventDefault();
    activateCard(event);
  }
});

document.querySelector("#modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

nav.addEventListener("click", (event) => {
  if (event.target.closest(".nav-link")) {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  nav.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const darkMode = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(darkMode));
  themeToggle.setAttribute("aria-label", darkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap");
  themeToggle.querySelector(".theme-icon").textContent = darkMode ? "☀" : "☾";
}

setTheme(localStorage.getItem("portfolio-theme") || "light");
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      nav.querySelectorAll(".nav-link").forEach((link) => {
        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", isActive);
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}
