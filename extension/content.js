// Hover Dictionary Content Script
// Designed with a peaceful, silent feel by nisxzn

(function () {
  let isAltPressed = false;
  let hoveredWord = '';
  let hoverTimeout = null;
  let tooltipEl = null;
  let lastX = 0;
  let lastY = 0;

  // Rich local dictionary of common, sophisticated words for instant offline response
  const LOCAL_DICT = {
    serendipity: {
      word: "serendipity",
      phonetic: "/ˌserənˈdipədē/",
      pos: "noun",
      definition: "The occurrence and development of events by chance in a happy or beneficial way; happy coincidence."
    },
    ephemeral: {
      word: "ephemeral",
      phonetic: "/əˈfemərəl/",
      pos: "adjective",
      definition: "Lasting for a very short time; transient, fleeting, or short-lived."
    },
    sonorous: {
      word: "sonorous",
      phonetic: "/səˈnôrəs/",
      pos: "adjective",
      definition: "Capably producing a deep, rich, or ringing sound; high-sounding or imposing."
    },
    aesthetic: {
      word: "aesthetic",
      phonetic: "/esˈTHedik/",
      pos: "adjective",
      definition: "Concerned with beauty or the appreciation of beauty; giving or marked by pleasure in beauty."
    },
    mellifluous: {
      word: "mellifluous",
      phonetic: "/məˈliflo͞oəs/",
      pos: "adjective",
      definition: "Of a voice or words, sweet or musical; pleasant, smooth, and soothing to hear."
    },
    solitude: {
      word: "solitude",
      phonetic: "/ˈsäləˌt(y)o͞od/",
      pos: "noun",
      definition: "The state or situation of being alone, especially in a peaceful, quiet place that helps you think."
    },
    calm: {
      word: "calm",
      phonetic: "/käm/",
      pos: "adjective",
      definition: "Not showing or feeling nervousness, anger, or other strong emotions; tranquil and quiet."
    },
    peace: {
      word: "peace",
      phonetic: "/pēs/",
      pos: "noun",
      definition: "Freedom from disturbance; tranquility, quiet, and mental or emotional serenity."
    },
    flow: {
      word: "flow",
      phonetic: "/flō/",
      pos: "noun",
      definition: "A steady, continuous stream or movement; the mental state of operation in which a person is fully immersed."
    },
    focus: {
      word: "focus",
      phonetic: "/ˈfōkəs/",
      pos: "noun",
      definition: "The state or quality of having undivided attention, clarity, or concentrating on a single activity."
    },
    quintessential: {
      word: "quintessential",
      phonetic: "/ˌkwintəˈsen(t)SHəl/",
      pos: "adjective",
      definition: "Representing the most perfect or typical example of a quality or class."
    },
    petrichor: {
      word: "petrichor",
      phonetic: "/ˈpetrīˌkôr/",
      pos: "noun",
      definition: "A pleasant smell that frequently accompanies the first rain after a long period of warm, dry weather."
    },
    halcyon: {
      word: "halcyon",
      phonetic: "/ˈhalsēən/",
      pos: "adjective",
      definition: "Denoting a period of time in the past that was idyllically happy and peaceful."
    },
    liminal: {
      word: "liminal",
      phonetic: "/ˈlimənl/",
      pos: "adjective",
      definition: "Relating to a transitional or initial stage of a process; occupying a position at, or on both sides of, a boundary."
    },
    resilience: {
      word: "resilience",
      phonetic: "/rəˈzilyəns/",
      pos: "noun",
      definition: "The capacity to recover quickly from difficulties; toughness or the power to spring back into shape."
    }
  };

  // Cache for fetched definitions to avoid repeating API calls
  const definitionCache = {};

  // Setup UI elements
  function createTooltip() {
    if (tooltipEl) return tooltipEl;
    
    tooltipEl = document.createElement('div');
    tooltipEl.className = 'nisxzn-hover-dict-tooltip';
    document.body.appendChild(tooltipEl);
    return tooltipEl;
  }

  // Hide tooltip with standard fade transition
  function hideTooltip() {
    if (tooltipEl) {
      tooltipEl.classList.remove('nisxzn-visible');
    }
    hoveredWord = '';
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      hoverTimeout = null;
    }
  }

  // Get word under cursor using caretRangeFromPoint
  function getWordAtPoint(x, y) {
    let range, textNode, offset;
    
    if (document.caretRangeFromPoint) {
      range = document.caretRangeFromPoint(x, y);
      if (!range) return null;
      textNode = range.startContainer;
      offset = range.startOffset;
    } else if (document.caretPositionFromPoint) {
      let position = document.caretPositionFromPoint(x, y);
      if (!position) return null;
      textNode = position.offsetNode;
      offset = position.offsetOffset;
    }
    
    if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return null;
    
    const text = textNode.textContent;
    if (offset >= text.length) return null;
    
    // Find boundaries of the word
    let start = offset;
    while (start > 0 && /^[a-zA-Z0-9'-]$/.test(text[start - 1])) {
      start--;
    }
    
    let end = offset;
    while (end < text.length && /^[a-zA-Z0-9'-]$/.test(text[end])) {
      end++;
    }
    
    const rawWord = text.slice(start, end).trim();
    // Strip trailing/leading punctuation
    const cleaned = rawWord.replace(/^[^\w]+|[^\w]+$/g, '');
    
    if (cleaned.length < 2) return null;
    return cleaned;
  }

  // Show tooltip on screen and align it
  function showDefinition(data, x, y) {
    const tooltip = createTooltip();
    
    tooltip.innerHTML = `
      <div class="nisxzn-hover-header">
        <span class="nisxzn-hover-word">${data.word}</span>
        <span class="nisxzn-hover-phonetic">${data.phonetic || ''}</span>
      </div>
      <div class="nisxzn-hover-pos-container">
        <span class="nisxzn-hover-pos">${data.pos || 'definition'}</span>
      </div>
      <div class="nisxzn-hover-def">${data.definition}</div>
      <div class="nisxzn-hover-footer">
        <span class="nisxzn-hover-tag">Hover Dictionary</span>
        <span class="nisxzn-hover-shortcut">ALT</span>
      </div>
    `;

    // Position the tooltip slightly below the hovered cursor
    tooltip.style.left = '0px';
    tooltip.style.top = '0px';
    
    tooltip.classList.add('nisxzn-visible');
    
    // Wait for the DOM to render the tooltip sizes
    setTimeout(() => {
      const rect = tooltip.getBoundingClientRect();
      let left = x - rect.width / 2;
      let top = y + 18 + window.scrollY;
      
      // Keep inside screen boundaries
      if (left < 10) left = 10;
      if (left + rect.width > window.innerWidth - 10) {
        left = window.innerWidth - rect.width - 10;
      }
      
      // If tooltip spills over the bottom, flip it to show above the word
      if (y + rect.height + 30 > window.innerHeight) {
        top = y - rect.height - 18 + window.scrollY;
      }
      
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    }, 10);
  }

  // Fetch definition from local map or remote API
  async function fetchDefinition(word) {
    const lowerWord = word.toLowerCase();
    
    // 1. Check local offline map
    if (LOCAL_DICT[lowerWord]) {
      return LOCAL_DICT[lowerWord];
    }
    
    // 2. Check local in-memory cache
    if (definitionCache[lowerWord]) {
      return definitionCache[lowerWord];
    }
    
    // 3. Query dictionary API
    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${lowerWord}`);
      if (!response.ok) throw new Error('Word not found');
      
      const data = await response.json();
      const entry = data[0];
      const partOfSpeech = entry.meanings[0]?.partOfSpeech || 'noun';
      const definitionText = entry.meanings[0]?.definitions[0]?.definition || '';
      const phoneticText = entry.phonetic || entry.phonetics?.find(p => p.text)?.text || '';
      
      const result = {
        word: entry.word,
        phonetic: phoneticText,
        pos: partOfSpeech,
        definition: definitionText
      };
      
      // Store in cache
      definitionCache[lowerWord] = result;
      return result;
    } catch (e) {
      // Return a graceful placeholder if the word doesn't exist or we are offline
      return {
        word: word,
        phonetic: '',
        pos: 'unknown',
        definition: `A quiet word in the flow of browsing. We couldn't retrieve a definition for "${word}" at this moment.`
      };
    }
  }

  // Listeners for key presses
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Alt') {
      isAltPressed = true;
      // Re-trigger checks if hovering
      checkHoverWord(lastX, lastY);
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === 'Alt') {
      isAltPressed = false;
      hideTooltip();
    }
  });

  // Track window focus: if ALT is stuck, reset it when switching tabs
  window.addEventListener('blur', () => {
    isAltPressed = false;
    hideTooltip();
  });

  // Mouse move listener
  window.addEventListener('mousemove', (e) => {
    lastX = e.clientX;
    lastY = e.clientY;
    
    if (isAltPressed) {
      checkHoverWord(e.clientX, e.clientY);
    }
  });

  // Core hover validation routine
  function checkHoverWord(x, y) {
    const word = getWordAtPoint(x, y);
    
    if (!word) {
      hideTooltip();
      return;
    }
    
    // If the word has changed, start standard quiet timeout
    if (word.toLowerCase() !== hoveredWord.toLowerCase()) {
      hoveredWord = word;
      
      if (hoverTimeout) clearTimeout(hoverTimeout);
      
      // Smooth 200ms delay to make sure user has rested on the word
      hoverTimeout = setTimeout(async () => {
        const activeWord = hoveredWord;
        const definitionData = await fetchDefinition(activeWord);
        
        // Ensure the cursor hasn't moved off the word in the meantime
        if (hoveredWord.toLowerCase() === activeWord.toLowerCase() && isAltPressed) {
          showDefinition(definitionData, x, y);
        }
      }, 200);
    }
  }
})();
