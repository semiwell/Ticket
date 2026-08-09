/* ============================================================
  EVENTLY — Landing Page JavaScript
  Tech: Alpine.js (CDN) + Vanilla JS helpers
   ============================================================ */

/* ------------------------------------------------------------
  Utility Helpers (vanilla JS, non-Alpine)
   ------------------------------------------------------------ */
const EventlyUtils = {
  /**
   * Format number to Rupiah.
   * @param {number} value
   * @returns {string}
   */
  formatCurrency(value) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  },

  /**
   * Fallback for image errors.
   * @param {Event} e
   */
  handleImageError(e) {
    const img = e.currentTarget;
    img.onerror = null; // prevent infinite loop
    img.src = "assets/images/fallback.svg";
    img.alt = "Gambar tidak tersedia";
  },

  /**
   * Detect when element enters viewport (for reveal-on-scroll).
   * @param {HTMLElement} el
   * @param {Function} callback
   * @param {Number} threshold
   */
  observeOnce(el, callback, threshold = 0.15) {
    if (!("IntersectionObserver" in window)) {
      callback();
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            callback();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold },
    );
    observer.observe(el);
  },
};

/* Expose to window so Alpine templates can access it */
window.EventlyUtils = EventlyUtils;

/* Bind image fallback globally after DOM ready */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", EventlyUtils.handleImageError);
  });
});

/* ============================================================
   Alpine.js Store & Components
   ============================================================ */
