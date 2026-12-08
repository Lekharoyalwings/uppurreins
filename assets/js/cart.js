// UP Purreins - Shopping Cart & Order Inquiry Engine (INR)

class CartManager {
  constructor() {
    this.items = this.loadCart();
    this.coupon = this.loadCoupon();
    this.customer = this.loadCustomer();
    this.pincode = this.loadPincode();
    this.shippingStatus = this.loadShippingStatus();
    this.freeDeliveryThreshold = 15000;
    this.initUI();
  }

  loadPincode() {
    try {
      return localStorage.getItem('purreins_pincode') || (this.customer && this.customer.pincode) || '';
    } catch (e) {
      return '';
    }
  }

  savePincode(pin) {
    try {
      this.pincode = pin;
      localStorage.setItem('purreins_pincode', pin);
      if (this.customer) {
        this.customer.pincode = pin;
        this.saveCustomer({ pincode: pin });
      }
    } catch (e) {}
  }

  loadShippingStatus() {
    try {
      const saved = localStorage.getItem('purreins_shipping');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  }

  saveShippingStatus(status) {
    try {
      this.shippingStatus = status;
      localStorage.setItem('purreins_shipping', JSON.stringify(status));
    } catch (e) {}
  }

  checkShipping(pinInput) {
    const pin = (pinInput !== undefined ? pinInput : (this.pincode || '')).toString().trim();
    if (!pin) {
      this.showToast('Please enter a delivery pincode');
      return;
    }

    this.savePincode(pin);
    const subtotal = this.getSubtotal();
    const isDe = window.currentLang === 'de';

    let fee = 0;
    let feeEUR = 0;
    let isFree = false;
    let message = '';
    let region = '';

    if (subtotal >= this.freeDeliveryThreshold) {
      isFree = true;
      fee = 0;
      feeEUR = 0;
      message = isDe 
        ? `🎉 Qualifiziert für kostenlose Hoflieferung an PLZ ${pin}!` 
        : `🎉 Eligible for Free Farmstead Delivery to Pincode ${pin}!`;
      region = isDe ? 'Kostenlose Lieferung' : 'Free Farmstead Delivery';
    } else {
      const cleanPin = pin.replace(/\D/g, '');
      if (cleanPin.length === 6) {
        const firstDigit = cleanPin.charAt(0);
        if (firstDigit === '6') {
          fee = 70;
          feeEUR = 1.0;
          message = isDe 
            ? `Südindien Express-Hofversand (TN & KL): 70 ₹ (~1 €) • 24–48 Std.` 
            : `Tamil Nadu & Kerala Regional Farm Dispatch: INR 70 • 24–48 hrs`;
          region = 'Tamil Nadu & Kerala Regional';
        } else {
          fee = 120;
          feeEUR = 1.5;
          message = isDe 
            ? `Standard-Paketversand Indien: 120 ₹ (~1,50 €) • 3–5 Tage` 
            : `All-India Tracked Courier: INR 120 • 3–5 business days`;
          region = 'All-India Tracked';
        }
      } else {
        fee = 600;
        feeEUR = 15;
        message = isDe 
          ? `EU-Standardversand mit Sendungsverfolgung: 15 € • 7–10 Tage` 
          : `International / EU Tracked Air Courier: €15 (INR 600) • 7–10 days`;
        region = 'International / EU Dispatch';
      }
    }

    const status = { checked: true, pincode: pin, fee: fee, feeEUR: feeEUR, isFree: isFree, message: message, region: region };
    this.saveShippingStatus(status);
    this.showToast(isFree ? (isDe ? 'Kostenlose Lieferung!' : 'Free Delivery!') : (isDe ? `Versand berechnet: ${fee} ₹` : `Shipping calculated: INR ${fee}`));
    this.renderDrawer();
  }

  getShippingFee() {
    const subtotal = this.getSubtotal();
    if (subtotal >= this.freeDeliveryThreshold) return 0;
    if (this.shippingStatus && typeof this.shippingStatus.fee === 'number') {
      return this.shippingStatus.fee;
    }
    return 0;
  }

  getShippingFeeEUR() {
    const subtotal = this.getSubtotal();
    if (subtotal >= this.freeDeliveryThreshold) return 0;
    if (this.shippingStatus && typeof this.shippingStatus.feeEUR === 'number') {
      return this.shippingStatus.feeEUR;
    }
    return 0;
  }

  loadCart() {
    try {
      const saved = localStorage.getItem('purreins_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Could not load cart", e);
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem('purreins_cart', JSON.stringify(this.items));
      this.updateBadges();
      this.renderDrawer();
    } catch (e) {
      console.error("Could not save cart", e);
    }
  }

  loadCoupon() {
    try {
      return localStorage.getItem('purreins_coupon') || '';
    } catch (e) {
      return '';
    }
  }

  saveCoupon(code) {
    try {
      this.coupon = code;
      localStorage.setItem('purreins_coupon', code);
    } catch (e) {}
  }

  loadCustomer() {
    try {
      const saved = localStorage.getItem('purreins_customer');
      return saved ? JSON.parse(saved) : { name: '', phone: '', address: '', notes: '' };
    } catch (e) {
      return { name: '', phone: '', address: '', notes: '' };
    }
  }

  saveCustomer(customerData) {
    try {
      this.customer = { ...this.customer, ...customerData };
      localStorage.setItem('purreins_customer', JSON.stringify(this.customer));
    } catch (e) {}
  }

  addItem(productId, quantity = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = this.items.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        unit: product.unit,
        image: product.image,
        category: product.category,
        quantity: quantity
      });
    }

