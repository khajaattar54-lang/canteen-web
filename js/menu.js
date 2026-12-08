import { db } from './firebase.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let allMenuItems = [];
let currentCategory = 'All';
let currentSearchTerm = '';

async function loadMenu() {
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = '<p style="color:var(--muted);">Loading menu...</p>';

  try {
    const menuSnapshot = await getDocs(collection(db, 'menu_items'));
    const reviewsSnapshot = await getDocs(collection(db, 'reviews'));
    const itemRatings = {};
    
    reviewsSnapshot.forEach(doc => {
      const review = doc.data();
      if (review.item !== 'Overall Canteen') {
        if (!itemRatings[review.item]) itemRatings[review.item] = { total: 0, count: 0 };
        itemRatings[review.item].total += review.food;
        itemRatings[review.item].count += 1;
      }
    });

    menuSnapshot.forEach(doc => {
      allMenuItems.push(doc.data());
    });

    renderMenu(itemRatings);
    updateFloatingCart();

    // SEARCH LOGIC
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
      currentSearchTerm = e.target.value.toLowerCase();
      renderMenu(itemRatings);
    });

    // CATEGORY FILTER LOGIC
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active to clicked
        e.target.classList.add('active');
        currentCategory = e.target.getAttribute('data-category');
        renderMenu(itemRatings);
      });
    });

  } catch (error) {
    console.error(error);
    grid.innerHTML = '<p style="color:red;">Failed to load menu.</p>';
  }
}

function renderMenu(itemRatings) {
  const grid = document.getElementById('menuGrid');
  
  // Filter based on both Search and Category
  let filteredItems = allMenuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(currentSearchTerm);
    
    // If item doesn't have a category in Firebase, default it to 'Meals' or 'Snacks' for demo
    const itemCat = item.category || "Meals"; 
    const matchesCategory = currentCategory === 'All' || itemCat === currentCategory;

    return matchesSearch && matchesCategory;
  });
  
  if (filteredItems.length === 0) {
    grid.innerHTML = '<div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 40px;"><div class="emoji" style="font-size: 48px; margin-bottom: 16px;">🔍</div><p>No items found in this category.</p></div>';
    return;
  }

  grid.innerHTML = '';
  filteredItems.forEach(item => {
    let ratingBadge = '';
    if (itemRatings && itemRatings[item.name]) {
      const avg = (itemRatings[item.name].total / itemRatings[item.name].count).toFixed(1);
      ratingBadge = `
        <div style="position: absolute; top: 12px; right: 12px; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); color: #f59e0b; padding: 4px 8px; border-radius: 8px; font-size: 12px; font-weight: 700; display: flex; align-items: center; gap: 4px; border: 1px solid rgba(255,255,255,0.1);">
          ⭐ ${avg}
        </div>
      `;
    }

    const card = document.createElement('div');
    card.className = 'menu-card';
    card.style.position = 'relative'; 
    
    card.innerHTML = `
      ${ratingBadge}
      <img src="${item.image || 'https://via.placeholder.com/400x300/2a2a36/8a8a99?text=Food'}" alt="${item.name}">
      <div class="card-body">
        <h3 style="margin-bottom: 4px; font-size: 18px;">${item.name}</h3>
        <div class="price" style="font-size: 16px; margin-bottom: 16px;">₹${item.price}</div>
        <button class="add-btn" ${!item.available ? 'disabled' : ''} style="border-radius: 10px; font-weight: 600;">
          ${item.available ? '+ Add to Cart' : 'Unavailable'}
        </button>
      </div>
    `;
    card.querySelector('.add-btn').addEventListener('click', () => addToCart(item));
    grid.appendChild(card);
  });
}

function addToCart(item) {
  const existing = cart.find(c => c.name === item.name);
  if (existing) existing.qty++;
  else cart.push({ name: item.name, price: item.price, qty: 1 });
  
  localStorage.setItem('cart', JSON.stringify(cart));
  showToast(`${item.name} added to cart!`);
  updateFloatingCart();

  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const cartLink = document.getElementById('navCartLink');
  if (cartLink) cartLink.innerText = `Cart 🛒 (${cartCount})`;
}

function updateFloatingCart() {
  const floatingCart = document.getElementById('floatingCart');
  const countEl = document.getElementById('cartItemCount');
  const totalEl = document.getElementById('cartTotalPrice');

  if (!floatingCart) return;

  if (cart.length > 0) {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    countEl.innerText = totalItems;
    totalEl.innerText = `₹${totalPrice}`;
    floatingCart.classList.add('show');
  } else {
    floatingCart.classList.remove('show');
  }
}

function showToast(message) {
  const existingToast = document.getElementById('custom-toast');
  if (existingToast) existingToast.remove();

  const toast = document.createElement('div');
  toast.id = 'custom-toast';
  toast.innerText = message;
  toast.style.position = 'fixed';
  toast.style.bottom = '100px';
  toast.style.right = '30px';
  toast.style.background = 'linear-gradient(135deg, #f97316, #ea580c)';
  toast.style.color = 'white';
  toast.style.padding = '16px 24px';
  toast.style.borderRadius = '12px';
  toast.style.fontWeight = '600';
  toast.style.fontFamily = "'Inter', sans-serif";
  toast.style.boxShadow = '0 10px 30px rgba(249, 115, 22, 0.4)';
  toast.style.zIndex = '1000';
  toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(20px)';

  document.body.appendChild(toast);
  setTimeout(() => { 
    toast.style.opacity = '1'; 
    toast.style.transform = 'translateY(0)';
  }, 10);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

loadMenu();