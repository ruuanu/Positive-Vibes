const QUOTES = [
  "Believe in yourself and all that you are.",
  "Every day is a fresh start.",
  "You are capable of amazing things.",
  "Positive thoughts attract positive outcomes.",
  "Do something today that your future self will thank you for.",
  "Small steps each day lead to big changes.",
  "You become what you practice thinking about."
];

function rand(arr){
  return arr[Math.floor(Math.random()*arr.length)];
}

const quoteTextEl = document.getElementById('quote-text');
function setRandomQuote(){
  const q = rand(QUOTES);
  quoteTextEl.textContent = `"${q}"`;
}
setRandomQuote();

document.getElementById('new-quote').addEventListener('click', () => {
  setRandomQuote();
});

document.getElementById('share-quote').addEventListener('click', async () => {
  const text = quoteTextEl.textContent;
  try {
    await navigator.clipboard.writeText(text);
    alert('Quote copied to clipboard. Share it with someone who needs a smile 😊');
  } catch (e) {
    
    const mailto = `mailto:?subject=Inspiring%20Quote&body=${encodeURIComponent(text)}`;
    window.open(mailto,'_blank');
  }
});

document.getElementById('cta-start').addEventListener('click', () => {
  const el = document.getElementById('highlights');
  if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
});

document.getElementById('challenge-btn').addEventListener('click', () => {
  alert('7-Day Positivity Challenge started! Tip: Day 1 — write down 3 things you are grateful for today.');
  
});

const form = document.getElementById('newsletter-form');
const feedback = document.getElementById('sub-feedback');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = (document.getElementById('sub-name').value || '').trim();
  const email = (document.getElementById('sub-email').value || '').trim();

  if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    feedback.style.color = 'crimson';
    feedback.textContent = 'Please enter a valid email address.';
    return;
  }

  const subs = JSON.parse(localStorage.getItem('pv_subs') || '[]');
  subs.push({name, email, date: new Date().toISOString()});
  localStorage.setItem('pv_subs', JSON.stringify(subs));

  feedback.style.color = 'green';
  feedback.textContent = 'Thanks — you are subscribed! Check your inbox for a welcome message.';
  form.reset();

});

document.getElementById('year').textContent = new Date().getFullYear();

document.querySelector('.skip-link').addEventListener('click', () => {
  document.getElementById('main').focus();
});
