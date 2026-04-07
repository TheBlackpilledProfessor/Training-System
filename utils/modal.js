// Custom Modal System

const overlay = document.getElementById('modalOverlay');
const header = document.getElementById('modalHeader');
const content = document.getElementById('modalContent');
const actions = document.getElementById('modalActions');

let currentResolve = null;

function showModal() {
  overlay.classList.add('show');
}

function hideModal() {
  overlay.classList.remove('show');
  if (currentResolve) {
    currentResolve(null);
    currentResolve = null;
  }
}

// Close on overlay click
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) {
    hideModal();
  }
});

// Escape key closes modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && overlay.classList.contains('show')) {
    hideModal();
  }
});

export function alert(message, title = 'ALERT') {
  return new Promise((resolve) => {
    currentResolve = resolve;
    header.textContent = title;
    content.innerHTML = `<div>${message}</div>`;
    actions.innerHTML = `
      <button class="modal-btn primary" id="modalOkBtn">OK</button>
    `;
    
    document.getElementById('modalOkBtn').addEventListener('click', () => {
      hideModal();
      resolve(true);
    });
    
    showModal();
  });
}

export function confirm(message, title = 'CONFIRM') {
  return new Promise((resolve) => {
    currentResolve = resolve;
    header.textContent = title;
    content.innerHTML = `<div>${message}</div>`;
    actions.innerHTML = `
      <button class="modal-btn" id="modalCancelBtn">CANCEL</button>
      <button class="modal-btn primary" id="modalConfirmBtn">CONFIRM</button>
    `;
    
    document.getElementById('modalCancelBtn').addEventListener('click', () => {
      hideModal();
      resolve(false);
    });
    
    document.getElementById('modalConfirmBtn').addEventListener('click', () => {
      hideModal();
      resolve(true);
    });
    
    showModal();
  });
}

export function prompt(message, title = 'INPUT', defaultValue = '') {
  return new Promise((resolve) => {
    currentResolve = resolve;
    header.textContent = title;
    content.innerHTML = `
      <div>${message}</div>
      <input type="text" class="modal-input" id="modalInput" value="${defaultValue}" />
    `;
    actions.innerHTML = `
      <button class="modal-btn" id="modalCancelBtn">CANCEL</button>
      <button class="modal-btn primary" id="modalSubmitBtn">SUBMIT</button>
    `;
    
    const input = document.getElementById('modalInput');
    
    // Auto-focus input
    setTimeout(() => input.focus(), 100);
    
    // Submit on Enter key
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        hideModal();
        resolve(input.value);
      }
    });
    
    document.getElementById('modalCancelBtn').addEventListener('click', () => {
      hideModal();
      resolve(null);
    });
    
    document.getElementById('modalSubmitBtn').addEventListener('click', () => {
      hideModal();
      resolve(input.value);
    });
    
    showModal();
  });
}

export function custom(title, contentHTML, buttons) {
  return new Promise((resolve) => {
    currentResolve = resolve;
    header.textContent = title;
    content.innerHTML = contentHTML;
    
    const buttonsHTML = buttons.map((btn, index) => 
      `<button class="modal-btn ${btn.primary ? 'primary' : ''}" data-index="${index}">${btn.text}</button>`
    ).join('');
    
    actions.innerHTML = buttonsHTML;
    
    actions.querySelectorAll('.modal-btn').forEach((btn, index) => {
      btn.addEventListener('click', () => {
        hideModal();
        resolve(buttons[index].value);
      });
    });
    
    showModal();
  });
}