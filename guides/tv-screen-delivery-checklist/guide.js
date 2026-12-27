const checklist = document.querySelector('#checklist');
const checks = [...checklist.querySelectorAll('input[type="checkbox"]')];
const progress = document.querySelector('#progress');
const pending = document.querySelector('#pending');
const items = document.querySelector('#pending-items');

function refresh() {
  const unchecked = checks.filter(check => !check.checked);
  progress.textContent = `已完成 ${checks.length - unchecked.length} / ${checks.length} 项`;
  if (pending.hidden) return;

  const reviews = unchecked.map(check => check.dataset.review);
  if (!reviews.length) reviews.push('全部步骤已勾选。');
  items.replaceChildren(...reviews.map(review => {
    const item = document.createElement('li');
    item.textContent = review;
    return item;
  }));
}

checklist.addEventListener('change', refresh);
checklist.addEventListener('reset', () => {
  pending.hidden = true;
  requestAnimationFrame(refresh);
});
document.querySelector('#make-list').addEventListener('click', () => {
  pending.hidden = false;
  refresh();
});
document.querySelector('#print').addEventListener('click', () => window.print());
refresh();
