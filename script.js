const slides = [...document.querySelectorAll('.slide')];
const totalSteps = slides.length;

const questionnaire = document.getElementById('questionnaire');
const videoSection = document.getElementById('videoSection');
const form = document.getElementById('quizForm');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const error = document.getElementById('error');
const progressText = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');

let currentStep = 0;

function getInputForSlide(slide) {
  return slide.querySelector('input, textarea');
}

function validateCurrentSlide() {
  const slide = slides[currentStep];
  const fields = [...slide.querySelectorAll('input, textarea')];

  for (const field of fields) {
    if (field.type === 'radio') {
      const checked = slide.querySelector(`input[name="${field.name}"]:checked`);
      if (!checked) {
        return false;
      }
      continue;
    }

    if (!field.value.trim()) {
      return false;
    }
  }

  return true;
}

function updateStep() {
  slides.forEach((slide, index) => {
    const active = index === currentStep;
    slide.hidden = !active;
    slide.classList.toggle('is-active', active);
  });

  const stepNumber = currentStep + 1;
  const progress = (stepNumber / totalSteps) * 100;
  progressText.textContent = `Question ${stepNumber} / ${totalSteps}`;
  progressBar.setAttribute('aria-valuenow', String(stepNumber));
  progressFill.style.width = `${progress}%`;

  prevBtn.disabled = currentStep === 0;
  nextBtn.textContent = currentStep === totalSteps - 1 ? 'Voir la video' : 'Suivant';
  error.textContent = '';

  const focusField = getInputForSlide(slides[currentStep]);
  if (focusField) {
    focusField.focus();
  }
}

function showVideo() {
  questionnaire.hidden = true;
  videoSection.hidden = false;
  const video = videoSection.querySelector('video');
  video.focus();
}

prevBtn.addEventListener('click', () => {
  if (currentStep > 0) {
    currentStep -= 1;
    updateStep();
  }
});

nextBtn.addEventListener('click', () => {
  if (!validateCurrentSlide()) {
    error.textContent = 'Merci de repondre a la question avant de continuer.';
    return;
  }

  if (currentStep === totalSteps - 1) {
    showVideo();
    return;
  }

  currentStep += 1;
  updateStep();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
});

updateStep();
