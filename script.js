/* ==========================================================
   PRACHI DIGHE – PORTFOLIO SCRIPT

   Contents
   1. YOUR PROJECTS  (the part you edit)
   2. Build the project cards
   3. Name "decoding" effect
   4. Elements appearing as you scroll
   5. Glow that follows the mouse on cards
   6. Everything that reacts to scrolling
   7. Background dots
   ========================================================== */


/* ---------- 1. YOUR PROJECTS ----------
   This is the only part you need to edit.
   Each { ... } is one project card. Fill in the text between the quotes.

   For the screen recording, use ONE of these:
     video:"videos/project1.mp4"   a recording saved in your "videos" folder
     youtube:"AbC123xyz"           the part after v= in an unlisted YouTube link
   Leave the other one as "" (empty).

   To add a project, copy one whole { ... } block and put a comma after the
   block before it. No comma after the last block. */

var projects = [
  {
    title: "Pineapple Studio",
    desc: "An AI-powered video creation platform that transforms prompts and creative ideas into polished, publish-ready video content.",
    role: "Designed and developed the application interface, AI video generation workflow, customization settings, and integrated creative workspace.",
    out: "Developed a unified video creation environment that simplifies content production through AI-assisted automation.",
    tags: ["AI", "Python", "React", "TypeScript", "Video Generation", "UI/UX Design", "Full-Stack Development"],
    video: "videos/project1.mp4",
  },
  {
    title: "Phishing Guard",
    desc: "A cybersecurity application that identifies potentially malicious URLs and helps users recognize phishing threats.",
    role: "Developed a Python-based detection system using URL analysis, phishing detection logic, and an interactive Streamlit interface.",
    out: "Built a security tool that helps users evaluate suspicious links and make safer browsing decisions.",
    tags: ["Python", "Streamlit", "Cybersecurity", "URL Analysis", "Phishing Detection", "Web Development"],
    video: "videos/project2.mp4",
  },
  {
    title: "I clip you",
    desc: "An AI-powered video clipping platform that transforms long-form videos into engaging short-form content for social media platforms.",
    role: "Developed the full-stack application with automated highlight detection, video processing, transcription, caption integration, and customizable clip generation.",
    out: "Built a video repurposing solution that simplifies content creation and reduces manual editing effort.",
    tags: ["Python", "FastAPI", "React", "TypeScript", "FFmpeg", "AI", "Speech Recognition", "Video Processing", "Full-Stack Development"],
    video: "videos/project3.mp4",
  },
  {
    title: "Movie Recommendation System",
    desc: "A personalized movie discovery application that recommends films based on user preferences and movie similarities.",
    role: "Developed the system using Python, implementing data preprocessing, recommendation logic, and an interactive user interface.",
    out: "Built a recommendation tool that simplifies movie discovery through relevant, data-driven suggestions.",
    tags: ["Python", "Pandas", "NumPy", "Machine Learning", "Recommendation Systems", "Data Analysis"],
    video: "videos/project4.mp4",
  },
  {
    title: "Present AI",
    desc: "An AI-powered application that transforms user prompts into structured, professional presentations, simplifying slide creation for students and professionals.",
    role: "Developed the application using Python and Streamlit, integrating AI-assisted content generation, an interactive interface, and automated PowerPoint export.",
    out: "Built a streamlined presentation creation tool that reduces manual effort and simplifies the process of turning ideas into ready-to-use slides.",
    tags: ["Python", "Streamlit", "AI Integration", "PowerPoint Automation", "PPTX", "Application Development"],
    video: "videos/project5.mp4",
  }
];


/* ---------- 2. BUILD THE PROJECT CARDS ---------- */

// True if the visitor's device asks for less motion (then we skip animations)
var prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Makes text safe to put inside HTML (so quotes or & in your text never break the page)
function escapeHtml(text) {
  return String(text).replace(/[&<>"]/g, function (character) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[character];
  });
}

var projectsTrack = document.getElementById('projects-track');

projects.forEach(function (project) {
  var card = document.createElement('article');
  card.className = 'project-card';

  // Pick what goes in the video area: YouTube, a video file, or the empty play button
  var mediaHtml;
  if (project.youtube) {
    mediaHtml = '<iframe src="https://www.youtube.com/embed/' + escapeHtml(project.youtube) + '" title="' + escapeHtml(project.title) + ' demo" allowfullscreen loading="lazy" style="width:100%;height:100%;border:0"></iframe>';
  } else if (project.video) {
    mediaHtml = '<video src="' + escapeHtml(project.video) + '" controls playsinline preload="metadata"></video>';
  } else {
    mediaHtml = '<span class="play-button"></span>';
  }

  // One little label per tag
  var tagsHtml = project.tags.map(function (tag) {
    return '<span class="chip">' + escapeHtml(tag) + '</span>';
  }).join('');

  card.innerHTML =
    '<div class="video-box">' + mediaHtml + '</div>' +
    '<h3>' + escapeHtml(project.title) + '</h3>' +
    '<p>' + escapeHtml(project.desc) + '</p>' +
    '<p><b>What I did: </b>' + escapeHtml(project.role) + '</p>' +
    '<p><b>Result: </b>' + escapeHtml(project.out) + '</p>' +
    '<div class="chips">' + tagsHtml + '</div>';

  projectsTrack.appendChild(card);
});