function registerAlpineComponents() {
  /* ----------------------------------------------------------
     Global store: app state
     ---------------------------------------------------------- */
  Alpine.store("app", {
    /* Navbar & scroll state */
    scrolled: false,
    mobileMenuOpen: false,
    showBackToTop: false,

    /* Categories with icons & counts */
    categories: [
      { name: "Music", icon: "bi-music-note-beamed" },
      { name: "Conference", icon: "bi-mic" },
      { name: "Workshop", icon: "bi-lightbulb" },
      { name: "Sports", icon: "bi-trophy" },
      { name: "Festival", icon: "bi-balloon-heart" },
      { name: "Entertainment", icon: "bi-film" },
    ],

    /* Dummy event data */
    events: [
      {
        id: 1,
        title: "Jakarta Music Festival",
        category: "Music",
        date: "20 August 2026",
        time: "15:00 WIB",
        location: "Jakarta",
        venue: "GBK Stadium",
        price: 250000,
        image: "assets/images/event-music.svg",
        description:
          "Nikmati penampilan spektakuler dari deretan musisi papan atas Indonesia dan internasional di Jakarta Music Festival 2026. Dua hari penuh musik, energi, dan momen tak terlupakan bersama ribuan penonton lainnya.",
        seats: 120,
      },
      {
        id: 2,
        title: "Future Tech Conference",
        category: "Conference",
        date: "5 September 2026",
        time: "08:30 WIB",
        location: "Bandung",
        venue: "Jatinangor Convention Center",
        price: 500000,
        image: "assets/images/event-conference.svg",
        description:
          "Konferensi teknologi terbesar di Indonesia dengan topik AI, blockchain, cloud computing, dan inovasi digital terkini. Dengarkan langsung dari para praktisi dan pemimpin industri teknologi global.",
        seats: 200,
      },
      {
        id: 3,
        title: "Creative Workshop 2026",
        category: "Workshop",
        date: "12 September 2026",
        time: "09:00 WIB",
        location: "Yogyakarta",
        venue: "Jogja Creative Hub",
        price: 150000,
        image: "assets/images/event-workshop.svg",
        description:
          "Workshop kreatif intensif untuk mengasah kemampuan desain, ilustrasi, dan content creation. Dipandu oleh mentor profesional dengan sesi praktik langsung dan portfolio review.",
        seats: 45,
      },
      {
        id: 4,
        title: "Indie Night Festival",
        category: "Festival",
        date: "26 September 2026",
        time: "17:00 WIB",
        location: "Jakarta",
        venue: "Gelora Bung Karno Area",
        price: 185000,
        image: "assets/images/event-indie.svg",
        description:
          "Festival musik indie dengan puluhan band lokal terbaik yang siap menghibur malam kamu. Sound system berkualitas, area hangout, dan komunitas musik indie yang hangat.",
        seats: 300,
      },
      {
        id: 5,
        title: "Startup Summit Indonesia",
        category: "Conference",
        date: "10 October 2026",
        time: "08:00 WIB",
        location: "Surabaya",
        venue: "Grand City Convention Hall",
        price: 750000,
        image: "assets/images/event-startup.svg",
        description:
          "Tempat bertemunya founder, investor, dan talenta terbaik ekosistem startup Indonesia. Hadirkan pitch session, networking, dan talkshow bersama unicorn serta decacorn.",
        seats: 150,
      },
      {
        id: 6,
        title: "Urban Sports Weekend",
        category: "Sports",
        date: "17 October 2026",
        time: "07:00 WIB",
        location: "Bali",
        venue: "Tumbak Bayuh Skate Park",
        price: 120000,
        image: "assets/images/event-sports.svg",
        description:
          "Akhir pekan penuh aksi dengan kompetisi skateboard, BMX, dan parkour. Buka untuk umum dengan kategori amatir dan profesional, plus musik dan food truck seru.",
        seats: 80,
      },
    ],

    /* Testimonial data */
    testimonials: [
      {
        name: "Andi Wijaya",
        role: "Mahasiswa · Bandung",
        avatar: "assets/images/avatar-1.svg",
        rating: 5,
        text: "Evently membuat saya bisa mendapatkan tiket konser favorit hanya dalam beberapa menit. Prosesnya cepat, aman, dan e-ticket langsung masuk ke email saya!",
      },
      {
        name: "Sarah Lim",
        role: "Product Designer · Jakarta",
        avatar: "assets/images/avatar-2.svg",
        rating: 5,
        text: "Pengalaman booking event terbaik yang pernah saya coba. Antarmukanya bersih, filter kategori sangat membantu, dan pembayarannya terasa sangat aman.",
      },
      {
        name: "Budi Santoso",
        role: "Event Organizer · Yogyakarta",
        avatar: "assets/images/avatar-3.svg",
        rating: 4,
        text: "Sebagai penyelenggara event, Evently membantu saya menjangkau lebih banyak peserta. Dashboard-nya intuitif dan proses verifikasi event sangat transparan.",
      },
    ],

    /* Stats data */
    stats: [
      { value: 50000, label: "Events", suffix: "K+" },
      { value: 1000000, label: "Tickets", suffix: "M+" },
      { value: 100000, label: "Users", suffix: "K+" },
      { value: 500, label: "Organizers", suffix: "+" },
    ],

    /* Search & filter state */
    searchQuery: "",
    selectedCategory: "All",
    selectedLocation: "Semua Lokasi",
    selectedDate: "Semua Tanggal",
    maxPrice: 1000000,
    applied: false,

    /* Favorite state */
    favorites: new Set(),

    /* Modal state */
    selectedEvent: null,
    qty: 1,

    /* Testimonial carousel state */
    currentSlide: 0,

    /* Count-up state */
    animatedStats: false,

    /* Computed: locations list */
    get locations() {
      const set = new Set(this.events.map((e) => e.location));
      return [...set];
    },

    /* Computed: dates list */
    get dates() {
      const set = new Set(this.events.map((e) => e.date));
      return [...set];
    },

    /* Computed: price range */
    get minPrice() {
      return Math.min(...this.events.map((e) => e.price));
    },

    /* Computed: max event price */
    get maxEventPrice() {
      return Math.max(...this.events.map((e) => e.price));
    },

    /* Computed: price label for range slider */
    get priceLabel() {
      return EventlyUtils.formatCurrency(this.maxPrice);
    },

    /* Computed: active count for a category */
    categoryCount(cat) {
      if (cat === "All") return this.events.length;
      return this.events.filter((e) => e.category === cat).length;
    },

    /* Computed: filtered events by search criteria */
    get filteredEvents() {
      const q = this.searchQuery.trim().toLowerCase();
      return this.events.filter((e) => {
        const matchQuery =
          !q ||
          e.title.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.venue.toLowerCase().includes(q);

        const matchCategory =
          this.selectedCategory === "All" ||
          e.category === this.selectedCategory;

        const matchLocation =
          this.selectedLocation === "Semua Lokasi" ||
          e.location === this.selectedLocation;

        const matchDate =
          this.selectedDate === "Semua Tanggal" || e.date === this.selectedDate;

        const matchPrice = e.price <= this.maxPrice;

        return (
          matchQuery &&
          matchCategory &&
          matchLocation &&
          matchDate &&
          matchPrice
        );
      });
    },

    /* Computed: featured events (first 3 or all if fewer) */
    get featuredEvents() {
      return this.events.slice(0, 6);
    },

    /* --------------------------------------------------------
       Actions
       -------------------------------------------------------- */

    /* Scroll handler — called from nav scroll watcher */
    onScroll() {
      this.scrolled = window.scrollY > 40;
      this.showBackToTop = window.scrollY > 600;
    },

    /* Toggle favorite */
    toggleFavorite(id) {
      if (this.favorites.has(id)) {
        this.favorites.delete(id);
      } else {
        this.favorites.add(id);
      }
      // Trigger reactivity by replacing Set reference
      this.favorites = new Set(this.favorites);
    },

    isFavorite(id) {
      return this.favorites.has(id);
    },

    /* Select category (from categories section) */
    selectCategory(cat) {
      this.selectedCategory = cat === "All" ? "All" : cat.name;
      this.applied = false;
      // Scroll to events section
      document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
    },

    /* Apply search (simulate submit) */
    applySearch() {
      this.applied = true;
      // Scroll to events section if on hero
      document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
    },

    /* Quick search tag */
    quickSearch(cat) {
      this.selectedCategory = cat;
      this.applied = false;
      document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
    },

    /* Reset filters */
    resetFilters() {
      this.searchQuery = "";
      this.selectedCategory = "All";
      this.selectedLocation = "Semua Lokasi";
      this.selectedDate = "Semua Tanggal";
      this.maxPrice = this.maxEventPrice;
      this.applied = false;
    },

    /* Open event modal */
    openModal(event) {
      this.selectedEvent = event;
      this.qty = 1;
      // Use Bootstrap Modal API
      const modalEl = document.getElementById("eventModal");
      if (window.bootstrap && modalEl) {
        const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
        modal.show();
      }
    },

    /* Close event modal */
    closeModal() {
      const modalEl = document.getElementById("eventModal");
      if (window.bootstrap && modalEl) {
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal?.hide();
      }
      this.selectedEvent = null;
    },

    /* Increment/decrement ticket qty */
    incQty() {
      if (this.selectedEvent && this.qty < this.selectedEvent.seats) {
        this.qty++;
      }
    },

    decQty() {
      if (this.qty > 1) this.qty--;
    },

    /* Computed total price (modal) */
    get totalPrice() {
      return this.selectedEvent ? this.selectedEvent.price * this.qty : 0;
    },

    /* "Get Ticket" action */
    buyTicket() {
      if (!this.selectedEvent) return;
      // Simulate loading
      const btn = document.querySelector("#eventModal .btn-buy");
      if (btn) {
        const original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML =
          '<span class="spinner-border spinner-border-sm me-2"></span>Memproses...';
        setTimeout(() => {
          btn.disabled = false;
          btn.innerHTML = original;
          // Show alert inside modal
          const alertBox = document.getElementById("ticketSuccessAlert");
          if (alertBox) {
            alertBox.classList.remove("d-none");
            setTimeout(() => alertBox.classList.add("d-none"), 4000);
          }
          // Favorite purchase (optional, keep simple)
          this.qty = 1;
        }, 1200);
      }
    },

    /* --------------------------------------------------------
       Testimonial carousel
       -------------------------------------------------------- */
    get currentTestimonial() {
      return this.testimonials[this.currentSlide];
    },

    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.testimonials.length;
    },

    prevSlide() {
      this.currentSlide =
        (this.currentSlide - 1 + this.testimonials.length) %
        this.testimonials.length;
    },

    goToSlide(index) {
      this.currentSlide = index;
    },

    /* Count-up animation for stats */
    animateStats() {
      if (this.animatedStats) return;
      this.animatedStats = true;
      // Each stat animates in its own element
      this.$nextTick(() => {
        const numbers = document.querySelectorAll("[data-count-to]");
        numbers.forEach((el) => {
          const target = parseInt(el.dataset.countTo, 10);
          const suffix = el.dataset.countSuffix || "";
          const prefix = el.dataset.countPrefix || "";
          const duration = 1800;
          const start = performance.now();

          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            // easeOutExpo
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const current = Math.floor(eased * target);
            el.textContent = prefix + current.toLocaleString("id-ID") + suffix;
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = prefix + target.toLocaleString("id-ID") + suffix;
            }
          };
          requestAnimationFrame(step);
        });
      });
    },

    /* Close mobile menu after navigation */
    closeMobileMenu() {
      this.mobileMenuOpen = false;
      // Also collapse Bootstrap nav if open
      const collapse = document.getElementById("navbarNav");
      if (collapse?.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(collapse).hide();
      }
    },
  });

  /* ----------------------------------------------------------
     Alpine component: navbar (scroll-aware)
     ---------------------------------------------------------- */
  Alpine.data("navbar", () => ({
    scrolled: false,
    mobileOpen: false,
    init() {
      const update = () => {
        this.scrolled = window.scrollY > 40;
        Alpine.store("app").scrolled = this.scrolled;
      };
      update();
      window.addEventListener("scroll", update, { passive: true });
    },
    toggleMenu() {
      this.mobileOpen = !this.mobileOpen;
      Alpine.store("app").mobileMenuOpen = this.mobileOpen;
    },
    closeMenu() {
      this.mobileOpen = false;
      Alpine.store("app").mobileMenuOpen = false;
    },
  }));

  /* ----------------------------------------------------------
     Alpine component: search (local state, uses global store)
     ---------------------------------------------------------- */
  Alpine.data("searchBox", () => ({
    query: "",
    category: "All",
    location: "Semua Lokasi",
    date: "Semua Tanggal",
    priceRange: Alpine.store("app").maxEventPrice,
    searched: false,

    get minMaxPrice() {
      return Alpine.store("app").maxEventPrice;
    },

    get resultCount() {
      return Alpine.store("app").filteredEvents.length;
    },

    submitSearch() {
      const app = Alpine.store("app");
      app.searchQuery = this.query;
      app.selectedCategory = this.category;
      app.selectedLocation = this.location;
      app.selectedDate = this.date;
      app.maxPrice = this.priceRange;
      app.applied = true;
      this.searched = true;

      document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
    },

    setQuickTag(cat) {
      this.category = cat;
      const app = Alpine.store("app");
      app.searchQuery = this.query;
      app.selectedCategory = cat;
      app.applied = true;
      document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
    },

    reset() {
      this.query = "";
      this.category = "All";
      this.location = "Semua Lokasi";
      this.date = "Semua Tanggal";
      this.priceRange = this.minMaxPrice;
      this.searched = false;
      const app = Alpine.store("app");
      app.resetFilters();
    },
  }));

  /* ----------------------------------------------------------
     Alpine component: stats (count-up intersection)
     ---------------------------------------------------------- */
  Alpine.data("counter", () => ({
    init() {
      const el = this.$el;
      const app = Alpine.store("app");
      const io = new IntersectionObserver(
        (entries, obs) => {
          if (entries[0].isIntersecting) {
            app.animateStats();
            obs.disconnect();
          }
        },
        { threshold: 0.3 },
      );
      io.observe(el);
    },
  }));

  /* ----------------------------------------------------------
     Alpine component: testimonial carousel with auto-play
     ---------------------------------------------------------- */
  Alpine.data("testimonialCarousel", () => ({
    index: 0,
    timer: null,

    get slides() {
      return Alpine.store("app").testimonials;
    },

    init() {
      const app = Alpine.store("app");
      app.currentSlide = 0;
      this.startAutoPlay();
    },

    next() {
      this.index = (this.index + 1) % this.slides.length;
      Alpine.store("app").currentSlide = this.index;
      this.restart();
    },

    prev() {
      this.index = (this.index - 1 + this.slides.length) % this.slides.length;
      Alpine.store("app").currentSlide = this.index;
      this.restart();
    },

    goTo(i) {
      this.index = i;
      Alpine.store("app").currentSlide = this.index;
      this.restart();
    },

    startAutoPlay() {
      this.timer = setInterval(() => {
        this.next();
      }, 5000);
    },

    stopAutoPlay() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    },

    restart() {
      this.stopAutoPlay();
      this.startAutoPlay();
    },

    destroy() {
      this.stopAutoPlay();
    },
  }));

  /* ----------------------------------------------------------
     Alpine component: reveal-on-scroll
     ---------------------------------------------------------- */
  Alpine.data("reveal", () => ({
    init() {
      EventlyUtils.observeOnce(this.$el, () => {
        this.$el.classList.add("revealed");
      });
    },
  }));
}

/* Wait for Alpine to be ready */
document.addEventListener("alpine:init", registerAlpineComponents);

/* ============================================================
   Vanilla JS: Back-to-top & Navbar scroll handler
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  /* Navbar scroll state (progressive enhancement) */
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    const onScroll = () => {
      const scrolled = window.scrollY > 40;
      navbar.classList.toggle("is-scrolled", scrolled);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Back to top button */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    const onScroll = () => {
      backToTop.classList.toggle("show", window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Smooth scroll for in-page anchors (fallback for older browsers) */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId && targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
});