    this.saveCart();
    if (this.isCartPage()) {
      this.showToast(`✨ Added "${product.name}" to your basket`);
      this.openDrawer();
    } else {
      window.location.href = 'shop.html';
    }
  }

  removeItem(productId) {
    const item = this.items.find(i => i.id === productId);
    this.items = this.items.filter(i => i.id !== productId);
    this.saveCart();
    if (item) {
      this.showToast(`Removed "${item.name}" from basket`);
    }
  }

  updateQuantity(productId, delta) {
    const item = this.items.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      this.removeItem(productId);
    } else {
      this.saveCart();
    }
  }

  clearCart() {
    this.items = [];
    this.saveCart();
  }

  getTotalCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  getDiscountAmount() {
    const subtotal = this.getSubtotal();
    if (this.coupon && this.coupon.toUpperCase() === 'HARVEST10') {
      return Math.round(subtotal * 0.10);
    }
    return 0;
  }

  getFinalTotal() {
    const subtotal = this.getSubtotal();
    const discount = this.getDiscountAmount();
    const shipping = this.getShippingFee();
    return Math.max(0, subtotal - discount) + shipping;
  }

  getSubtotalEUR() {
    return this.items.reduce((sum, item) => {
      const p = (typeof PRODUCTS !== 'undefined') ? PRODUCTS.find(prod => prod.id === item.id) : null;
      const eur = (p && typeof p.priceEUR === 'number') ? p.priceEUR : (item.priceEUR || (item.price / 90));
      return sum + (eur * item.quantity);
    }, 0);
  }

  getFinalTotalEUR() {
    const subtotalEUR = this.getSubtotalEUR();
    const discount = this.coupon && this.coupon.toUpperCase() === 'HARVEST10' ? subtotalEUR * 0.10 : 0;
    const shippingEUR = this.getShippingFeeEUR();
    return Math.max(0, subtotalEUR - discount) + shippingEUR;
  }

  applyCouponCode(code) {
    const clean = code.trim().toUpperCase();
    if (clean === 'HARVEST10') {
      this.saveCoupon('HARVEST10');
      this.showToast('🎉 Code HARVEST10 applied! 10% discount added.');
      this.renderDrawer();
    } else if (clean === '') {
      this.saveCoupon('');
      this.renderDrawer();
    } else {
      this.showToast('⚠️ Invalid coupon code. Try HARVEST10 for 10% off.');
    }
  }

  removeCoupon() {
    this.saveCoupon('');
    this.showToast('Coupon removed.');
    this.renderDrawer();
  }

  updateBadges() {
    const count = this.getTotalCount();
    const badges = document.querySelectorAll('.cart-count-badge');
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `
      <i data-lucide="check-circle" class="w-5 h-5 text-brand-mossLight"></i>
      <span>${message}</span>
    `;
    container.appendChild(toast);
    if (window.lucide) lucide.createIcons();

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  openDrawer() {
    if (!this.isCartPage()) {
      window.location.href = 'shop.html';
      return;
    }
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    if (drawer && backdrop) {
      backdrop.classList.remove('hidden');
      setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        backdrop.classList.add('opacity-100');
        drawer.classList.remove('translate-x-full');
      }, 10);
      this.renderDrawer();
    }
  }

  closeDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    if (drawer && backdrop) {
      backdrop.classList.remove('opacity-100');
      backdrop.classList.add('opacity-0');
      drawer.classList.add('translate-x-full');
      setTimeout(() => {
        backdrop.classList.add('hidden');
      }, 300);
    }
  }

  collectCustomerFromForm() {
    const name = document.getElementById('cart-cust-name')?.value || '';
    const phone = document.getElementById('cart-cust-phone')?.value || '';
    const address = document.getElementById('cart-cust-address')?.value || '';
    const notes = document.getElementById('cart-cust-notes')?.value || '';
    const pinVal = document.getElementById('cart-pincode-input')?.value || this.pincode || '';
    this.saveCustomer({ name, phone, address, notes, pincode: pinVal });
    if (pinVal && pinVal !== this.pincode) {
      this.savePincode(pinVal);
    }
  }

  renderDrawer() {
    const list = document.getElementById('cart-items-list');
    const emptyState = document.getElementById('cart-empty-state');
    const footer = document.getElementById('cart-footer');
    const subtotalEl = document.getElementById('cart-subtotal-amount');
    const discountRow = document.getElementById('cart-discount-row');
    const discountEl = document.getElementById('cart-discount-amount');
    const totalEl = document.getElementById('cart-final-total-amount');
    const freeDeliveryBanner = document.getElementById('cart-free-delivery-banner');

    if (!list) return;

    if (this.items.length === 0) {
      if (list) list.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      if (footer) footer.classList.add('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');
    if (footer) footer.classList.remove('hidden');

    const subtotal = this.getSubtotal();
    const subtotalEUR = this.getSubtotalEUR();
    const discount = this.getDiscountAmount();
    const discountEUR = subtotalEUR * (discount > 0 ? 0.10 : 0);
    const finalTotal = this.getFinalTotal();
    const finalTotalEUR = this.getFinalTotalEUR();

    if (subtotalEl) {
      subtotalEl.textContent = (typeof window.formatPrice === 'function') 
        ? window.formatPrice(subtotal, subtotalEUR) 
        : `INR ${subtotal.toLocaleString('en-IN')}`;
    }
    
    if (discountRow && discountEl) {
      if (discount > 0) {
        discountRow.classList.remove('hidden');
        const formattedDiscount = (typeof window.formatPrice === 'function')
          ? window.formatPrice(discount, discountEUR)
          : `INR ${discount.toLocaleString('en-IN')}`;
        discountEl.textContent = `-${formattedDiscount} (${this.coupon})`;
      } else {
        discountRow.classList.add('hidden');
      }
    }

    if (totalEl) {
      totalEl.textContent = (typeof window.formatPrice === 'function')
        ? window.formatPrice(finalTotal, finalTotalEUR)
        : `INR ${finalTotal.toLocaleString('en-IN')}`;
    }

    // Shipping & Pincode Status
    const shippingRow = document.getElementById('cart-shipping-row');
    const shippingAmountEl = document.getElementById('cart-shipping-amount');
    const shippingPinTag = document.getElementById('cart-shipping-pincode-tag');
    const pinInput = document.getElementById('cart-pincode-input');
    const pinResultMsg = document.getElementById('cart-shipping-result-msg');
    const pinBadge = document.getElementById('cart-pincode-status-badge');

    if (pinInput && this.pincode) {
      pinInput.value = this.pincode;
    }

    const shippingFee = this.getShippingFee();
    const shippingFeeEUR = this.getShippingFeeEUR();
    const isDe = window.currentLang === 'de';

    // Free delivery progress
    if (freeDeliveryBanner) {
      if (subtotal >= this.freeDeliveryThreshold) {
        freeDeliveryBanner.innerHTML = `
          <div class="bg-brand-forest/30 border border-brand-mossLight/30 px-3 py-2 rounded-sm text-xs text-[#e2c9a5] flex items-center gap-2">
            <i data-lucide="sparkles" class="w-4 h-4 text-brand-gold flex-shrink-0"></i>
            <span><strong>${isDe ? 'Qualifiziert!' : 'Qualified!'}</strong> ${isDe ? 'Kostenlose Hoflieferung freigeschaltet.' : 'Free Farmstead Delivery unlocked for orders above INR 15,000.'}</span>
          </div>
        `;
      } else {
        const remainingVal = this.freeDeliveryThreshold - subtotal;
        const remainingFormatted = (typeof window.formatPrice === 'function')
          ? window.formatPrice(remainingVal, remainingVal / 90)
          : `INR ${remainingVal.toLocaleString('en-IN')}`;
        const thresholdText = isDe ? 'Ab 165 € Bestellwert' : 'Threshold INR 15,000';
        const addMoreText = isDe ? `Noch <strong class="text-brand-gold">${remainingFormatted}</strong> für kostenlose Lieferung` : `Add <strong class="text-brand-gold">${remainingFormatted}</strong> more for Free Delivery`;
        freeDeliveryBanner.innerHTML = `
          <div class="bg-white/5 border border-white/10 px-3 py-2 rounded-sm text-xs text-[#cbb89d] flex items-center justify-between gap-2">
            <span>${addMoreText}</span>
            <span class="text-[10px] text-brand-mossLight font-semibold uppercase tracking-wider">${thresholdText}</span>
          </div>
        `;
      }
    }

    if (this.shippingStatus && this.shippingStatus.checked) {
      if (pinResultMsg) {
        pinResultMsg.classList.remove('hidden');
        pinResultMsg.innerHTML = `<span class="flex items-center gap-1.5"><i data-lucide="check" class="w-3.5 h-3.5 text-brand-mossLight"></i> ${this.shippingStatus.message}</span>`;
      }
      if (pinBadge) {
        pinBadge.textContent = this.shippingStatus.region || (this.shippingStatus.isFree ? (isDe ? 'Kostenlos' : 'Free') : `+₹${shippingFee}`);
      }
      if (shippingPinTag) {
        shippingPinTag.textContent = `(${this.pincode})`;
      }
      if (shippingAmountEl) {
        if (this.shippingStatus.isFree || shippingFee === 0) {
          shippingAmountEl.innerHTML = `<span class="text-brand-mossLight font-bold uppercase tracking-wider text-xs">${isDe ? 'Kostenlos' : 'FREE'}</span>`;
        } else {
          shippingAmountEl.textContent = (typeof window.formatPrice === 'function')
            ? window.formatPrice(shippingFee, shippingFeeEUR)
            : `INR ${shippingFee.toLocaleString('en-IN')}`;
        }
      }
    } else {
      if (subtotal >= this.freeDeliveryThreshold) {
        if (shippingAmountEl) {
          shippingAmountEl.innerHTML = `<span class="text-brand-mossLight font-bold uppercase tracking-wider text-xs">${isDe ? 'Kostenlos' : 'FREE'}</span>`;
        }
        if (pinBadge) {
          pinBadge.textContent = isDe ? 'Kostenlose Lieferung' : 'Free Delivery';
        }
      } else {
        if (shippingAmountEl) {
          shippingAmountEl.innerHTML = `<span class="text-xs text-[#cbb89d]/60 italic font-normal">${isDe ? 'PLZ oben prüfen' : 'Enter pincode above'}</span>`;
        }
        if (pinResultMsg) {
          pinResultMsg.classList.add('hidden');
        }
        if (pinBadge) {
          pinBadge.textContent = '';
        }
      }
      if (shippingPinTag) {
        shippingPinTag.textContent = this.pincode ? `(${this.pincode})` : '';
      }
    }

    list.innerHTML = this.items.map(item => {
      const p = (typeof PRODUCTS !== 'undefined') ? PRODUCTS.find(prod => prod.id === item.id) : null;
      const itemName = (p && typeof window.getLocalized === 'function') ? window.getLocalized(p, 'name') : item.name;
      const itemUnit = (p && typeof window.getLocalized === 'function') ? window.getLocalized(p, 'unit') : item.unit;
      const itemPriceFormatted = (typeof window.formatPrice === 'function') ? window.formatPrice(item.price, p) : `INR ${item.price.toLocaleString('en-IN')}`;
      const itemTotalEUR = (p && typeof p.priceEUR === 'number') ? (p.priceEUR * item.quantity) : ((item.price / 90) * item.quantity);
      const itemTotalFormatted = (typeof window.formatPrice === 'function') ? window.formatPrice(item.price * item.quantity, itemTotalEUR) : `INR ${(item.price * item.quantity).toLocaleString('en-IN')}`;
      const removeText = window.currentLang === 'de' ? 'Entfernen' : 'Remove';

      return `
        <div class="flex items-center gap-3 py-3 border-b border-white/10">
          <img src="${item.image}" alt="${itemName}" class="w-16 h-16 object-cover rounded-sm border border-white/15" />
          <div class="flex-1 min-w-0">
            <h4 class="font-medium text-sm text-[#e2c9a5] truncate">${itemName}</h4>
            <p class="text-xs text-[#cbb89d]/70">${itemUnit} • ${itemPriceFormatted}</p>
            <div class="flex items-center gap-2 mt-2">
              <div class="flex items-center border border-white/15 rounded-sm bg-black/60 overflow-hidden">
                <button onclick="window.cart.updateQuantity('${item.id}', -1)" class="w-7 h-7 flex items-center justify-center hover:bg-white/10 text-[#e2c9a5] font-bold transition text-xs">-</button>
                <span class="px-2 text-xs font-semibold text-[#e2c9a5]">${item.quantity}</span>
                <button onclick="window.cart.updateQuantity('${item.id}', 1)" class="w-7 h-7 flex items-center justify-center hover:bg-white/10 text-[#e2c9a5] font-bold transition text-xs">+</button>
              </div>
              <button onclick="window.cart.removeItem('${item.id}')" class="text-xs text-rose-400 hover:text-rose-300 transition underline ml-2">${removeText}</button>
            </div>
          </div>
          <div class="text-right">
            <span class="font-semibold text-brand-gold text-sm">${itemTotalFormatted}</span>
          </div>
        </div>
      `;
    }).join('');

    if (window.lucide) lucide.createIcons();
  }

  checkoutWhatsApp() {
    if (this.items.length === 0) return;
    this.collectCustomerFromForm();

    const isDe = window.currentLang === 'de';
    const subtotal = this.getSubtotal();
    const subtotalEUR = this.getSubtotalEUR();
    const discount = this.getDiscountAmount();
    const discountEUR = subtotalEUR * (discount > 0 ? 0.10 : 0);
    const finalTotal = this.getFinalTotal();
    const finalTotalEUR = this.getFinalTotalEUR();
    const cust = this.customer;

    const currencyLabel = isDe ? 'EUR (€)' : 'INR (₹)';
    let message = isDe ? `🌿 *Neue Vorbestellung - ${BRAND_CONFIG.companyName}*\n` : `🌿 *New Order Dispatch - ${BRAND_CONFIG.companyName}*\n`;
    message += `----------------------------------------\n`;
    this.items.forEach((item, index) => {
      const p = (typeof PRODUCTS !== 'undefined') ? PRODUCTS.find(prod => prod.id === item.id) : null;
      const itemName = (p && typeof window.getLocalized === 'function') ? window.getLocalized(p, 'name') : item.name;
      const itemUnit = (p && typeof window.getLocalized === 'function') ? window.getLocalized(p, 'unit') : item.unit;
      const itemPriceFormatted = (typeof window.formatPrice === 'function') ? window.formatPrice(item.price, p) : `INR ${item.price.toLocaleString('en-IN')}`;
      const itemTotalEUR = (p && typeof p.priceEUR === 'number') ? (p.priceEUR * item.quantity) : ((item.price / 90) * item.quantity);
      const itemTotalFormatted = (typeof window.formatPrice === 'function') ? window.formatPrice(item.price * item.quantity, itemTotalEUR) : `INR ${(item.price * item.quantity).toLocaleString('en-IN')}`;
      message += `${index + 1}. *${itemName}* (${itemUnit})\n`;
      message += `   Menge/Qty: ${item.quantity} × ${itemPriceFormatted} = ${itemTotalFormatted}\n`;
    });
    message += `----------------------------------------\n`;
    message += isDe ? `*Zwischensumme:* ${window.formatPrice(subtotal, subtotalEUR)}\n` : `*Subtotal:* INR ${subtotal.toLocaleString('en-IN')}\n`;
    if (discount > 0) {
      message += isDe ? `*Rabatt (${this.coupon}):* -${window.formatPrice(discount, discountEUR)}\n` : `*Discount (${this.coupon}):* -INR ${discount.toLocaleString('en-IN')}\n`;
    }
    const shippingFee = this.getShippingFee();
    const shippingFeeEUR = this.getShippingFeeEUR();
    if (shippingFee > 0) {
      message += isDe 
        ? `*Versand (${this.pincode || 'PLZ'}):* ${window.formatPrice(shippingFee, shippingFeeEUR)}\n` 
        : `*Shipping Charges (${this.pincode || 'PIN'}):* INR ${shippingFee.toLocaleString('en-IN')}\n`;
    } else if (subtotal >= this.freeDeliveryThreshold) {
      message += isDe 
        ? `*Versand (${this.pincode || 'Inklusive'}):* KOSTENLOS\n` 
        : `*Shipping Charges (${this.pincode || 'Free'}):* FREE (Order > INR 15,000)\n`;
    }
    message += isDe ? `*Gesamtbetrag:* ${window.formatPrice(finalTotal, finalTotalEUR)}\n` : `*Total Order Value:* INR ${finalTotal.toLocaleString('en-IN')}\n`;
    message += `----------------------------------------\n`;
    message += isDe ? `📦 *Liefer- & Kontaktdaten:*\n` : `📦 *Delivery & Customer Details:*\n`;
    message += `• *Name:* ${cust.name || (isDe ? 'Nicht angegeben' : 'Not specified')}\n`;
    message += `• *Telefon / WhatsApp:* ${cust.phone || (isDe ? 'Nicht angegeben' : 'Not specified')}\n`;
    message += `• *Liefer-PLZ / Pincode:* ${this.pincode || 'N/A'}\n`;
    message += `• *Lieferadresse:* ${cust.address || (isDe ? 'Hofabholung / Nach Rücksprache' : 'Standard Farmstead Collection / To Confirm')}\n`;
    message += isDe 
      ? `\nHallo! Ich möchte diese Vorbestellung in ${currencyLabel} bei ${BRAND_CONFIG.companyName} bestätigen. Bitte teilen Sie mir die Banküberweisungsdetails mit. Vielen Dank!`
      : `\nHello! I would like to confirm this order in ${currencyLabel} with ${BRAND_CONFIG.companyName}. Please share the bank transfer / payment details and harvest schedule. Thank you!`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encoded}`;
    window.open(whatsappUrl, '_blank');
  }

  checkoutEmail() {
    if (this.items.length === 0) return;
    this.collectCustomerFromForm();

    const subtotal = this.getSubtotal();
    const discount = this.getDiscountAmount();
    const finalTotal = this.getFinalTotal();
    const cust = this.customer;

    let subject = `Order Inquiry from ${BRAND_CONFIG.brandName} Website (${cust.name || 'New Customer'})`;
    let body = `Hello ${BRAND_CONFIG.companyName} Farm Team,\n\nI would like to place the following order in INR:\n\n`;
    this.items.forEach((item, index) => {
      body += `${index + 1}. ${item.name} (${item.unit}) - Qty: ${item.quantity} - INR ${(item.quantity * item.price).toLocaleString('en-IN')}\n`;
    });
    body += `\nSubtotal: INR ${subtotal.toLocaleString('en-IN')}\n`;
    if (discount > 0) {
      body += `Discount (${this.coupon}): -INR ${discount.toLocaleString('en-IN')}\n`;
    }
    const shippingFee = this.getShippingFee();
    if (shippingFee > 0) {
      body += `Shipping Charges (${this.pincode || 'PIN'}): INR ${shippingFee.toLocaleString('en-IN')}\n`;
    } else if (subtotal >= this.freeDeliveryThreshold) {
      body += `Shipping Charges (${this.pincode || 'Free'}): FREE (Order > INR 15,000)\n`;
    }
    body += `Total Order Value: INR ${finalTotal.toLocaleString('en-IN')}\n\n`;
    body += `Customer Details:\n`;
    body += `Name: ${cust.name || 'N/A'}\n`;
    body += `Phone: ${cust.phone || 'N/A'}\n`;
    body += `Pincode: ${this.pincode || 'N/A'}\n`;
    body += `Address: ${cust.address || 'N/A'}\n`;
    if (cust.notes) body += `Notes: ${cust.notes}\n`;
    body += `\nPlease confirm availability and dispatch schedule. Thank you!`;

    const mailtoUrl = `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  }

  openPaymentModal() {
    if (this.items.length === 0) {
      this.showToast('Please add items to your basket first');
      return;
    }
    this.collectCustomerFromForm();
    const finalTotal = this.getFinalTotal();
    const bank = (typeof BRAND_CONFIG !== 'undefined' && BRAND_CONFIG.bankDetails) ? BRAND_CONFIG.bankDetails : {
      accountName: 'Purreins Frequency',
      accountNumber: 'Please contact for account number',
      bankName: 'Direct Bank Transfer',
      ifscCode: 'Please contact for IFSC',
      branch: 'Ernakulam',
      accountType: 'Current Account',
      paymentLink: ''
    };

    let modal = document.getElementById('cart-payment-modal');
    if (!modal) {
      const modalHTML = `
        <div id="cart-payment-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md hidden opacity-0 transition-opacity">
          <div class="bg-[#121212] border border-white/15 rounded-sm max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <button onclick="window.cart.closePaymentModal()" class="absolute top-4 right-4 p-2 text-[#cbb89d]/60 hover:text-[#e2c9a5] rounded-sm hover:bg-white/5 transition">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>

            <div class="flex items-center gap-3 mb-4">
              <div class="w-11 h-11 rounded-sm bg-brand-gold/15 text-brand-gold border border-brand-gold/30 flex items-center justify-center shrink-0">
                <i data-lucide="building-2" class="w-5 h-5"></i>
              </div>
              <div>
                <h3 class="font-serif text-xl font-bold text-[#e2c9a5]">Direct Bank Transfer</h3>
                <p class="text-xs text-[#cbb89d]/75">Transfer directly to our farmstead bank account.</p>
              </div>
            </div>

            <!-- Order Total & Pre-Order Badge -->
            <div class="bg-black/60 p-3.5 rounded-sm border border-white/10 mb-4 space-y-1">
              <span class="text-[11px] uppercase tracking-wider text-brand-mossLight font-semibold block">✦ Pre-Order Allocation (Ships Next Month)</span>
              <div class="flex items-baseline justify-between pt-1">
                <span class="text-xs text-[#cbb89d]">${window.currentLang === 'de' ? 'Zu zahlender Betrag:' : 'Payable Amount:'}</span>
                <span class="text-2xl font-serif font-bold text-brand-gold" id="bank-modal-amount">${(typeof window.formatPrice === 'function') ? window.formatPrice(finalTotal, this.getFinalTotalEUR()) : `INR ${finalTotal.toLocaleString('en-IN')}`}</span>
              </div>
            </div>

            <!-- Bank Details Cards -->
            <div class="space-y-2.5 mb-4 text-xs">
              <!-- Beneficiary / Account Name -->
              <div class="flex items-center justify-between gap-2 bg-black/60 border border-white/10 px-3 py-2 rounded-sm">
                <div>
                  <span class="text-[10px] text-[#cbb89d]/60 block uppercase tracking-wider">Account Name</span>
                  <span class="text-[#e2c9a5] font-medium" id="bank-acc-name">${bank.accountName}</span>
                </div>
                <button onclick="window.cart.copyBankField(document.getElementById('bank-acc-name').textContent, 'Account Name')" class="px-2.5 py-1 rounded-sm bg-white/10 hover:bg-white/20 text-[#e2c9a5] text-[11px] font-medium flex items-center gap-1 transition shrink-0">
                  <i data-lucide="copy" class="w-3 h-3"></i><span>Copy</span>
                </button>
              </div>

              <!-- Account Number -->
              <div class="flex items-center justify-between gap-2 bg-black/60 border border-white/10 px-3 py-2 rounded-sm">
                <div>
                  <span class="text-[10px] text-[#cbb89d]/60 block uppercase tracking-wider">Account Number</span>
                  <span class="font-mono text-brand-gold font-bold tracking-wider text-sm" id="bank-acc-no">${bank.accountNumber}</span>
                </div>
                <button onclick="window.cart.copyBankField(document.getElementById('bank-acc-no').textContent, 'Account Number')" class="px-2.5 py-1 rounded-sm bg-white/10 hover:bg-white/20 text-[#e2c9a5] text-[11px] font-medium flex items-center gap-1 transition shrink-0">
                  <i data-lucide="copy" class="w-3 h-3"></i><span>Copy</span>
                </button>
              </div>

              <!-- Bank & Branch -->
              <div class="grid grid-cols-2 gap-2">
                <div class="bg-black/60 border border-white/10 px-3 py-2 rounded-sm">
                  <span class="text-[10px] text-[#cbb89d]/60 block uppercase tracking-wider">Bank Name</span>
                  <span class="text-[#e2c9a5] font-medium block truncate" id="bank-name-display">${bank.bankName}</span>
                </div>
                <div class="bg-black/60 border border-white/10 px-3 py-2 rounded-sm">
                  <span class="text-[10px] text-[#cbb89d]/60 block uppercase tracking-wider">IFSC Code</span>
                  <div class="flex items-center justify-between">
                    <span class="font-mono text-brand-gold font-bold text-xs" id="bank-ifsc-display">${bank.ifscCode}</span>
                    <button onclick="window.cart.copyBankField(document.getElementById('bank-ifsc-display').textContent, 'IFSC Code')" class="text-[#e2c9a5]/70 hover:text-[#e2c9a5] transition">
                      <i data-lucide="copy" class="w-3 h-3"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Optional Direct Payment Link Button -->
            <div id="bank-payment-link-container" class="${bank.paymentLink ? '' : 'hidden'} mb-4">
              <a id="bank-payment-link-btn" href="${bank.paymentLink || '#'}" target="_blank" rel="noopener" class="w-full bg-brand-gold hover:bg-[#c49b55] text-black font-semibold py-2.5 px-4 rounded-sm flex items-center justify-center gap-2 text-xs transition">
                <i data-lucide="external-link" class="w-4 h-4"></i>
                <span>Open Direct Payment Link</span>
              </a>
            </div>

            <!-- WhatsApp UTR / Transfer Confirmation -->
            <div class="space-y-2 pt-2 border-t border-white/10">
              <p class="text-[11px] text-[#cbb89d]/70 leading-relaxed text-center">
                After completing the transfer, share your reference number or payment receipt on WhatsApp to confirm your allocation:
              </p>
              <button onclick="window.cart.confirmPaidWhatsApp()" class="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 px-4 rounded-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition text-xs sm:text-sm">
                <i data-lucide="message-circle" class="w-4 h-4"></i>
                <span>Confirm Transfer via WhatsApp (Share Ref / Receipt)</span>
              </button>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHTML);
      modal = document.getElementById('cart-payment-modal');
    } else {
      document.getElementById('bank-modal-amount').textContent = `INR ${finalTotal.toLocaleString('en-IN')}`;
      document.getElementById('bank-acc-name').textContent = bank.accountName;
      document.getElementById('bank-acc-no').textContent = bank.accountNumber;
      document.getElementById('bank-name-display').textContent = bank.bankName;
      document.getElementById('bank-ifsc-display').textContent = bank.ifscCode;
      const linkContainer = document.getElementById('bank-payment-link-container');
      const linkBtn = document.getElementById('bank-payment-link-btn');
      if (linkContainer && linkBtn) {
        if (bank.paymentLink) {
          linkBtn.href = bank.paymentLink;
          linkContainer.classList.remove('hidden');
        } else {
          linkContainer.classList.add('hidden');
        }
      }
    }

    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.classList.remove('opacity-0');
    }, 10);

    if (window.lucide) lucide.createIcons();
  }

  closePaymentModal() {
    const modal = document.getElementById('cart-payment-modal');
    if (modal) {
      modal.classList.add('opacity-0');
      setTimeout(() => {
        modal.classList.add('hidden');
      }, 250);
    }
  }

  copyBankField(text, fieldName) {
    if (!text || text.includes('Please contact')) {
      this.showToast(`Direct details will be confirmed with you via WhatsApp`);
      return;
    }
    navigator.clipboard.writeText(text).then(() => {
      this.showToast(`${fieldName} copied to clipboard`);
    }).catch(() => {
      this.showToast(`${fieldName}: ${text}`);
    });
  }

  confirmPaidWhatsApp() {
    this.collectCustomerFromForm();
    const finalTotal = this.getFinalTotal();
    const cust = this.customer;

    let message = `🌿 *Pre-Order Bank Transfer Notice - ${BRAND_CONFIG.companyName}*\n`;
    message += `----------------------------------------\n`;
    message += `*Total Amount:* INR ${finalTotal.toLocaleString('en-IN')}\n`;
    message += `*Customer Name:* ${cust.name || 'N/A'}\n`;
    message += `*Contact Phone:* ${cust.phone || 'N/A'}\n`;
    message += `*Delivery Pincode:* ${this.pincode || 'N/A'}\n`;
    message += `*Delivery Address:* ${cust.address || 'Standard Farmstead Collection'}\n`;
    if (cust.notes) message += `*Notes:* ${cust.notes}\n`;
    message += `----------------------------------------\n`;
    message += `*Reserved Pre-Order Items (Ships Next Month):*\n`;
    this.items.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (${item.unit}) × ${item.quantity}\n`;
    });
    message += `----------------------------------------\n`;
    message += `Hello! I am confirming my pre-order via direct bank transfer. I am sharing my transaction reference / receipt details here for allocation. Thank you!`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encoded}`;
    window.open(whatsappUrl, '_blank');
    this.closePaymentModal();
  }

  isCartPage() {
    const path = (window.location.pathname || '').toLowerCase();
    return path.endsWith('shop.html') || 
           path.endsWith('wholesale.html') || 
           path.includes('/shop') || 
           path.includes('/wholesale') ||
           path.endsWith('shop') ||
           path.endsWith('wholesale');
  }

  initUI() {
    if (!this.isCartPage()) {
      return;
    }
    this.injectDrawer();
    this.updateBadges();
    this.renderDrawer();
  }

  injectDrawer() {
    if (!document.getElementById('cart-drawer')) {
      const cust = this.customer;
      const drawerHTML = `
        <div id="cart-backdrop" class="fixed inset-0 cart-drawer-backdrop z-50 hidden opacity-0 transition-opacity bg-black/80 backdrop-blur-sm" onclick="window.cart.closeDrawer()"></div>
        <div id="cart-drawer" class="fixed top-0 right-0 h-full w-full max-w-md bg-[#0a0a0a] border-l border-white/10 shadow-2xl z-50 transform translate-x-full cart-drawer flex flex-col">
          <!-- Header -->
          <div class="p-4 sm:p-5 bg-black text-[#e2c9a5] flex items-center justify-between border-b border-white/10">
            <div class="flex items-center gap-2.5">
              <i data-lucide="shopping-bag" class="w-5 h-5 text-brand-mossLight"></i>
              <h3 class="font-serif text-xl font-bold tracking-wide text-[#e2c9a5]">Your Farm Basket</h3>
            </div>
            <button onclick="window.cart.closeDrawer()" class="text-[#cbb89d]/60 hover:text-[#e2c9a5] p-1 rounded-sm hover:bg-white/5 transition">
              <i data-lucide="x" class="w-6 h-6"></i>
            </button>
          </div>

          <!-- Free Delivery Banner -->
          <div id="cart-free-delivery-banner" class="p-3 bg-black/40 border-b border-white/10"></div>

          <!-- Cart Items Container -->
          <div class="flex-1 overflow-y-auto p-4 sm:p-5" id="cart-items-container">
            <!-- Pincode Shipping Checker Box -->
            <div id="cart-pincode-checker-box" class="p-3.5 bg-black/70 border border-brand-gold/30 rounded-sm mb-3 space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-semibold text-[#e2c9a5] uppercase tracking-wider flex items-center gap-1.5">
                  <i data-lucide="map-pin" class="w-3.5 h-3.5 text-brand-gold"></i>
                  <span>Delivery Pincode &amp; Shipping</span>
                </span>
                <span id="cart-pincode-status-badge" class="text-[10px] text-brand-mossLight font-bold uppercase tracking-wider"></span>
              </div>
              <div class="flex items-center gap-2">
                <input type="text" id="cart-pincode-input" maxlength="10" placeholder="Enter Pincode (e.g. 642111)" 
                  class="flex-1 px-3 py-1.5 bg-black/90 border border-white/20 rounded-sm text-xs text-[#e2c9a5] placeholder-[#cbb89d]/40 focus:outline-none focus:border-brand-gold transition" 
                  onkeydown="if(event.key==='Enter'){window.cart.checkShipping(this.value);}" />
                <button type="button" onclick="window.cart.checkShipping(document.getElementById('cart-pincode-input').value)" 
                  class="px-3.5 py-1.5 bg-brand-gold hover:bg-[#c49b55] text-black rounded-sm text-xs font-bold transition shadow-sm">
                  Check
                </button>
              </div>
              <div id="cart-shipping-result-msg" class="text-[11px] text-[#cbb89d] bg-white/5 p-2 rounded-sm border border-white/10 hidden"></div>
            </div>

            <div id="cart-empty-state" class="py-16 text-center">
              <div class="w-16 h-16 mx-auto mb-4 bg-brand-forest/20 text-brand-mossLight rounded-full flex items-center justify-center border border-brand-forest/40">
                <i data-lucide="sprout" class="w-8 h-8"></i>
              </div>
              <h4 class="font-serif text-lg font-bold text-[#e2c9a5] mb-1">Your basket is resting</h4>
              <p class="text-[#cbb89d]/70 text-sm max-w-xs mx-auto mb-6 font-light">Explore our heirloom quilts, throws, and handcrafted coconut milk 3D soaps to fill your basket.</p>
              <a href="shop.html" class="inline-flex items-center gap-2 bg-brand-forest text-[#e2c9a5] px-5 py-2.5 rounded-sm text-sm font-medium hover:bg-brand-sage transition border border-brand-mossLight/30">
                <span>Browse Farm Shop</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
            </div>
            
            <div id="cart-items-list"></div>

            <!-- Customer & Delivery Form (Shown when items exist) -->
            <div id="cart-customer-section" class="mt-6 pt-4 border-t border-white/10">
              <h4 class="text-xs font-bold uppercase tracking-wider text-brand-gold mb-3 flex items-center gap-1.5">
                <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
                <span>Delivery & Contact Details</span>
              </h4>
              <div class="space-y-2.5 text-xs">
                <input type="text" id="cart-cust-name" value="${cust.name || ''}" placeholder="Your Full Name" class="w-full px-3 py-2 bg-black/60 border border-white/15 rounded-sm text-[#e2c9a5] placeholder-[#cbb89d]/40 focus:outline-none focus:border-brand-mossLight transition" oninput="window.cart.collectCustomerFromForm()" />
                <input type="tel" id="cart-cust-phone" value="${cust.phone || ''}" placeholder="WhatsApp / Phone Number" class="w-full px-3 py-2 bg-black/60 border border-white/15 rounded-sm text-[#e2c9a5] placeholder-[#cbb89d]/40 focus:outline-none focus:border-brand-mossLight transition" oninput="window.cart.collectCustomerFromForm()" />
                <input type="text" id="cart-cust-address" value="${cust.address || ''}" placeholder="Delivery Address / City / Pin Code" class="w-full px-3 py-2 bg-black/60 border border-white/15 rounded-sm text-[#e2c9a5] placeholder-[#cbb89d]/40 focus:outline-none focus:border-brand-mossLight transition" oninput="window.cart.collectCustomerFromForm()" />
                <input type="text" id="cart-cust-notes" value="${cust.notes || ''}" placeholder="Delivery notes (optional)" class="w-full px-3 py-2 bg-black/60 border border-white/15 rounded-sm text-[#e2c9a5] placeholder-[#cbb89d]/40 focus:outline-none focus:border-brand-mossLight transition" oninput="window.cart.collectCustomerFromForm()" />
              </div>
            </div>

          </div>

          <!-- Footer -->
          <div id="cart-footer" class="p-4 sm:p-5 bg-black border-t border-white/10 hidden">
            <div class="space-y-1.5 mb-3 text-xs">
              <div class="flex items-center justify-between text-[#cbb89d]">
                <span>Items Subtotal</span>
                <span id="cart-subtotal-amount" class="font-semibold text-[#e2c9a5]">INR 0</span>
              </div>
              <div id="cart-discount-row" class="flex items-center justify-between text-brand-mossLight hidden">
                <span>Promotional Savings</span>
                <span id="cart-discount-amount" class="font-semibold">-INR 0</span>
              </div>
              <div id="cart-shipping-row" class="flex items-center justify-between text-[#cbb89d]">
                <span class="flex items-center gap-1.5">
                  <span>Shipping Charges</span>
                  <span id="cart-shipping-pincode-tag" class="text-[10px] text-brand-gold font-mono"></span>
                </span>
                <span id="cart-shipping-amount" class="font-semibold text-[#e2c9a5]">Check Pincode Above</span>
              </div>
              <div class="flex items-center justify-between text-sm pt-2 border-t border-white/10">
                <span class="text-[#e2c9a5] font-semibold">Total</span>
                <span id="cart-final-total-amount" class="text-xl font-bold text-brand-gold font-serif">INR 0</span>
              </div>
            </div>

            <div class="flex flex-col gap-2">
              <button onclick="window.cart.openPaymentModal()" class="w-full bg-brand-gold hover:bg-[#c49b55] text-black font-semibold py-3 px-4 rounded-sm flex items-center justify-center gap-2 shadow-lg transition text-xs sm:text-sm">
                <i data-lucide="building-2" class="w-4 h-4 text-black"></i>
                <span>Direct Bank Transfer Details</span>
              </button>
              <button onclick="window.cart.checkoutWhatsApp()" class="w-full bg-brand-forest hover:bg-brand-sage text-[#e2c9a5] py-2.5 px-4 rounded-sm font-medium flex items-center justify-center gap-2 transition border border-brand-mossLight/30 text-xs">
                <i data-lucide="message-circle" class="w-4 h-4"></i>
                <span>Order / Inquire via WhatsApp</span>
              </button>
              <button onclick="window.cart.checkoutEmail()" class="w-full bg-white/5 hover:bg-white/10 text-[#cbb89d] hover:text-[#e2c9a5] py-2 px-4 rounded-sm font-medium flex items-center justify-center gap-2 transition text-xs border border-white/10">
                <i data-lucide="mail" class="w-3.5 h-3.5"></i>
                <span>Inquire via Email</span>
              </button>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', drawerHTML);
    }
  }
}

// Global instance
document.addEventListener('DOMContentLoaded', () => {
  window.cart = new CartManager();
});
