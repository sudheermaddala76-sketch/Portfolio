const VITE_API_URL = (window.API_URL || 'https://sudheer-portfolio-api.onrender.com').replace(/\/$/, '');
const API = VITE_API_URL;
document.getElementById('year').textContent = new Date().getFullYear();

fetch(`${VITE_API_URL}/api/users`)
  .then(response => {
    if (!response.ok) throw new Error(`Users request failed (${response.status})`);
    return response.json();
  })
  .then(data => console.log(data))
  .catch(error => console.error('Could not load users:', error));

// nav highlight
const links = document.querySelectorAll('.nav a');
const map = new Map([...links].map(a => [a.getAttribute('href').slice(1), a]));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle('active', map.get(e.target.id) === a));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['hero', 'about', 'skills', 'education', 'projects', 'contact'].forEach(id => io.observe(document.getElementById(id)));

// projects from the server (falls back to these entries if the API is down)
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fallbackProjects = [
  {
    title: 'CareerBridge',
    subtitle: 'Smart Alumni Networking & Career Guidance Platform',
    category: 'Resume Project',
    description: 'Developed a three-tier networking platform connecting students, alumni, and organizations for mentorship, career guidance, and recruitment opportunities. Integrated an AI-powered interviewer and career guidance chatbot with role-based access management.',
    technologies: ['React.js', 'TypeScript', 'NestJS', 'Prisma ORM', 'CASL', 'AI Integration'],
    theme: 'career',
    mark: 'CB',
  },
  {
    title: 'CourseWhiz',
    subtitle: 'AI-Powered Smart Learning Platform',
    category: 'Resume Project',
    description: 'Built an AI-powered learning platform that lets students upload PDFs and generate intelligent answers, quizzes, questions, and flashcards. Integrated Generative AI, vector embeddings, and intelligent content retrieval to provide personalized learning experiences.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Generative AI', 'Vector Embeddings'],
    theme: 'learning',
    mark: 'CW',
  },
  {
    title: 'Gmail Automated Workflow',
    subtitle: 'Intelligent Email Automation System',
    category: 'Additional Project',
    description: 'Designed an automated email workflow to simplify email management by processing incoming emails, identifying relevant information, and automating repetitive email-related tasks. Aims to improve productivity, reduce manual work, and streamline communication.',
    technologies: ['Gmail', 'Workflow Automation', 'AI Integration (if implemented)'],
    theme: 'workflow',
    mark: 'G',
  },
  {
    title: 'SentinelConnect',
    subtitle: 'AI-Powered Cold Case Recognition Using Modus Operandi',
    category: 'Additional Project',
    description: 'Proposed an AI-powered investigation support system that analyzes historical crime records and identifies similarities between unsolved cases using Modus Operandi (MO) patterns. Uses Retrieval-Augmented Generation (RAG) to retrieve relevant case information and assist investigators in discovering potential connections between cold cases.',
    technologies: ['Python', 'Agentic AI', 'RAG', 'Gemini API', 'Pinecone', 'MongoDB', 'Qdrant'],
    theme: 'sentinel',
    mark: 'SC',
  },
];
const track = document.getElementById('track');
const [primaryGroup, duplicateGroup] = track.querySelectorAll('.project-group');
const projectThemes = new Set(['career', 'learning', 'workflow', 'sentinel']);

