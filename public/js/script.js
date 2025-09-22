// js/script.js
// Demo "Apply" behavior: disable button, persist applied job IDs to localStorage,
// show a small toast, and keep state across page reloads.

// Helper: mark a button as applied (UI + accessibility)
function markAppliedButton(btn) {
  btn.disabled = true;
  btn.setAttribute('aria-pressed', 'true');
  btn.textContent = 'Applied';
  btn.classList.add('applied'); // CSS hook if you want styling
}

// Small toast message (non-blocking feedback)
function showToast(message, ms = 2200) {
  const t = document.createElement('div');
  t.className = 'portal-toast';
  t.textContent = message;
   t.setAttribute('role', 'status');
    t.setAttribute('aria-live', 'polite');
  document.body.appendChild(t);
  // allow CSS transition
  requestAnimationFrame(() => t.classList.add('visible'));
  setTimeout(() => {
    t.classList.remove('visible');
    setTimeout(() => t.remove(), 300);
  }, ms);
}

// Restore applied state from localStorage when page loads
document.addEventListener('DOMContentLoaded', () => {
  const raw = localStorage.getItem('appliedJobs');
  let applied = [];
  try {
    applied = raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Invalid appliedJobs in localStorage — clearing it.', err);
    localStorage.removeItem('appliedJobs');
    applied = [];
  }

  applied.forEach(jobId => {
    const btn = document.querySelector(`button.apply-btn[data-job-id="${jobId}"]`);
    if (btn) markAppliedButton(btn);
  });
});

// Event delegation: listen for clicks on any "apply" button
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button.apply-btn');
  if (!btn) return;                 // not an Apply button
  if (btn.disabled) return;         // already applied / in progress

  const jobId = btn.dataset.jobId;
  if (!jobId) {
    console.warn('apply-btn clicked but no data-job-id present.');
    return;
  }

  // immediate UX feedback
  btn.disabled = true;
  btn.textContent = 'Applying...';

  // simulate async API call (replace with fetch(...) to a real backend)
  setTimeout(() => {
    // mark final applied state
    markAppliedButton(btn);

    // persist in localStorage (array of jobId strings)
    const raw = localStorage.getItem('appliedJobs');
    const list = raw ? JSON.parse(raw) : [];
    if (!list.includes(jobId)) {
      list.push(jobId);
      localStorage.setItem('appliedJobs', JSON.stringify(list));
    }

    // show friendly non-blocking feedback
    showToast(`Application recorded for job #${jobId}`);
  }, 700); // 700ms fake latency
});
