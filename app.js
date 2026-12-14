const books = [
  {
    title: "The Silent Patient",
    author: "Alex Michaelides",
    category: "Mystery",
    rating: 4.6,
    copies: 3,
    color: "#3c615f",
    description: "A woman shoots her husband and never speaks again. Her therapist is determined to uncover the truth behind the silence."
  },
  {
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    category: "Fiction",
    rating: 4.8,
    copies: 5,
    color: "#6f8e91",
    description: "In the marshes of North Carolina, an isolated young woman becomes entangled in a murder investigation."
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    category: "Science",
    rating: 4.9,
    copies: 2,
    color: "#b58a4a",
    description: "A practical guide to building good habits, breaking bad ones, and mastering tiny behaviors that lead to remarkable results."
  },
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    rating: 4.5,
    copies: 0,
    color: "#334f66",
    description: "Between life and death stands a library containing every life you could have lived. Nora Seed has a chance to make a different choice."
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "History",
    rating: 4.7,
    copies: 4,
    color: "#a15f4f",
    description: "A sweeping account of the history of humankind, from the emergence of Homo sapiens to the present."
  },
  {
    title: "Educated",
    author: "Tara Westover",
    category: "Biography",
    rating: 4.6,
    copies: 2,
    color: "#5b7a68",
    description: "A memoir about a young woman who leaves an isolated survivalist family and pursues an education at Cambridge."
  },
  {
    title: "The Art of Thinking Clearly",
    author: "Rolf Dobelli",
    category: "Science",
    rating: 4.3,
    copies: 6,
    color: "#67706a",
    description: "A clear, concise guide to cognitive biases and everyday errors in judgment."
  },
  {
    title: "Normal People",
    author: "Sally Rooney",
    category: "Fiction",
    rating: 4.4,
    copies: 1,
    color: "#738898",
    description: "Two people move through intimacy and distance, shaped by the worlds around them and by each other."
  }
];

let currentCategory = "All";
let query = "";
const favorites = new Set();
const grid = document.getElementById("bookGrid");
const modalBackdrop = document.getElementById("modalBackdrop");
let selectedBook = null;

function renderBooks() {
  const filtered = books.filter(book => {
    const matchesCategory = currentCategory === "All" || book.category === currentCategory;
    const haystack = `${book.title} ${book.author} ${book.category}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase());
  });

  grid.innerHTML = filtered.map((book, index) => `
    <article class="book-card" data-index="${books.indexOf(book)}">
      <div class="cover-wrap">
        <button class="favorite ${favorites.has(book.title) ? "selected" : ""}" type="button" data-favorite="${book.title}" aria-label="Favorite ${book.title}">
          <svg viewBox="0 0 24 24"><path d="M12 20.5s-7-4.35-7-10A4.5 4.5 0 0 1 12 7.5a4.5 4.5 0 0 1 7 3c0 5.65-7 10-7 10Z"/></svg>
        </button>
        <div class="book-cover" style="background:${book.color}" role="img" aria-label="${book.title} cover">
          <span>${book.title}</span>
          <small>${book.author}</small>
        </div>
      </div>
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <div class="card-meta">
        <span>★ ${book.rating}</span>
        <strong class="${book.copies ? "available" : ""}">${book.copies ? `${book.copies} copies` : "Unavailable"}</strong>
      </div>
    </article>
  `).join("");

  if (!filtered.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:#8d9793;padding:30px 0">No books found. Try another title or category.</p>`;
  }
}

function openModal(book) {
  selectedBook = book;
  document.getElementById("modalCover").innerHTML = `<div class="book-cover" style="background:${book.color || "#b86f50"}" role="img" aria-label="${book.title} cover"><span>${book.title}</span><small>${book.author}</small></div>`;
  document.getElementById("modalCategory").textContent = book.category;
  document.getElementById("modalTitle").textContent = book.title;
  document.getElementById("modalAuthor").textContent = `by ${book.author}`;
  document.getElementById("modalRating").innerHTML = `★ ★ ★ ★ ★ <span style="color:#9aa39f;margin-left:5px">${book.rating}</span>`;
  document.getElementById("modalDescription").textContent = book.description;
  document.getElementById("modalCopies").textContent = book.copies ? `${book.copies} copies available` : "Currently unavailable";
  document.querySelector(".availability").style.color = book.copies ? "#5d9177" : "#b36f60";
  const borrow = document.getElementById("borrowButton");
  borrow.disabled = !book.copies;
  borrow.textContent = book.copies ? "Borrow book" : "Join waitlist";
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.getElementById("searchInput").addEventListener("input", event => {
  query = event.target.value;
  renderBooks();
});

document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.getElementById("searchInput").focus();
  }
  if (event.key === "Escape") closeModal();
});

document.getElementById("chips").addEventListener("click", event => {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach(item => item.classList.remove("active"));
  chip.classList.add("active");
  currentCategory = chip.dataset.category;
  renderBooks();
});

grid.addEventListener("click", event => {
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) {
    event.stopPropagation();
    const title = favorite.dataset.favorite;
    favorites.has(title) ? favorites.delete(title) : favorites.add(title);
    renderBooks();
    showToast(favorites.has(title) ? "Saved to favorites" : "Removed from favorites");
    return;
  }
  const card = event.target.closest(".book-card");
  if (card) openModal(books[Number(card.dataset.index)]);
});

document.getElementById("modalClose").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) closeModal();
});

function closeModal() {
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("borrowButton").addEventListener("click", () => {
  if (!selectedBook || !selectedBook.copies) return;
  selectedBook.copies -= 1;
  closeModal();
  renderBooks();
  showToast(`"${selectedBook.title}" borrowed successfully`);
});

document.querySelector("[data-featured]").addEventListener("click", () => openModal({
  title: "The Secret History",
  author: "Donna Tartt",
  category: "Fiction",
  rating: 4.7,
  copies: 2,
  description: "A dark, atmospheric campus novel about a close-knit group of classics students and the murder that changes everything."
}));

document.querySelector(".mobile-menu").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("open");
});

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", event => {
    event.preventEvent?.();
  });
});

document.getElementById("filterButton").addEventListener("click", () => {
  document.getElementById("chips").scrollIntoView({ behavior: "smooth", block: "center" });
});

renderBooks();