function renderProject(project, index, total) {
  const title = esc(project.title);
  const subtitle = esc(project.subtitle || '');
  const category = esc(project.category || 'Project');
  const theme = projectThemes.has(project.theme) ? project.theme : 'career';
  const mark = esc(project.mark || project.title.slice(0, 2));
  const technologies = Array.isArray(project.technologies) ? project.technologies : [];
  const technologyTags = technologies.map(technology => `<li>${esc(technology)}</li>`).join('');
  const link = /^https?:\/\//i.test(project.link || '')
    ? `<a class="project-link" href="${esc(project.link)}" target="_blank" rel="noopener">Open project <span aria-hidden="true">↗</span></a>`
    : '<span class="project-link pending">Project link coming soon</span>';

  return `
    <article class="project-card" role="group" aria-roledescription="slide" aria-label="${index + 1} of ${total}: ${title}">
      <div class="project-inner">
        <div class="project-face project-front">
          <button class="project-toggle" type="button" data-project-flip aria-pressed="false" aria-label="Show description for ${title}">
            <span class="project-cover cover-${theme}" aria-hidden="true">
              <span class="cover-mark">${mark}</span><span class="cover-title">${subtitle || title}</span>
            </span>
            <span class="project-category">${category}</span>
            <span class="project-title">${title}</span>
            ${subtitle ? `<span class="project-subtitle">${subtitle}</span>` : ''}
            <span class="flip-hint">Click to view description <span aria-hidden="true">↻</span></span>
          </button>
        </div>
        <div class="project-face project-back" aria-hidden="true" inert>
          <div class="project-back-content">
            <p class="project-category">${category}</p>
            <h3 class="project-title">${title}</h3>
            <p class="project-description">${esc(project.description || 'Project details coming soon.')}</p>
            <div class="project-tech-wrap">
              <h4>Technologies</h4>
              <ul class="project-tech">${technologyTags}</ul>
            </div>
            <div class="project-actions">
              <button class="flip-back" type="button" data-project-flip aria-label="Back to ${title} overview">← Back</button>
              ${link}
            </div>
          </div>
        </div>
      </div>
    </article>`;
}

function renderProjects(projects) {
  const cards = projects.map((project, index) => renderProject(project, index, projects.length)).join('');
  primaryGroup.innerHTML = cards;
  duplicateGroup.innerHTML = cards;
  duplicateGroup.querySelectorAll('button, a').forEach(element => { element.tabIndex = -1; });
  track.style.setProperty('--marquee-duration', `${primaryGroup.getBoundingClientRect().width / 55}s`);
}

renderProjects(fallbackProjects);

fetch(API + '/api/projects')
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(list => {
    if (!Array.isArray(list) || !list.length) return;
    renderProjects(list);
  })
  .catch(() => {});

track.addEventListener('click', event => {
  const button = event.target.closest('[data-project-flip]');
  if (!button) return;
  const card = button.closest('.project-card');
  const flipped = !card.classList.contains('is-flipped');
  const front = card.querySelector('.project-front');
  const back = card.querySelector('.project-back');
  card.classList.toggle('is-flipped', flipped);
  front.setAttribute('aria-hidden', String(flipped));
  front.inert = flipped;
  back.setAttribute('aria-hidden', String(!flipped));
  back.inert = !flipped;
  card.querySelector('.project-toggle').setAttribute('aria-pressed', String(flipped));
  if (event.detail === 0 && card.parentElement === primaryGroup) {
    track.classList.add('is-accessible-view');
    (flipped ? card.querySelector('.flip-back') : card.querySelector('.project-toggle')).focus();
  }
});

track.addEventListener('mousedown', event => {
  if (event.target.closest('[data-project-flip]')) event.preventDefault();
});
track.addEventListener('focusin', () => { track.classList.add('is-accessible-view'); });
track.addEventListener('focusout', event => {
  if (!track.contains(event.relatedTarget)) track.classList.remove('is-accessible-view');
});
document.getElementById('projects-pause').addEventListener('click', event => {
  const button = event.currentTarget;
  const paused = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(paused));
  button.textContent = paused ? 'Resume animation' : 'Pause animation';
  track.classList.toggle('is-paused', paused);
});
document.getElementById('projects-pause').addEventListener('blur', () => {
  if (!track.contains(document.activeElement)) track.classList.remove('is-accessible-view');
});
duplicateGroup.addEventListener('mousedown', event => {
  if (event.target.closest('button')) event.preventDefault();
});
window.addEventListener('resize', () => {
  track.style.setProperty('--marquee-duration', `${primaryGroup.getBoundingClientRect().width / 55}s`);
});

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const pauseButton = document.getElementById('projects-pause');
  pauseButton.disabled = true;
  pauseButton.textContent = 'Animation reduced';
}

// contact form
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name.trim() || !/^\S+@\S+\.\S+$/.test(data.email) || !data.message.trim()) {
    status.textContent = 'Please fill in your name, a valid email and a message.';
    return;
  }
  status.textContent = 'Sending…';
  try {
    const r = await fetch(API + '/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const out = await r.json().catch(() => ({}));
    if (!r.ok) {
      status.textContent = out.error || 'Could not send the message. Please email me directly instead.';
      return;
    }
    form.reset();
    status.textContent = 'Message sent. Thank you, I will reply soon.';
  } catch {
    status.textContent = 'Could not reach the server. Please email me directly instead.';
  }
});
