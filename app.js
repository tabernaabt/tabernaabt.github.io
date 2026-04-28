const STORAGE_KEY = "taproom-menu-v1";

const demoData = {
  venue: {
    name: "The Copper Tap",
    tagline: "Craft beer, kitchen, and good company",
    description: "Local beers, rotating guest taps, comfort dishes, and weekly specials.",
    promotion: "Happy hour 4-7 PM: 2-for-1 house lager",
    image: ""
  },
  categories: [
    { id: "lagers", name: "Lagers" },
    { id: "ipas", name: "IPAs" },
    { id: "dishes", name: "Dishes" },
    { id: "other-drinks", name: "Other beverages" }
  ],
  items: [
    {
      id: "house-lager",
      categoryId: "lagers",
      name: "House Golden Lager",
      price: "$6.50",
      image:
        "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=900&q=80",
      description: "Crisp, light, and clean with a soft malt finish.",
      details: "ABV: 4.8%\nStyle: Golden lager\nBest with: Fries, wings, and sunny afternoons"
    },
    {
      id: "citrus-ipa",
      categoryId: "ipas",
      name: "Citrus Ridge IPA",
      price: "$8.00",
      image:
        "https://images.unsplash.com/photo-1618183479302-1e0aa382c36b?auto=format&fit=crop&w=900&q=80",
      description: "Bright hop aroma with grapefruit, pine, and a dry finish.",
      details: "ABV: 6.7%\nIBU: 58\nOrigin: Rotating local guest tap"
    },
    {
      id: "smash-burger",
      categoryId: "dishes",
      name: "Double Smash Burger",
      price: "$13.50",
      image:
        "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80",
      description: "Two seared patties, cheddar, pickles, onion, and tap sauce.",
      details: "Includes: Fries\nContains: Dairy, gluten\nAdd-ons: Bacon, jalapenos, fried egg"
    },
    {
      id: "ginger-spritz",
      categoryId: "other-drinks",
      name: "Ginger Lime Spritz",
      price: "$7.50",
      image:
        "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
      description: "House ginger syrup, fresh lime, mint, and soda.",
      details: "Alcohol-free: Yes\nSweetness: Medium\nBest with: Spicy dishes"
    }
  ]
};

let data = loadData();
let selectedCategory = "all";
let searchTerm = "";

