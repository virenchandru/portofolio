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
    title: "Cerita di Balik Layar",
    event: "Dokumentasi Komunitas",
    role: "Media kreatif",
    year: "2024",
    category: "Dokumentasi",
    description: "Kumpulan visual yang menangkap proses, suasana, dan momen kolaborasi di balik sebuah kegiatan.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
    alt: "Tim kreatif sedang berdiskusi di depan laptop"
  },
  {
    title: "Satu Langkah, Banyak Cerita",
    event: "Orientasi Mahasiswa Baru",
    role: "Desain publikasi",
    year: "2024",
    category: "Desain",
    description: "Materi visual untuk membantu menyampaikan informasi kegiatan orientasi dengan cara yang hangat dan mudah dipahami.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=85",
    alt: "Peserta berkumpul dan berkolaborasi dalam sebuah kegiatan"
  },
  {
    title: "Warna dalam Gerak",
    event: "Eksperimen Personal",
    role: "Eksplorasi visual",
    year: "2025",
    category: "Eksperimen",
    description: "Latihan komposisi yang menggabungkan bentuk geometris, tekstur, dan palet warna kontras.",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=900&q=85",
    alt: "Bentuk abstrak berwarna dengan komposisi dinamis"
  },
  {
    title: "Merayakan Kebersamaan",
    event: "Festival Mahasiswa",
    role: "Tim media",
    year: "2023",
    category: "Event",
    description: "Dokumentasi visual suasana festival dan cerita orang-orang yang membuat acara terasa hidup.",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=85",
    alt: "Penonton menikmati penampilan di panggung acara"
  },
  {
    title: "Ide Jadi Aksi",
    event: "Program Komunitas",
    role: "Desain grafis",
    year: "2023",
    category: "Desain",
    description: "Rangkaian desain digital untuk mengajak komunitas ikut terlibat dalam kegiatan bersama.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85",
    alt: "Poster dan materi desain grafis dengan berbagai warna"
  }
];

const projects = [
  {
    title: "Campus Connect",
    role: "Merancang antarmuka dan membangun prototipe web untuk mempermudah akses informasi kegiatan kampus.",
    year: "2025",
    tech: ["HTML", "CSS", "JavaScript"],
    description: "Prototipe direktori kegiatan kampus yang mengumpulkan informasi acara dan komunitas dalam satu tampilan.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=85",
    alt: "Tampilan analitik dan antarmuka web pada layar laptop"
  },
  {
    title: "Task Garden",
    role: "Membuat aplikasi daftar tugas sederhana dengan fokus pada alur yang ringan dan mudah digunakan.",
    year: "2024",
    tech: ["JavaScript", "CSS", "Local Storage"],
    description: "Aplikasi pengelola tugas dengan status progres dan penyimpanan lokal untuk membantu menyusun aktivitas harian.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1100&q=85",
    alt: "Meja kerja dengan laptop dan catatan perencanaan"
  }
];

const experiences = [
  {
    place: "Nama Perusahaan Printing",
    position: "Peserta magang",
    duration: "[Bulan Tahun – Bulan Tahun]",
    points: [
      "Mengenal alur kerja dan tahapan produksi di lingkungan percetakan.",
      "Membantu menyiapkan file desain serta memeriksa detail sebelum proses cetak.",
      "Berkolaborasi dengan tim untuk menjaga kerapian dan ketepatan hasil kerja."
    ]
  },
  {
    place: "Kegiatan Kampus",
    position: "Mentor mahasiswa baru",
    duration: "[Tahun]",
    points: [
      "Mendampingi mahasiswa baru dalam proses adaptasi ke lingkungan kampus.",
      "Berbagi informasi tentang kebiasaan belajar dan sumber daya yang tersedia.",
      "Membuka ruang diskusi agar mentee lebih percaya diri menjalani perkuliahan."
    ]
  },
  {
    place: "Organisasi atau Event",
    position: "Anggota tim media",
    duration: "[Tahun]",
    points: [
      "Berkolaborasi menyiapkan materi komunikasi visual untuk kegiatan.",
      "Membantu mendokumentasikan momen dan membagikan informasi acara."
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
