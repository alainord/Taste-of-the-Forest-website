document.addEventListener('DOMContentLoaded', () => {
  // If a "learn_more" button exists on the page, send user to ticket page for the workshop
  const learnBtn = document.getElementById('learn_more');
  if (learnBtn) {
    learnBtn.addEventListener('click', () => {
      // Redirect to ticket page with event and price prefilled
      window.location.href = 'ticket.html?event=workshop&price=10';
    });
  }

  // Ticket page behaviour: populate event & price and handle purchase
  const eventNameEl = document.getElementById('event-name');
  if (eventNameEl) {
    const params = new URLSearchParams(window.location.search);
    const eventParam = params.get('event') || 'workshop';
    const priceParam = params.get('price') || '10';

    // Friendly labels
    const labels = {
      workshop: 'Baking Workshop'
    };

    const friendlyName = labels[eventParam] || (eventParam.charAt(0).toUpperCase() + eventParam.slice(1));
    eventNameEl.textContent = friendlyName;

    const priceEl = document.getElementById('event-price');
    if (priceEl) priceEl.textContent = `€${priceParam}`;

    // Purchase flow
    const purchaseBtn = document.getElementById('purchase-btn');
    const emailInput = document.getElementById('ticket-email');
    const purchaseForm = document.getElementById('purchase-form');
    if (purchaseBtn && emailInput && purchaseForm) {
      purchaseBtn.addEventListener('click', () => {
        const email = emailInput.value.trim();
        if (!email) {
          alert('Please enter your email so we can send the ticket.');
          emailInput.focus();
          return;
        }

        // Simulate a brief processing action then show confirmation
        purchaseBtn.disabled = true;
        purchaseBtn.textContent = 'Processing...';
        setTimeout(() => {
          purchaseForm.innerHTML = `<p>Thank you — your ticket for <strong>${friendlyName}</strong> (price: <strong>€${priceParam}</strong>) has been booked. A confirmation was sent to <strong>${email}</strong>.</p>`;
        }, 900);
      });
    }
  }
});