const els = {
  heroPhoto: document.querySelector("#heroPhoto"),
  venueName: document.querySelector("#venueName"),
  venueTagline: document.querySelector("#venueTagline"),
  venueDescription: document.querySelector("#venueDescription"),
  venuePromotion: document.querySelector("#venuePromotion"),
  categoryTabs: document.querySelector("#categoryTabs"),
  menuGrid: document.querySelector("#menuGrid"),
  menuSearch: document.querySelector("#menuSearch"),
  staffToggle: document.querySelector("#staffToggle"),
  editorPanel: document.querySelector("#editorPanel"),
  scrim: document.querySelector("#scrim"),
  closeEditor: document.querySelector("#closeEditor"),
  venueForm: document.querySelector("#venueForm"),
  categoryForm: document.querySelector("#categoryForm"),
  categoryEditorList: document.querySelector("#categoryEditorList"),
  itemForm: document.querySelector("#itemForm"),
  itemFormTitle: document.querySelector("#itemFormTitle"),
  itemEditorList: document.querySelector("#itemEditorList"),
  exportData: document.querySelector("#exportData"),
  importData: document.querySelector("#importData"),
  resetDemo: document.querySelector("#resetDemo"),
  cancelItemEdit: document.querySelector("#cancelItemEdit"),
  itemDialog: document.querySelector("#itemDialog"),
  closeItemDialog: document.querySelector("#closeItemDialog"),
  dialogImage: document.querySelector("#dialogImage"),
  dialogCategory: document.querySelector("#dialogCategory"),
  dialogTitle: document.querySelector("#dialogTitle"),
  dialogPrice: document.querySelector("#dialogPrice"),
  dialogDescription: document.querySelector("#dialogDescription"),
  dialogDetails: document.querySelector("#dialogDetails")
};

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(demoData);

  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed.categories) || !Array.isArray(parsed.items)) {
      return structuredClone(demoData);
    }
    return parsed;
  } catch {
    return structuredClone(demoData);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function truncate(value, length = 94) {
  if (value.length <= length) return value;
  return `${value.slice(0, length - 1).trim()}...`;
}

function placeholderImage(name) {
  const label = encodeURIComponent(name || "Menu item");
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='700' viewBox='0 0 900 700'%3E%3Crect width='900' height='700' fill='%23ece6db'/%3E%3Ccircle cx='650' cy='170' r='145' fill='%23d7932f' opacity='.34'/%3E%3Crect x='110' y='430' width='680' height='74' rx='8' fill='%23315f4b' opacity='.88'/%3E%3Ctext x='450' y='478' text-anchor='middle' font-family='Arial,sans-serif' font-size='34' font-weight='700' fill='white'%3E${label}%3C/text%3E%3C/svg%3E`;
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve("");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function categoryName(categoryId) {
  return data.categories.find((category) => category.id === categoryId)?.name || "Menu";
}

function renderVenue() {
  els.venueName.textContent = data.venue.name || "Taproom Menu";
  els.venueTagline.textContent = data.venue.tagline || "";
  els.venueDescription.textContent = data.venue.description || "";
  els.venuePromotion.textContent = data.venue.promotion || "";

  if (data.venue.image) {
    els.heroPhoto.style.background = `linear-gradient(90deg, rgba(18, 14, 10, 0.92), rgba(18, 14, 10, 0.26)), url("${data.venue.image}") center/cover`;
  } else {
    els.heroPhoto.removeAttribute("style");
  }

  els.venueForm.elements.name.value = data.venue.name || "";
  els.venueForm.elements.tagline.value = data.venue.tagline || "";
  els.venueForm.elements.description.value = data.venue.description || "";
  els.venueForm.elements.promotion.value = data.venue.promotion || "";
}

function renderCategoryTabs() {
  const tabs = [{ id: "all", name: "All" }, ...data.categories];
  els.categoryTabs.innerHTML = tabs
    .map(
      (category) =>
        `<button type="button" class="${selectedCategory === category.id ? "active" : ""}" data-category="${escapeHtml(category.id)}">${escapeHtml(category.name)}</button>`
    )
    .join("");
}

function filteredItems() {
  const term = searchTerm.trim().toLowerCase();
  return data.items.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.categoryId === selectedCategory;
    const text = `${item.name} ${item.price} ${item.description} ${item.details} ${categoryName(item.categoryId)}`;
    return matchesCategory && (!term || text.toLowerCase().includes(term));
  });
}

function renderMenu() {
  const items = filteredItems();
  if (!items.length) {
    els.menuGrid.innerHTML =
      '<div class="empty-state">No menu items match this view. Staff can add items from the editor.</div>';
    return;
  }

  els.menuGrid.innerHTML = items
    .map((item) => {
      const image = item.image || placeholderImage(item.name);
      return `
        <button class="menu-card" type="button" data-item-id="${escapeHtml(item.id)}">
          <img src="${escapeHtml(image)}" alt="${escapeHtml(item.name)}" loading="lazy" />
          <span class="menu-card-body">
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(truncate(item.description || ""))}</p>
            <span class="price-line">
              <span>${escapeHtml(categoryName(item.categoryId))}</span>
              <span>${escapeHtml(item.price)}</span>
            </span>
          </span>
        </button>
      `;
    })
    .join("");
}

function renderEditor() {
  const select = els.itemForm.elements.categoryId;
  select.innerHTML = data.categories
    .map((category) => `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name)}</option>`)
    .join("");

  els.categoryEditorList.innerHTML = data.categories
    .map(
      (category) => `
        <div class="editable-row">
          <span>${escapeHtml(category.name)}</span>
          <button class="ghost-button" type="button" data-rename-category="${escapeHtml(category.id)}">Rename</button>
          <button class="danger-button" type="button" data-delete-category="${escapeHtml(category.id)}">Delete</button>
        </div>
      `
    )
    .join("");

  els.itemEditorList.innerHTML = data.items
    .map(
      (item) => `
        <div class="editable-row">
          <span><strong>${escapeHtml(item.name)}</strong><br>${escapeHtml(categoryName(item.categoryId))} - ${escapeHtml(item.price)}</span>
          <button class="ghost-button" type="button" data-edit-item="${escapeHtml(item.id)}">Edit</button>
          <button class="danger-button" type="button" data-delete-item="${escapeHtml(item.id)}">Delete</button>
        </div>
      `
    )
    .join("");
}

function renderAll() {
  renderVenue();
  renderCategoryTabs();
  renderMenu();
  renderEditor();
}

function openEditor() {
  els.editorPanel.classList.add("open");
  els.editorPanel.setAttribute("aria-hidden", "false");
  els.scrim.classList.add("open");
}

function closeEditor() {
  els.editorPanel.classList.remove("open");
  els.editorPanel.setAttribute("aria-hidden", "true");
  els.scrim.classList.remove("open");
}

function openItem(itemId) {
  const item = data.items.find((entry) => entry.id === itemId);
  if (!item) return;

  els.dialogImage.src = item.image || placeholderImage(item.name);
  els.dialogImage.alt = item.name;
  els.dialogCategory.textContent = categoryName(item.categoryId);
  els.dialogTitle.textContent = item.name;
  els.dialogPrice.textContent = item.price;
  els.dialogDescription.textContent = item.description;

  const details = String(item.details || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, ...rest] = line.split(":");
      return {
        label: rest.length ? label.trim() : "Details",
        value: rest.length ? rest.join(":").trim() : line
      };
    });

  els.dialogDetails.innerHTML = details
    .map(
      (detail) => `
        <div>
          <dt>${escapeHtml(detail.label)}</dt>
          <dd>${escapeHtml(detail.value)}</dd>
        </div>
      `
    )
    .join("");

  els.itemDialog.showModal();
}

function resetItemForm() {
  els.itemForm.reset();
  els.itemForm.elements.id.value = "";
  els.itemFormTitle.textContent = "Add menu item";
}

function downloadJson() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${(data.venue.name || "menu").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

els.categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  renderCategoryTabs();
  renderMenu();
});

els.menuGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-item-id]");
  if (card) openItem(card.dataset.itemId);
});

els.menuSearch.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderMenu();
});

els.staffToggle.addEventListener("click", openEditor);
els.closeEditor.addEventListener("click", closeEditor);
els.scrim.addEventListener("click", closeEditor);
els.closeItemDialog.addEventListener("click", () => els.itemDialog.close());

els.venueForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const image = await readImage(form.elements.image.files[0]);

  data.venue = {
    name: form.elements.name.value.trim(),
    tagline: form.elements.tagline.value.trim(),
    description: form.elements.description.value.trim(),
    promotion: form.elements.promotion.value.trim(),
    image: image || data.venue.image || ""
  };

  form.elements.image.value = "";
  saveData();
  renderAll();
});

els.categoryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.elements.categoryName;
  const name = input.value.trim();
  if (!name) return;

  data.categories.push({ id: uid("category"), name });
  input.value = "";
  saveData();
  renderAll();
});

els.categoryEditorList.addEventListener("click", (event) => {
  const renameButton = event.target.closest("[data-rename-category]");
  const deleteButton = event.target.closest("[data-delete-category]");

  if (renameButton) {
    const category = data.categories.find((entry) => entry.id === renameButton.dataset.renameCategory);
    if (!category) return;
    const name = prompt("Rename category", category.name);
    if (!name?.trim()) return;
    category.name = name.trim();
    saveData();
    renderAll();
  }

  if (deleteButton) {
    const categoryId = deleteButton.dataset.deleteCategory;
    const hasItems = data.items.some((item) => item.categoryId === categoryId);
    if (hasItems) {
      alert("Move or delete the items in this category before deleting it.");
      return;
    }
    data.categories = data.categories.filter((entry) => entry.id !== categoryId);
    if (selectedCategory === categoryId) selectedCategory = "all";
    saveData();
    renderAll();
  }
});

els.itemForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const id = form.elements.id.value || uid("item");
  const existing = data.items.find((item) => item.id === id);
  const image = await readImage(form.elements.image.files[0]);
  const nextItem = {
    id,
    categoryId: form.elements.categoryId.value,
    name: form.elements.name.value.trim(),
    price: form.elements.price.value.trim(),
    image: image || existing?.image || "",
    description: form.elements.description.value.trim(),
    details: form.elements.details.value.trim()
  };

  if (existing) {
    Object.assign(existing, nextItem);
  } else {
    data.items.push(nextItem);
  }

  saveData();
  resetItemForm();
  renderAll();
});

els.itemEditorList.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-item]");
  const deleteButton = event.target.closest("[data-delete-item]");

  if (editButton) {
    const item = data.items.find((entry) => entry.id === editButton.dataset.editItem);
    if (!item) return;

    els.itemFormTitle.textContent = "Edit menu item";
    els.itemForm.elements.id.value = item.id;
    els.itemForm.elements.categoryId.value = item.categoryId;
    els.itemForm.elements.name.value = item.name;
    els.itemForm.elements.price.value = item.price;
    els.itemForm.elements.description.value = item.description;
    els.itemForm.elements.details.value = item.details;
    els.itemForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (deleteButton) {
    const item = data.items.find((entry) => entry.id === deleteButton.dataset.deleteItem);
    if (!item || !confirm(`Delete ${item.name}?`)) return;
    data.items = data.items.filter((entry) => entry.id !== item.id);
    saveData();
    renderAll();
  }
});

els.cancelItemEdit.addEventListener("click", resetItemForm);
els.exportData.addEventListener("click", downloadJson);

els.importData.addEventListener("change", async (event) => {
  const [file] = event.target.files;
  if (!file) return;

  try {
    const imported = JSON.parse(await file.text());
    if (!imported.venue || !Array.isArray(imported.categories) || !Array.isArray(imported.items)) {
      throw new Error("Invalid menu file");
    }
    data = imported;
    selectedCategory = "all";
    saveData();
    renderAll();
  } catch (error) {
    alert(`Could not import this menu file. ${error.message}`);
  } finally {
    event.target.value = "";
  }
});

els.resetDemo.addEventListener("click", () => {
  if (!confirm("Reset this browser to the demo menu?")) return;
  data = structuredClone(demoData);
  selectedCategory = "all";
  searchTerm = "";
  els.menuSearch.value = "";
  saveData();
  resetItemForm();
  renderAll();
});

renderAll();
