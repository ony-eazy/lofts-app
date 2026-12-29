// RA Buddy chat: sends messages to /api/ask without reloading the page,
// then adds the replies to the chat as bubbles.

// --- Parts of the page this file uses ---
const log = document.getElementById('chat-log');        // where bubbles go
const form = document.getElementById('chat-form');      // the message form
const box = document.getElementById('question');        // the typing box
const sendButton = form.querySelector('button');        // the Send button

// --- Buddy's name (saved only in this browser, never on the server) ---
const DEFAULT_NAME = 'RA Buddy';

// The saved name, or "RA Buddy" if none was saved
function getName() {
  return localStorage.getItem('buddyName') || DEFAULT_NAME;
}

// Put the current name everywhere it appears (every class="buddy-name")
function showName() {
  document.querySelectorAll('.buddy-name').forEach(function (el) {
    el.textContent = getName();
  });
}

// "Rename me": ask for a new name (up to 20 characters)
document.getElementById('rename').addEventListener('click', function (event) {
  event.preventDefault();   // stop the link from jumping the page
  const typed = prompt('What would you like to call me? (up to 20 characters)', getName());
  if (typed === null) return;   // they pressed Cancel
  const name = typed.trim().slice(0, 20);
  if (name) {
    localStorage.setItem('buddyName', name);
  } else {
    localStorage.removeItem('buddyName');   // empty name = back to RA Buddy
  }
  showName();
});

// "Reset name": back to RA Buddy
document.getElementById('reset-name').addEventListener('click', function (event) {
  event.preventDefault();
  localStorage.removeItem('buddyName');
  showName();
});

// --- Adding bubbles ---

// Scroll so the newest bubble is visible
function scrollToBottom(element) {
  element.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

// Adds a text bubble. who is 'you' or 'buddy'.
// textContent shows text as plain text, so typed code can never run.
function addBubble(who, text) {
  const bubble = document.createElement('div');
  bubble.className = 'msg ' + who;

  const label = document.createElement('div');
  label.className = who === 'buddy' ? 'who buddy-name' : 'who';
  label.textContent = who === 'buddy' ? getName() : 'You';

  const message = document.createElement('p');
  message.textContent = text;

  bubble.append(label, message);
  log.append(bubble);
  scrollToBottom(bubble);
  return bubble;
}

// Copies one of the hidden <template> bubbles from ask.html into the chat
function addFromTemplate(id) {
  const copy = document.getElementById(id).content.firstElementChild.cloneNode(true);
  log.append(copy);
  showName();   // fill in the name inside the copied bubble
  scrollToBottom(copy);
}

// Adds a small "Based on:" list under an answer, so residents can check it
function addSources(bubble, sources) {
  const note = document.createElement('small');
  note.textContent = 'Based on: ' + sources.map(function (s) {
    return s.question + ' (' + s.source + ')';
  }).join('; ');
  bubble.append(note);
}

// Shows text a few letters at a time, like someone typing.
// Finishes in about 2 seconds at most, however long the answer is.
function typeOut(element, text) {
  return new Promise(function (resolve) {
    // People who turned on "reduce motion" in their settings get the text instantly
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.textContent = text;
      resolve();
      return;
    }
    // Array.from splits into real characters, so emojis don't break in half
    const letters = Array.from(text);
    // Letters per step: 100 steps x 20 ms = 2 seconds at most
    const step = Math.max(1, Math.ceil(letters.length / 100));
    let shown = 0;
    const timer = setInterval(function () {
      shown += step;
      element.textContent = letters.slice(0, shown).join('');
      element.scrollIntoView({ block: 'end' });   // keep the typing in view
      if (shown >= letters.length) {
        clearInterval(timer);   // stop the timer
        resolve();              // tell the code that's waiting: typing is done
      }
    }, 20);
  });
}


// --- Sending a message ---
form.addEventListener('submit', async function (event) {
  event.preventDefault();   // stay on this page (no reload)
  const question = box.value.trim();
  if (!question) return;    // ignore empty messages

  addBubble('you', question);
  box.value = '';
  box.style.height = 'auto';   // shrink the box back to one line
  sendButton.disabled = true;               // no double-sends while waiting
  const typing = addBubble('buddy', 'typing…');

  try {
    // Send the question to app.py's /api/ask route as JSON
    const response = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: question }),
    });
    const data = await response.json();
    typing.remove();

    // Safety bubble first, so it's the first thing they see
    if (data.alert === 'emergency') addFromTemplate('emergency-alert');
    if (data.alert === 'roommate') addFromTemplate('roommate-alert');

    if (data.answer) {
      // Start with an empty bubble, then type the answer into it
      const bubble = addBubble('buddy', '');
      // aria-busy tells screen readers to wait and read the full answer once it's typed
      log.setAttribute('aria-busy', 'true');
      await typeOut(bubble.querySelector('p'), data.answer);
      log.setAttribute('aria-busy', 'false');
      // "Based on" appears after the typing finishes
      if (data.sources && data.sources.length) addSources(bubble, data.sources);
    } else {
      addFromTemplate('no-answer');
    }
  } catch (error) {
    // No internet, or the server is down
    typing.remove();
    addBubble('buddy', "Sorry, I couldn't connect. Please try again, or call the RA on duty at (404) 849-2707.");
  } finally {
    sendButton.disabled = false;
    box.focus();
  }
});

// Enter sends the message; Shift+Enter makes a new line
box.addEventListener('keydown', function (event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

// Grow the box as they type (up to about 5 lines), like a DM box
box.addEventListener('input', function () {
  box.style.height = 'auto';                                  // reset first
  box.style.height = Math.min(box.scrollHeight, 120) + 'px';  // then fit the text
});

// Show the saved name as soon as the page loads
showName();