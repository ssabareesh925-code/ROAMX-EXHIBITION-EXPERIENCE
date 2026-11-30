
document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);

  const fsBtn = $('fullscreenBtn');
  const soundBtn = $('soundBtn');
  const soundStatus = $('soundStatus');
  const beginBtn = $('beginBtn');
  const beginText = $('beginText');
  const ready = $('readyStatus');

  const PROJECT_URL =
    'https://peterparker765890-star.github.io/roamx-live-city/';

  let audioCtx = null;
  let master = null;
  let soundOn = false;
  let started = false;

  // FULLSCREEN
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      } else {
        throw new Error('Fullscreen unavailable');
      }
    } catch (err) {
      console.warn(err);
      ready.querySelector('span').textContent =
        'USE CHROME FULLSCREEN · PRESS F11';
    }
  }

  fsBtn.addEventListener('click', toggleFullscreen);

  document.addEventListener('keydown', e => {
    if (
      e.key.toLowerCase() === 'f' &&
      !e.ctrlKey &&
      !e.altKey &&
      !e.metaKey &&
      !['INPUT', 'TEXTAREA'].includes(e.target.tagName)
    ) {
      e.preventDefault();
      toggleFullscreen();
    }
  });

  function updateFullscreenButton() {
    fsBtn.title = document.fullscreenElement
      ? 'Exit fullscreen'
      : 'Enter fullscreen';
  }

  document.addEventListener(
    'fullscreenchange',
    updateFullscreenButton
  );

  // CINEMATIC AMBIENT SOUND
  // Audio starts only after the visitor clicks the sound button.

  function startSound() {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      ready.querySelector('span').textContent =
        'AUDIO NOT SUPPORTED IN THIS BROWSER';
      return;
    }

    audioCtx = audioCtx || new AudioContextClass();

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (master) {
      master.gain.cancelScheduledValues(audioCtx.currentTime);
      master.gain.setTargetAtTime(
        0.18,
        audioCtx.currentTime,
        1.8
      );
    } else {
      master = audioCtx.createGain();
      master.gain.value = 0.0001;
      master.connect(audioCtx.destination);

      const notes = [55, 82.41, 110];

      notes.forEach((hz, i) => {
        const oscillator = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();

        oscillator.type = i === 1 ? 'triangle' : 'sine';
        oscillator.frequency.value = hz;

        filter.type = 'lowpass';
        filter.frequency.value = 260;

        gain.gain.value = [0.17, 0.07, 0.045][i];

        oscillator.connect(filter);
        filter.connect(gain);
        gain.connect(master);

        oscillator.start();
      });

      master.gain.setTargetAtTime(
        0.18,
        audioCtx.currentTime,
        1.8
      );
    }

    soundOn = true;
    soundStatus.classList.add('on');
    soundStatus.lastChild.textContent = 'SOUND ON';
  }

  function stopSound() {
    if (master && audioCtx) {
      master.gain.cancelScheduledValues(
        audioCtx.currentTime
      );

      master.gain.setTargetAtTime(
        0.0001,
        audioCtx.currentTime,
        0.35
      );
    }

    soundOn = false;
    soundStatus.classList.remove('on');
    soundStatus.lastChild.textContent = 'SOUND OFF';
  }

  soundBtn.addEventListener('click', () => {
    if (soundOn) {
      stopSound();
    } else {
      startSound();
    }
  });

  // BEGIN EXPERIENCE
  beginBtn.addEventListener('click', () => {
    if (!started) {
      started = true;

      beginText.textContent = 'OPEN LIVE ROAMX';

      ready.querySelector('span').textContent =
        'WELCOME EXPERIENCE INITIATED · READY TO EXPLORE';

      beginBtn.classList.add('activated');
      return;
    }

    window.open(PROJECT_URL, '_blank', 'noopener');
  });

  // ROAMX remains in floating welcome mode.
  // No autoplay, automatic navigation, or forced transitions.
});