/* ---------- 3. NAME "DECODING" EFFECT ----------
   Your name starts as random symbols and turns into letters, left to right. */

var heroName = document.getElementById('hero-name');
var finalName = 'PRACHI DIGHE.';
var scrambleCharacters = '01<>/\\|#%&*';
var scrambleStart = performance.now();

function scrambleStep(now) {
  var progress = Math.min(1, (now - scrambleStart) / 1100);   // 0 to 1 over 1.1 seconds
  var text = '';
  for (var i = 0; i < finalName.length; i++) {
    var alreadyRevealed = finalName[i] === ' ' || i < finalName.length * progress;
    text += alreadyRevealed
      ? finalName[i]
      : scrambleCharacters[Math.floor(Math.random() * scrambleCharacters.length)];
  }
  heroName.textContent = text;

  if (progress < 1) {
    requestAnimationFrame(scrambleStep);
  } else {
    heroName.textContent = finalName;
    fitHeroName();
  }
}

// Safety net: if the name is wider than its column (wide fonts can do this),
// make it a little smaller until it fits, so no letter is ever cut off.
function fitHeroName() {
  heroName.style.fontSize = '';   // start from the size set in style.css
  var size = parseFloat(getComputedStyle(heroName).fontSize);
  while (heroName.scrollWidth > heroName.clientWidth + 1 && size > 28) {
    size -= 2;
    heroName.style.fontSize = size + 'px';
  }
}
addEventListener('resize', fitHeroName);
if (document.fonts) {
  document.fonts.ready.then(fitHeroName);   // run again once the fonts have loaded
}

if (prefersReducedMotion) {
  heroName.textContent = finalName;
  fitHeroName();
} else {
  scrambleStep(scrambleStart);
}


/* ---------- 4. ELEMENTS APPEARING AS YOU SCROLL ----------
   When a heading or card scrolls into view we add the class "visible".
   The CSS then plays the fade-in / wipe-in animation. */

var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);   // only animate once
    }
  });
}, { threshold: 0.15 });   // "in view" = 15% of it is visible

document.querySelectorAll('.reveal-heading, .reveal-item').forEach(function (element, index) {
  // Cards appear one after another (0, 70, 140, 210 ms delay, then repeat)
  var isCard = element.classList.contains('reveal-item');
  element.style.transitionDelay = isCard ? ((index % 4) * 70) + 'ms' : '0ms';
  revealObserver.observe(element);
});


/* ---------- 5. GLOW THAT FOLLOWS THE MOUSE ON CARDS ---------- */

document.querySelectorAll('.card').forEach(function (card) {
  card.addEventListener('pointermove', function (event) {
    var box = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', (event.clientX - box.left) + 'px');
    card.style.setProperty('--mouse-y', (event.clientY - box.top) + 'px');
  });
});


/* ---------- 6. EVERYTHING THAT REACTS TO SCROLLING ---------- */

var progressBar = document.getElementById('scroll-progress');
var timeline = document.getElementById('timeline');
var projectsSection = document.getElementById('projects');
var projectsProgressFill = document.getElementById('projects-progress-fill');
var menuLinks = [].slice.call(document.querySelectorAll('#nav-links a'));
var menuTargets = menuLinks.map(function (link) {
  return document.querySelector(link.getAttribute('href'));
});

var maxSlide = 0;            // how far (in pixels) the project cards must slide left
var scrollQueued = false;    // makes sure we update at most once per screen refresh

// Keep a number between 0 and 1
function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

// Works out how tall the projects section must be.
// The taller it is, the longer you scroll while the cards slide sideways.
function measureProjects() {
  maxSlide = Math.max(0, projectsTrack.scrollWidth - innerWidth);
  projectsSection.style.height = (maxSlide + innerHeight * 1.2) + 'px';
}

