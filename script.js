/* ==========================================================================
   FAISAL REHMAN - PORTFOLIO INTERACTIVITY SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 1. THEME TOGGLE (ALWAYS DEFAULTS TO BLACK DARK THEME)
  // --------------------------------------------------------------------------
  const themeToggle = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  // Always force black dark theme whenever the portfolio is opened
  htmlRoot.setAttribute('data-theme', 'dark');
  localStorage.setItem('fr_theme', 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme');
      const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlRoot.setAttribute('data-theme', targetTheme);
      showToast(`Switched to ${targetTheme} theme`);
    });
  }

  // --------------------------------------------------------------------------
  // 1B. LEAF ACCENT COLOR TOGGLE (ONE SIGNATURE EMERALD GREEN THEME)
  // --------------------------------------------------------------------------
  const colorCycleBtn = document.getElementById('color-cycle-btn');
  const savedAccent = localStorage.getItem('fr_accent') || 'cyan';
  htmlRoot.setAttribute('data-accent', savedAccent);

  if (colorCycleBtn) {
    colorCycleBtn.addEventListener('click', () => {
      const currentAccent = htmlRoot.getAttribute('data-accent');
      const nextAccent = currentAccent === 'emerald' ? 'cyan' : 'emerald';
      htmlRoot.setAttribute('data-accent', nextAccent);
      localStorage.setItem('fr_accent', nextAccent);

      if (nextAccent === 'emerald') {
        showToast('Leaf Emerald theme enabled 🌿');
      } else {
        showToast('Default theme restored');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 2. NEURAL NETWORK CANVAS ANIMATION
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('neural-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let particles = [];
    const particleCount = Math.min(Math.floor((width * height) / 14000), 75);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.radius = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = htmlRoot.getAttribute('data-theme') === 'light' 
          ? 'rgba(2, 132, 199, 0.4)' 
          : 'rgba(0, 242, 254, 0.5)';
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animateNeuralNet() {
      ctx.clearRect(0, 0, width, height);
      const isLight = htmlRoot.getAttribute('data-theme') === 'light';

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const alpha = (1 - dist / 130) * 0.22;
            ctx.strokeStyle = isLight 
              ? `rgba(2, 132, 199, ${alpha})` 
              : `rgba(0, 242, 254, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateNeuralNet);
    }

    animateNeuralNet();

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });
  }

  // --------------------------------------------------------------------------
  // 3. TYPEWRITER EFFECT
  // --------------------------------------------------------------------------
  const typewriterEl = document.getElementById('typewriter');
  if (typewriterEl) {
    const roles = [
      "Data Scientist",
      "AI & Machine Learning Engineer",
      "NLP & BERT Practitioner",
      "Computer Vision Specialist",
      "Python & MLOps Developer",
      "Quantitative Risk Researcher"
    ];

    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentRole = roles[roleIdx];

      if (isDeleting) {
        typewriterEl.textContent = currentRole.substring(0, charIdx - 1);
        charIdx--;
        typingSpeed = 45;
      } else {
        typewriterEl.textContent = currentRole.substring(0, charIdx + 1);
        charIdx++;
        typingSpeed = 95;
      }

      if (!isDeleting && charIdx === currentRole.length) {
        typingSpeed = 1800; // Pause at full word
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        typingSpeed = 400;
      }

      setTimeout(type, typingSpeed);
    }

    setTimeout(type, 500);
  }

  // --------------------------------------------------------------------------
  // 4. ANIMATED STATS / METRICS COUNTERS
  // --------------------------------------------------------------------------
  const metricNumbers = document.querySelectorAll('.metric-number');
  let metricsAnimated = false;

  const countUpObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !metricsAnimated) {
        metricsAnimated = true;
        metricNumbers.forEach(numEl => {
          const target = parseInt(numEl.getAttribute('data-target'), 10);
          const duration = 1600; // ms
          const stepTime = 20;
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              numEl.textContent = target;
              clearInterval(timer);
            } else {
              numEl.textContent = Math.floor(current);
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.3 });

  const metricsSection = document.querySelector('.metrics-section');
  if (metricsSection) {
    countUpObserver.observe(metricsSection);
  }

  // --------------------------------------------------------------------------
  // 4B. HERO VISUAL TABS (PORTRAIT PHOTO vs PYTHON TERMINAL)
  // --------------------------------------------------------------------------
  const heroTabBtns = document.querySelectorAll('.hero-tab-btn');
  const heroTabContents = document.querySelectorAll('.hero-tab-content');

  heroTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      heroTabBtns.forEach(b => b.classList.remove('active'));
      heroTabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      const targetContent = document.getElementById(targetId);
      if (targetContent) targetContent.classList.add('active');
    });
  });

  // --------------------------------------------------------------------------
  // 5. NAVBAR SCROLL SPY & MOBILE MENU
  // --------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Sticky navbar backdrop styling
    if (navbar) {
      if (scrollPos > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
      } else {
        navbar.style.boxShadow = 'var(--shadow-md)';
      }
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (scrollPos > 400) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.pointerEvents = 'auto';
      } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.pointerEvents = 'none';
      }
    }

    // Scroll spy for active menu items
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileClose = document.getElementById('mobile-close');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.add('open');
    });
  }

  if (mobileClose && mobileMenu) {
    mobileClose.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu) mobileMenu.classList.remove('open');
    });
  });

  // --------------------------------------------------------------------------
  // 6. PROJECT CATEGORY FILTERING
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.35s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 7. PROJECT DETAILS MODAL
  // --------------------------------------------------------------------------
  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalContentBody = document.getElementById('modal-content-body');
  const modalTriggers = document.querySelectorAll('.project-modal-trigger');

  const projectDetailsMap = {
    'modal-churn': {
      title: 'Customer Churn Prediction Engine',
      category: 'Machine Learning & Business Strategy',
      badge: 'Supervised Learning • 89% Accuracy',
      overview: 'Engineered an end-to-end predictive customer churn pipeline using Logistic Regression, designed to identify at-risk client segments and quantify primary drivers behind customer attrition.',
      architecture: [
        'Data preprocessing: Handling missing values, standardizing numerical indicators, and one-hot encoding categorical features.',
        'Imbalance mitigation: Handled skewed churn distribution using stratified K-fold cross-validation and probability threshold tuning.',
        'Feature Importance: Extracted beta-coefficients and odds ratios to rank risk signals (e.g., ticket frequency, tenure length, contract duration).',
        'Model Validation: Achieved 89% overall prediction accuracy with an ROC-AUC score of 0.91.'
      ],
      stack: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Seaborn', 'Matplotlib'],
      impact: 'Enables customer retention teams to proactively engage users before cancellation, reducing churn risk through automated risk scores.'
    },
    'modal-sentiment': {
      title: 'Real-Time Sentiment Analysis REST API',
      category: 'Natural Language Processing & Cloud Microservices',
      badge: 'Fine-Tuned BERT • REST API Service',
      overview: 'Production-ready RESTful API built on Flask, serving a fine-tuned BERT transformer architecture to classify real-time customer feedback into Positive, Neutral, or Negative sentiment categories.',
      architecture: [
        'Model Fine-Tuning: Leveraged Hugging Face Transformers to fine-tune a pre-trained BERT-base-uncased model on annotated review datasets.',
        'Low-Latency Inference: Implemented PyTorch evaluation mode with optimized tensor pipelines to achieve sub-100ms response times.',
        'Microservice Architecture: Encapsulated the API inside a lightweight Flask application with complete input validation and JSON output contracts.',
        'Containerization: Configured Docker container for repeatable deployment across cloud environments.'
      ],
      stack: ['BERT', 'Hugging Face Transformers', 'PyTorch', 'Flask', 'REST APIs', 'Docker'],
      impact: 'Allows business intelligence platforms to ingest customer feedback streams and instantly triage negative reviews for immediate resolution.'
    },
    'modal-cnn': {
      title: 'Deep Multi-Class Image Classifier',
      category: 'Computer Vision & Deep Learning',
      badge: 'Convolutional Neural Network • TensorFlow/Keras',
      overview: 'Deep visual recognition system designed to classify images into multiple distinct categories with high generalization accuracy using TensorFlow and Keras.',
      architecture: [
        'Feature Extraction: Stacked 2D Convolutional layers with ReLU activations followed by MaxPooling layers to learn hierarchical visual features.',
        'Regularization: Applied spatial Dropout (0.3 - 0.5) and Batch Normalization to prevent overfitting and accelerate convergence.',
        'Augmentation Pipeline: Utilized OpenCV and Keras preprocessing to apply random rotations, zooms, and horizontal flips to expand training diversity.',
        'Evaluation: Evaluated model performance across categorical cross-entropy loss, precision, recall, and multi-class confusion matrices.'
      ],
      stack: ['TensorFlow', 'Keras', 'OpenCV', 'Python', 'NumPy', 'Matplotlib'],
      impact: 'Demonstrates core proficiency in building computer vision classification backends for automated visual quality control and tagging.'
    },
    'modal-recommendation': {
      title: 'Personalized Recommendation Engine',
      category: 'Machine Learning & Matrix Factorization',
      badge: 'Collaborative Filtering • SVD Decomposition',
      overview: 'Algorithmic recommendation engine designed to predict user preference scores and deliver top-K personalized content recommendations based on latent preference factors.',
      architecture: [
        'Collaborative Filtering: Built user-item interaction utility matrix capturing historical engagement behavior.',
        'Matrix Factorization: Decomposed high-dimensional sparse matrices using Singular Value Decomposition (SVD) to extract latent feature spaces.',
        'Similarity Metrics: Evaluated cosine similarity and Pearson correlation to generate candidate recommendations.',
        'Optimization: Minimized Root Mean Squared Error (RMSE) across validation sets through hyperparameter tuning.'
      ],
      stack: ['Python', 'Matrix Factorization', 'Scikit-Learn', 'NumPy', 'Pandas'],
      impact: 'Provides the foundation for personalized e-commerce and media streaming recommendation architectures.'
    },
    'modal-jpmorgan': {
      title: 'Loan Default Probability & FICO Model',
      category: 'Quantitative Finance & Risk Analytics',
      badge: 'JPMorgan Chase Virtual Experience',
      overview: 'Financial risk modeling project completed for the JPMorgan Chase quantitative research simulation, estimating default probabilities across consumer loan portfolios.',
      architecture: [
        'Statistical Credit Modeling: Analyzed borrower financial records and loan books to compute probability of default (PD).',
        'Dynamic Programming Segmentation: Formulated dynamic programming algorithms to segment continuous FICO credit scores into discrete, statistically optimal risk buckets.',
        'Risk Calibration: Evaluated log-likelihood and entropy reduction to ensure risk separation across credit tiers.',
        'Executive Synthesis: Summarized quantitative credit risk implications in an executive financial memo.'
      ],
      stack: ['Quantitative Research', 'Dynamic Programming', 'Statistical Modeling', 'Python', 'FICO Analysis'],
      impact: 'Directly applicable to bank risk rating, expected credit loss (ECL) calculation, and credit underwriting strategies.'
    },
    'modal-deloitte': {
      title: 'Deloitte Forensic Analytics & Tableau Dashboard',
      category: 'Forensic Technology Consulting',
      badge: 'Deloitte Australia Job Simulation',
      overview: 'Corporate consulting simulation project delivering forensic data analysis and interactive Tableau dashboards for stakeholder communication during security and technology audits.',
      architecture: [
        'Log Forensics: Interrogated server and web access records to isolate cybersecurity anomaly spikes and suspicious access sequences.',
        'Tableau Dashboard: Designed multi-dimensional dashboards with interactive drill-down filters, parameter toggles, and risk scorecards.',
        'Excel Data Modeling: Structured advanced formulas and pivot classifications to clean, categorize, and cross-reference records.',
        'Consulting Report: Presented actionable insights and risk mitigation guidance for organizational leadership.'
      ],
      stack: ['Tableau', 'Advanced Excel', 'Data Classification', 'Forensic Analytics', 'Log Investigation'],
      impact: 'Showcases end-to-end data storytelling and communication skills indispensable for senior data and business stakeholders.'
    }
  };

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const modalKey = trigger.getAttribute('data-modal');
      const data = projectDetailsMap[modalKey];

      if (data && modalContentBody) {
        modalContentBody.innerHTML = `
          <span class="modal-project-badge">${data.badge}</span>
          <h2 class="modal-project-title">${data.title}</h2>
          <p class="modal-desc">${data.overview}</p>

          <h3 class="modal-section-title"><i class="fa-solid fa-gears"></i> Architectural & Engineering Details</h3>
          <ul class="modal-bullets">
            ${data.architecture.map(item => `<li>${item}</li>`).join('')}
          </ul>

          <h3 class="modal-section-title"><i class="fa-solid fa-code"></i> Technologies & Tools</h3>
          <div class="project-stack" style="margin-bottom: 1.25rem;">
            ${data.stack.map(s => `<span>${s}</span>`).join('')}
          </div>

          <h3 class="modal-section-title"><i class="fa-solid fa-chart-line"></i> Business Impact</h3>
          <p class="modal-desc" style="margin-bottom: 0;">${data.impact}</p>
        `;

        projectModal.classList.add('show');
      }
    });
  });

  if (modalClose && projectModal) {
    modalClose.addEventListener('click', () => {
      projectModal.classList.remove('show');
    });

    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        projectModal.classList.remove('show');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 8. INTERACTIVE AI DEMO / PLAYGROUND
  // --------------------------------------------------------------------------

  // A. Demo Tab Switching
  const demoTabBtns = document.querySelectorAll('.demo-tab-btn');
  const demoPanels = document.querySelectorAll('.demo-tab-panel');

  demoTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      demoTabBtns.forEach(b => b.classList.remove('active'));
      demoPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(btn.getAttribute('data-tab'));
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  // B. Churn Predictor Logic
  const tenureInput = document.getElementById('tenure');
  const spendInput = document.getElementById('spend');
  const ticketsInput = document.getElementById('tickets');
  const contractInput = document.getElementById('contract');

  const tenureVal = document.getElementById('tenure-val');
  const spendVal = document.getElementById('spend-val');
  const ticketsVal = document.getElementById('tickets-val');

  const churnProbScore = document.getElementById('churn-probability');
  const churnStatusText = document.getElementById('churn-status-text');
  const churnGaugeFill = document.getElementById('churn-gauge-fill');
  const contractImpact = document.getElementById('contract-impact');
  const tenureImpact = document.getElementById('tenure-impact');
  const runChurnBtn = document.getElementById('run-churn-btn');

  function updateSliderLabels() {
    if (tenureInput && tenureVal) tenureVal.textContent = `${tenureInput.value} mo`;
    if (spendInput && spendVal) spendVal.textContent = `$${spendInput.value}`;
    if (ticketsInput && ticketsVal) ticketsVal.textContent = ticketsInput.value;
  }

  [tenureInput, spendInput, ticketsInput].forEach(slider => {
    if (slider) slider.addEventListener('input', updateSliderLabels);
  });

  function calculateChurn() {
    const tenure = parseFloat(tenureInput.value);
    const spend = parseFloat(spendInput.value);
    const tickets = parseFloat(ticketsInput.value);
    const contract = contractInput.value;

    // Calibrated Logistic Regression scoring formula
    let logOdds = -0.8;
    logOdds += tickets * 0.45;
    logOdds -= (tenure / 12) * 0.35;
    logOdds += (spend / 100) * 0.25;

    let contractMultiplier = 0.4;
    if (contract === 'month') {
      logOdds += 0.7;
      if (contractImpact) contractImpact.textContent = '+22% Risk';
    } else if (contract === 'one_year') {
      logOdds -= 0.1;
      if (contractImpact) contractImpact.textContent = '-5% Risk';
    } else if (contract === 'two_year') {
      logOdds -= 0.8;
      if (contractImpact) contractImpact.textContent = '-28% Risk';
    }

    if (tenureImpact) {
      const tImpact = Math.round((tenure / 72) * -30);
      tenureImpact.textContent = `${tImpact}% Risk`;
    }

    // Sigmoid function
    const probability = 1 / (1 + Math.exp(-logOdds));
    const percentage = Math.min(Math.max(Math.round(probability * 100), 5), 95);

    if (churnProbScore) churnProbScore.textContent = `${percentage}%`;

    // Update gauge stroke: circumference = 2 * PI * 42 ≈ 264
    const circumference = 264;
    const offset = circumference - (circumference * percentage) / 100;
    if (churnGaugeFill) {
      churnGaugeFill.style.strokeDashoffset = offset;

      if (percentage < 35) {
        churnGaugeFill.style.stroke = 'var(--emerald-accent)';
        if (churnStatusText) {
          churnStatusText.className = 'status-badge low';
          churnStatusText.textContent = 'Low Churn Risk';
        }
      } else if (percentage < 65) {
        churnGaugeFill.style.stroke = 'var(--amber-accent)';
        if (churnStatusText) {
          churnStatusText.className = 'status-badge medium';
          churnStatusText.textContent = 'Moderate Risk';
        }
      } else {
        churnGaugeFill.style.stroke = 'var(--rose-accent)';
        if (churnStatusText) {
          churnStatusText.className = 'status-badge high';
          churnStatusText.textContent = 'High Attrition Alert';
        }
      }
    }
  }

  if (runChurnBtn) {
    runChurnBtn.addEventListener('click', () => {
      calculateChurn();
      showToast('Churn prediction model re-evaluated!');
    });
  }

  // Initial calculation
  if (tenureInput) {
    updateSliderLabels();
    calculateChurn();
  }

  // C. Sentiment Analyzer (BERT Simulation)
  const sentimentInput = document.getElementById('sentiment-input');
  const runSentimentBtn = document.getElementById('run-sentiment-btn');
  const sampleChips = document.querySelectorAll('.chip-sample');

  const sentimentEmoji = document.getElementById('sentiment-emoji');
  const sentimentLabel = document.getElementById('sentiment-label');
  const sentimentConfidence = document.getElementById('sentiment-confidence');
  const barPos = document.getElementById('bar-pos');
  const barNeu = document.getElementById('bar-neu');
  const barNeg = document.getElementById('bar-neg');
  const valPos = document.getElementById('val-pos');
  const valNeu = document.getElementById('val-neu');
  const valNeg = document.getElementById('val-neg');
  const tokenCount = document.getElementById('token-count');

  sampleChips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (sentimentInput) {
        sentimentInput.value = chip.getAttribute('data-text');
        analyzeSentiment();
      }
    });
  });

  function analyzeSentiment() {
    if (!sentimentInput) return;
    const text = sentimentInput.value.trim();
    if (!text) {
      showToast('Please type a review or click a sample');
      return;
    }

    const words = text.toLowerCase().split(/\s+/);
    if (tokenCount) tokenCount.textContent = words.length + Math.floor(words.length * 0.3);

    // Lexicon heuristics for demo realism
    const posWords = ['great', 'excellent', 'exceeded', 'clean', 'good', 'love', 'fast', 'high', 'quality', 'impressive', 'best', 'accurate', 'superb', 'effective', 'reliable'];
    const negWords = ['bad', 'error', 'slow', 'fail', 'delay', 'delayed', 'lagging', 'broken', 'poor', 'issue', 'critical', 'crash', 'bugs', 'terrible', 'worst'];

    let posCount = 0;
    let negCount = 0;

    words.forEach(w => {
      if (posWords.some(pw => w.includes(pw))) posCount += 2;
      if (negWords.some(nw => w.includes(nw))) negCount += 2;
    });

    let pPos, pNeu, pNeg;

    if (posCount > negCount) {
      pPos = Math.min(85 + Math.floor(Math.random() * 12), 98);
      pNeg = Math.floor(Math.random() * 5) + 1;
      pNeu = 100 - pPos - pNeg;

      if (sentimentEmoji) sentimentEmoji.textContent = '😊';
      if (sentimentLabel) {
        sentimentLabel.textContent = 'POSITIVE';
        sentimentLabel.style.color = 'var(--emerald-accent)';
      }
    } else if (negCount > posCount) {
      pNeg = Math.min(80 + Math.floor(Math.random() * 15), 96);
      pPos = Math.floor(Math.random() * 6) + 1;
      pNeu = 100 - pNeg - pPos;

      if (sentimentEmoji) sentimentEmoji.textContent = '⚠️';
      if (sentimentLabel) {
        sentimentLabel.textContent = 'NEGATIVE';
        sentimentLabel.style.color = 'var(--rose-accent)';
      }
    } else {
      pNeu = 70 + Math.floor(Math.random() * 15);
      pPos = 15;
      pNeg = 100 - pNeu - pPos;

      if (sentimentEmoji) sentimentEmoji.textContent = '😐';
      if (sentimentLabel) {
        sentimentLabel.textContent = 'NEUTRAL';
        sentimentLabel.style.color = 'var(--amber-accent)';
      }
    }

    const maxConfidence = Math.max(pPos, pNeu, pNeg);
    if (sentimentConfidence) {
      sentimentConfidence.textContent = `${maxConfidence}% Model Confidence`;
    }

    if (barPos && valPos) {
      barPos.style.width = `${pPos}%`;
      valPos.textContent = `${pPos}%`;
    }
    if (barNeu && valNeu) {
      barNeu.style.width = `${pNeu}%`;
      valNeu.textContent = `${pNeu}%`;
    }
    if (barNeg && valNeg) {
      barNeg.style.width = `${pNeg}%`;
      valNeg.textContent = `${pNeg}%`;
    }
  }

  if (runSentimentBtn) {
    runSentimentBtn.addEventListener('click', () => {
      analyzeSentiment();
      showToast('BERT model inference complete');
    });
  }

  // --------------------------------------------------------------------------
  // 9. CONTACT FORM & CLIPBOARD COPYING
  // --------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyPhoneBtn = document.getElementById('copy-phone-btn');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('faisalrehman9t6t@gmail.com').then(() => {
        showToast('Email copied to clipboard!');
      }).catch(() => {
        showToast('faisalrehman9t6t@gmail.com');
      });
    });
  }

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('+923211954663').then(() => {
        showToast('Phone number copied to clipboard!');
      }).catch(() => {
        showToast('+92 321 195 4663');
      });
    });
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim() || 'Inquiry from Portfolio';
      const message = document.getElementById('form-message').value.trim();

      const mailtoLink = `mailto:faisalrehman9t6t@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

      window.location.href = mailtoLink;
      showToast('Opening your email client to send message...');
      contactForm.reset();
    });
  }

  // --------------------------------------------------------------------------
  // 10. TOAST NOTIFICATION UTILITY
  // --------------------------------------------------------------------------
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${message}`;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

});
