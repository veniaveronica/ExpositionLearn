(() => {
  'use strict';

  const App = window.ExpositionApp || {};
  const words = App.vocabularyWords || [];
  const cardsContainer = document.querySelector('#cards');
  const progressBar = document.querySelector('#pf');
  const progressText = document.querySelector('#pt');
  const autoSoundBtn = document.querySelector('#vocab-auto-sound');

  if (!cardsContainer || !words.length) return;

  const speechSupported = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  let autoSound = true;
  let activeButton = null;

  if (!speechSupported && autoSoundBtn) {
    autoSoundBtn.hidden = true;
  }

  function pickEnglishVoice() {
    if (!speechSupported) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    return (
      voices.find((v) => v.lang === 'en-US') ||
      voices.find((v) => v.lang === 'en-GB') ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) ||
      null
    );
  }

  function clearSpeakingState() {
    if (activeButton) {
      activeButton.classList.remove('speaking');
      activeButton = null;
    }
  }

  function speakText(text, triggerButton = null) {
    if (!speechSupported || !text) return;

    try {
      window.speechSynthesis.cancel();
      clearSpeakingState();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1;

      const voice = pickEnglishVoice();
      if (voice) utterance.voice = voice;

      if (triggerButton) {
        activeButton = triggerButton;
        triggerButton.classList.add('speaking');
      }

      utterance.onend = clearSpeakingState;
      utterance.onerror = clearSpeakingState;

      window.speechSynthesis.speak(utterance);
    } catch {
      clearSpeakingState();
    }
  }

  if (autoSoundBtn) {
    autoSoundBtn.addEventListener('click', () => {
      autoSound = !autoSound;
      autoSoundBtn.classList.toggle('on', autoSound);
      autoSoundBtn.setAttribute('aria-pressed', String(autoSound));
      autoSoundBtn.textContent = autoSound ? '🔊 Auto-sound: On' : '🔇 Auto-sound: Off';
      if (!autoSound && speechSupported) {
        window.speechSynthesis.cancel();
        clearSpeakingState();
      }
    });
  }

  const seen = new Set();
  if (progressText) {
    progressText.textContent = `0/${words.length}`;
  }

  cardsContainer.innerHTML = words
    .map(
      ([word, pos, meaning, example], index) => `
      <div class="fc" data-i="${index}" role="button" tabindex="0" aria-label="Flashcard ${word}">
        <div class="fi">
          <div class="fa">
            ${
              speechSupported
                ? `<button class="speak-btn" type="button" data-side="front" aria-label="Listen to ${word}" title="Listen to pronunciation">🔊</button>`
                : ''
            }
            <b>${word}</b>
            <small>${pos}</small>
            <small>Tap to flip</small>
          </div>
          <div class="fb">
            ${
              speechSupported
                ? `<button class="speak-btn" type="button" data-side="back" aria-label="Listen to example sentence for ${word}" title="Listen to example sentence">🔊</button>`
                : ''
            }
            <b>${meaning}</b>
            <small>“${example}”</small>
          </div>
        </div>
      </div>`
    )
    .join('');

  function toggleCard(card) {
    card.classList.toggle('f');
    const idx = Number(card.dataset.i);
    const [word] = words[idx] || [];

    if (card.classList.contains('f')) {
      seen.add(card.dataset.i);
      const percent = (seen.size / words.length) * 100;
      progressBar.style.width = `${percent}%`;
      progressText.textContent = `${seen.size}/${words.length}`;
      if (autoSound && word) {
        speakText(word);
      }
    } else if (autoSound && word) {
      speakText(word);
    }
  }

  cardsContainer.addEventListener('click', (event) => {
    const speakBtn = event.target.closest('.speak-btn');
    const card = event.target.closest('.fc');
    if (!card) return;

    const idx = Number(card.dataset.i);
    const [word, , , example] = words[idx] || [];

    if (speakBtn) {
      event.stopPropagation();
      const textToSpeak = speakBtn.dataset.side === 'back' ? example : word;
      speakText(textToSpeak, speakBtn);
      return;
    }

    toggleCard(card);
  });

  cardsContainer.addEventListener('keydown', (event) => {
    if (event.target.closest('.speak-btn')) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;

    const card = event.target.closest('.fc');
    if (!card) return;
    event.preventDefault();
    toggleCard(card);
  });

  window.addEventListener('hashchange', () => {
    if (speechSupported && (location.hash || '#home').slice(1) !== 'vocabulary') {
      window.speechSynthesis.cancel();
      clearSpeakingState();
    }
  });
})();
