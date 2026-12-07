const form = document.getElementById('commissionForm');
const feedback = document.getElementById('feedback');
const deadlineInput = document.getElementById('deadline');

const today = new Date();
const minDate = new Date(today);
minDate.setDate(today.getDate() + 7);
deadlineInput.min = minDate.toISOString().slice(0, 10);

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('clientName').value.trim();
  const email = document.getElementById('clientEmail').value.trim();
  const type = document.getElementById('commissionType').value;
  const style = document.querySelector('input[name="artStyle"]:checked');
  const desc = document.getElementById('description').value.trim();
  const deadline = document.getElementById('deadline').value;

  if (!name || !email || !type || !style || !desc || !deadline) {
    feedback.innerHTML = '<div class="msg-error">Please fill in all required fields before submitting.</div>';
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    feedback.innerHTML = '<div class="msg-error">That email doesn\'t look right, please double check it.</div>';
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  if (desc.length < 20) {
    feedback.innerHTML = '<div class="msg-error">Description is too short! Please add at least 20 characters.</div>';
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  const chosenDate = new Date(deadline);
  const diff = (chosenDate - today) / (1000 * 60 * 60 * 24);

  if (diff < 7) {
    feedback.innerHTML = '<div class="msg-error">Deadline must be at least 7 days from today!</div>';
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  const niceDate = chosenDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  feedback.innerHTML = `
    <div class="msg-success">
      <h2>Request Received!</h2>
      <p>Thanks, <span>${name}</span>! Your commission request has been noted.</p>
      <p>Commission type: <span>${type}</span></p>
      <p>Art style: <span>${style.value}</span></p>
      <p>Preferred deadline: <span>${niceDate}</span></p>
      <p>A confirmation will be sent to <span>${email}</span> soon.</p>
      <p>Your description: "${desc}"</p>
    </div>
  `;
  feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  form.reset();
  deadlineInput.min = minDate.toISOString().slice(0, 10);
});

const starBg = document.getElementById('star-bg');
const stars = ['✦', '✧', '★', '✵', '✸'];

for (let i = 0; i < 30; i++) {
  const star = document.createElement('span');
  star.classList.add('bg-star');
  star.textContent = stars[Math.floor(Math.random() * stars.length)];
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.fontSize = (Math.random() * 24 + 16) + 'px';
  star.style.opacity = (Math.random() * 0.25 + 0.08).toFixed(2);
  starBg.appendChild(star);
}
