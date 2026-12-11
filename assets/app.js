// Demo data (live version: fetch from API/database)
const PRODUCTS = [
  { id: 1, name: "Aero Frame", category: "frame", basePrice: 8500,
    options: [{ label: "No lens", price: 0 }, { label: "Single Vision", price: 2000 }, { label: "Progressive", price: 4500 }] },
  { id: 2, name: "Clear Lens Pro", category: "lens", basePrice: 3000,
    options: [{ label: "Blue Light", price: 1500 }, { label: "Photochromic", price: 2500 }] },
  { id: 3, name: "Bold Square Frame", category: "frame", basePrice: 7500,
    options: [{ label: "No lens", price: 0 }, { label: "Single Vision", price: 2000 }] }
];

const formatPrice = n => "₹" + n.toLocaleString("en-IN");
const params = new URLSearchParams(location.search);

// === SHOP ===
const grid = document.getElementById("product-grid");
if (grid) {
  grid.innerHTML = PRODUCTS.map(p => `
    <div class="card">
      <h3>${p.name}</h3>
      <div class="price">${formatPrice(p.basePrice)}</div>
      <a class="btn" href="product.html?id=${p.id}">View & Enquire</a>
    </div>
  `).join("");
}

// === PRODUCT DETAIL + ENQUIRY ===
const detail = document.getElementById("product-detail");
if (detail) {
  const product = PRODUCTS.find(p => p.id === Number(params.get("id"))) || PRODUCTS[0];
  detail.innerHTML = `
    <h2>${product.name}</h2>
    <p class="price">Base price: ${formatPrice(product.basePrice)}</p>
    <label>Choose lens option
      <select id="lens-option">
        ${product.options.map((o, i) => `<option value="${i}">${o.label} (+${formatPrice(o.price)})</option>`).join("")}
      </select>
    </label>
    <p>Estimated total: <strong id="total">${formatPrice(product.basePrice)}</strong></p>

    <hr style="margin:24px 0">

    <h3>Send an Enquiry</h3>
    <form id="enquiry-form" class="card">
      <label>Name <input type="text" id="e-name" required></label>
      <label>Email <input type="email" id="e-email" required></label>
      <label>Message <textarea id="e-msg" rows="3" required></textarea></label>
      <button class="btn" type="submit">Send Enquiry</button>
      <p id="e-status" class="note" style="display:none"></p>
    </form>
  `;

  const select = document.getElementById("lens-option");
  const totalEl = document.getElementById("total");
  select.addEventListener("change", () => {
    const opt = product.options[Number(select.value)];
    totalEl.textContent = formatPrice(product.basePrice + opt.price);
  });

  document.getElementById("enquiry-form").addEventListener("submit", e => {
    e.preventDefault();
    const status = document.getElementById("e-status");
    status.style.display = "block";
    status.textContent = "Demo: enquiry saved locally. In the live version, data is sent to the server and a notification email is sent.";
    localStorage.setItem("last-enquiry", JSON.stringify({
      product: product.name,
      name: document.getElementById("e-name").value,
      email: document.getElementById("e-email").value,
      message: document.getElementById("e-msg").value,
      at: new Date().toISOString()
    }));
    e.target.reset();
  });
}

// === ADMIN (simulation) ===
const adminForm = document.getElementById("admin-form");
if (adminForm) {
  const list = document.getElementById("admin-list");
  const render = () => {
    list.innerHTML = PRODUCTS.map(p => `
      <div class="card" style="margin-top:12px">
        <strong>${p.name}</strong> — ${p.category} — ${formatPrice(p.basePrice)}
      </div>
    `).join("");
  };
  render();
  adminForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("p-name").value;
    const cat = document.getElementById("p-cat").value;
    const price = Number(document.getElementById("p-price").value);
    const rawOpts = document.getElementById("p-options").value;
    const options = rawOpts ? rawOpts.split(",").map(s => {
      const [label, val] = s.split(":");
      return { label: label.trim(), price: Number(val) || 0 };
    }) : [{ label: "Standard", price: 0 }];
    PRODUCTS.push({ id: Date.now(), name, category: cat, basePrice: price, options });
    render();
    adminForm.reset();
  });
}