function updateOnScroll() {
  scrollQueued = false;

  // a) Progress line at the top of the page
  var scrollableHeight = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.transform = 'scaleX(' + clamp01(scrollY / scrollableHeight) + ')';

  // b) Glowing line growing down the timeline
  var timelineBox = timeline.getBoundingClientRect();
  var timelineProgress = clamp01((innerHeight * 0.65 - timelineBox.top) / timelineBox.height);
  timeline.style.setProperty('--progress', timelineProgress);

  // c) Project cards sliding sideways while you scroll through the projects section
  var projectsBox = projectsSection.getBoundingClientRect();
  var slideProgress = clamp01(-projectsBox.top / (projectsBox.height - innerHeight));
  projectsTrack.style.transform = 'translate3d(' + (-slideProgress * maxSlide) + 'px, 0, 0)';
  projectsProgressFill.style.transform = 'scaleX(' + slideProgress + ')';

  // d) Highlight the menu link of the section you are in
  var currentIndex = 0;
  menuTargets.forEach(function (section, index) {
    if (section.getBoundingClientRect().top < innerHeight * 0.4) {
      currentIndex = index;
    }
  });
  menuLinks.forEach(function (link, index) {
    link.classList.toggle('active', index === currentIndex);
  });
}

addEventListener('scroll', function () {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(updateOnScroll);
  }
}, { passive: true });

addEventListener('resize', function () { measureProjects(); updateOnScroll(); });
addEventListener('load', function () { measureProjects(); updateOnScroll(); });

measureProjects();
updateOnScroll();


/* ---------- 7. BACKGROUND DOTS ----------
   Floating dots joined by thin lines. Lines also reach toward your mouse,
   and the dots drift a little when you scroll. */

var canvas = document.getElementById('particle-canvas');
var ctx = canvas.getContext('2d');
var rootStyles = getComputedStyle(document.documentElement);
var dotColor = rootStyles.getPropertyValue('--cyan').trim();       // dots and dot-to-dot lines
var mouseLineColor = rootStyles.getPropertyValue('--violet').trim(); // lines to the mouse

var width, height;
var particles = [];
var mouseX = -999, mouseY = -999;   // starts off-screen until the mouse moves
var lastScrollY = 0;

// Sets the canvas size and creates the dots (fewer dots on small screens)
function setupCanvas() {
  var pixelRatio = Math.min(devicePixelRatio || 1, 2);
  width = innerWidth;
  height = innerHeight;
  canvas.width = width * pixelRatio;
  canvas.height = height * pixelRatio;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  var count = Math.min(90, Math.floor(width / 16));
  particles = [];
  for (var i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,   // slow random drift
      vy: (Math.random() - 0.5) * 0.35
    });
  }
}

addEventListener('resize', setupCanvas);
addEventListener('pointermove', function (event) {
  mouseX = event.clientX;
  mouseY = event.clientY;
});

function drawParticles() {
  ctx.clearRect(0, 0, width, height);

  // The dots slide slightly when the page scrolls
  var scrollShift = (scrollY - lastScrollY) * 0.06;
  lastScrollY = scrollY;

  ctx.globalAlpha = 0.9;
  ctx.fillStyle = dotColor;

  for (var i = 0; i < particles.length; i++) {
    var p = particles[i];

    // Move the dot, bounce off the sides, wrap around top and bottom
    p.x += p.vx;
    p.y += p.vy - scrollShift;
    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0) p.y = height;
    if (p.y > height) p.y = 0;

    // Draw the dot
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.6, 0, 6.283);
    ctx.fill();

    // Join it to nearby dots (closer = brighter line). 14400 = 120px squared.
    for (var j = i + 1; j < particles.length; j++) {
      var q = particles[j];
      var dx = p.x - q.x;
      var dy = p.y - q.y;
      var distanceSquared = dx * dx + dy * dy;
      if (distanceSquared < 14400) {
        ctx.globalAlpha = (1 - distanceSquared / 14400) * 0.28;
        ctx.strokeStyle = dotColor;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
        ctx.globalAlpha = 0.9;
      }
    }

    // Join it to the mouse if the mouse is close. 28900 = 170px squared.
    var mouseDx = p.x - mouseX;
    var mouseDy = p.y - mouseY;
    var mouseDistanceSquared = mouseDx * mouseDx + mouseDy * mouseDy;
    if (mouseDistanceSquared < 28900) {
      ctx.globalAlpha = (1 - mouseDistanceSquared / 28900) * 0.7;
      ctx.strokeStyle = mouseLineColor;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(mouseX, mouseY);
      ctx.stroke();
      ctx.globalAlpha = 0.9;
    }
  }

  // Keep animating (unless the visitor asked for less motion)
  if (!prefersReducedMotion) {
    requestAnimationFrame(drawParticles);
  }
}

setupCanvas();
drawParticles();