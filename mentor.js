(() => {
  'use strict';
  const find = id => document.getElementById(id);
  const start = find('start');
  const steps = [
    {
      question: 'What did you expect?',
      hint: 'How many items should count([]) return for an empty list?',
      options: ['0 items', '1 item', 'An error'],
      correct: 0,
      retry: 'An empty list is valid. How many times will the loop run?'
    },
    {
      question: 'What actually happened?',
      hint: 'Look at the original failure. With the counter starting at 1, what did count([]) return?',
      options: ['0 items', '1 item', '2 items'],
      correct: 1,
      retry: 'The empty list skips the loop and returns the starting value.'
    },
    {
      question: 'What changed?',
      hint: 'Both original results were one too high. Where could the extra item come from?',
      options: ['The loop skips an item', 'The list is too long', 'The counter starts at 1'],
      correct: 2,
      retry: 'Even the empty case is off by one. Look before the loop.'
    },
    {
      question: 'Try one small change.',
      hint: 'Edit the starting value on line 2. Run both tests to check the empty list and a list with one item.'
    },
    {
      question: 'Why did that work?',
      hint: 'Both tests passed. What keeps the count accurate?',
      options: ['The loop runs one extra time', 'Only real items add to zero', 'Empty lists skip the function'],
      correct: 1,
      retry: 'Before visiting the first item, how many have you counted?'
    }
  ];
  let step = 0;
  let passed = false;
  const answers = [];

  function renderGuide() {
    const current = steps[step];
    find('step').textContent = 'Step ' + (step + 1) + ' of ' + steps.length;
    document.querySelectorAll('.progress i').forEach((bar, i) => bar.classList.toggle('lit', i <= step));
    find('question').textContent = current.question;
    find('hint').textContent = current.hint;
    find('feedback').textContent = '';
    find('choices').replaceChildren();
    if (current.options) {
      current.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.setAttribute('aria-pressed', answers[step] === index);
        button.onclick = () => {
          answers[step] = index;
          for (const other of find('choices').children) {
            other.setAttribute('aria-pressed', other === button);
          }
          find('feedback').textContent = '';
        };
        find('choices').append(button);
      });
    } else {
      const button = document.createElement('button');
      button.textContent = passed ? 'Both tests passed' : 'Go to line 2 →';
      button.disabled = passed;
      button.onclick = () => start.focus();
      find('choices').append(button);
    }
    find('back').disabled = step === 0;
    find('next').querySelector('span').textContent = step === 4 ? 'Start focus' : 'Next';
  }

  function move(to) {
    step = to;
    renderGuide();
    if (matchMedia('(max-width: 790px)').matches) {
      document.querySelector('.guide').scrollIntoView({block: 'start'});
    }
  }

  find('back').onclick = () => move(step - 1);
  find('next').onclick = () => {
    const current = steps[step];
    if (!current.options && !passed) {
      find('feedback').textContent = 'Run both tests and get two passes before moving on.';
    } else if (current.options && answers[step] !== current.correct) {
      find('feedback').textContent = answers[step] === undefined ? 'Pick an answer to continue.' : current.retry;
    } else if (step === 4) {
      showFocus(true);
      if (!deadline) begin();
    } else {
      move(step + 1);
    }
  };

  // Execute only the fixed sample with a numeric input. Never evaluate editor text.
  function count(items) {
    let total = Number(start.value);
    for (const _item of items) {
      total++;
    }
    return total;
  }

  function runTests() {
    const results = find('results');
    results.replaceChildren();
    passed = true;
    for (const items of [[], [7]]) {
      const actual = count(items);
      const ok = actual === items.length;
      passed = passed && ok;
      const row = document.createElement('div');
      row.className = 'result ' + (ok ? 'pass' : 'fail');
      const icon = ok ? 'check' : 'close';
      row.innerHTML = '<svg aria-hidden="true"><use href="#' + icon + '"/></svg><code></code><span></span>';
      row.querySelector('code').textContent = 'count(' + JSON.stringify(items) + ')';
      row.querySelector('span').textContent = ok ? 'Passed · ' + actual : 'Expected ' + items.length + ', got ' + actual;
      results.append(row);
    }
    if (step === 3) {
      renderGuide();
      if (passed) move(4);
      else find('feedback').textContent = 'Try counting from zero before the loop.';
    }
  }

  start.onchange = () => {
    passed = false;
    find('results').textContent = 'Value changed. Run tests to check your edit.';
    if (step >= 3) {
      step = 3;
      renderGuide();
    }
  };
  find('run').onclick = runTests;
  find('reset').onclick = () => {
    answers.length = 0;
    start.value = '1';
    move(0);
    runTests();
  };
  renderGuide();
  runTests();

  function showFocus(active, personal = false) {
    find('debug').setAttribute('aria-pressed', !active && !personal);
    find('personal').setAttribute('aria-pressed', personal);
    find('focus').setAttribute('aria-pressed', active);
    find('workspace').hidden = active || personal;
    find('notebook').hidden = !personal;
    find('timer').hidden = !active;
    find('exercise-title').innerHTML = active ? 'Time to <span>focus.</span>' : 'One bug <span>at a time.</span>';
    document.querySelector('.intro p').textContent = active
      ? 'One quiet stretch for your next experiment.'
      : 'Ghost asks the questions. You find the fix.';
    document.querySelector('.film-story video').pause();
    find('demo').scrollIntoView({block:'start'});
  }
  find('debug').onclick = () => showFocus(false);
  find('personal').onclick = () => showFocus(false, true);
  find('focus').onclick = () => showFocus(true);
  find('about').onclick = () => find('help').showModal();

  const prompts = [
    ['Expected', 'What did you expect?', 'Pick the smallest case you can describe.'],
    ['Observed', 'What did you get?', 'Name the first difference you noticed.'],
    ['Change', 'What changed?', 'Which line, input or assumption changed recently?'],
    ['Experiment', 'What could you try?', 'Make one small change and repeat the same check.'],
    ['Next step', 'What did you learn?', 'Leave yourself one useful note for tomorrow.']
  ];
  let page = 0;
  const notes = prompts.map(([name]) => {
    const title = document.createElement('dt');
    title.textContent = name;
    const body = document.createElement('dd');
    find('summary').append(title, body);
    return body;
  });
  function noteStep(index) {
    page = index;
    const [,question,hint] = prompts[index];
    find('ownQuestion').textContent = question;
    find('ownHint').textContent = hint;
    find('ownStep').textContent = 'Step ' + (index + 1) + ' of 5';
    find('ownProgress').value = index + 1;
    find('thought').value = notes[index].textContent;
    find('previous').disabled = !index;
    find('forward').textContent = index === 4 ? 'Choose focus time' : 'Next';
  }
  find('thought').oninput = event => { notes[page].textContent = event.target.value; };
  find('previous').onclick = () => noteStep(page - 1);
  find('forward').onclick = () => page === 4 ? showFocus(true) : noteStep(page + 1);
  find('clear').onclick = () => {
    find('clearNotes').returnValue = '';
    find('clearNotes').showModal();
  };
  find('clearNotes').onclose = () => {
    if (find('clearNotes').returnValue !== 'erase') return;
    notes.forEach(note => { note.textContent = ''; });
    noteStep(0);
  };
  noteStep(0);

  // Derive elapsed time from a deadline, even in a throttled background tab.
  let duration = 25 * 60000;
  let remaining = duration;
  let deadline = 0;
  let interval;
  const presets = document.querySelectorAll('.durations button');

  function paintTime() {
    const seconds = Math.ceil(remaining / 1000);
    const pad = value => String(value).padStart(2, '0');
    const label = pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60);
    find('time').textContent = label;
    find('miniTime').textContent = deadline ? label : '';
  }
  function halt(message, label) {
    clearInterval(interval);
    deadline = 0;
    for (const preset of presets) preset.disabled = false;
    find('timerMessage').textContent = message;
    find('toggle').textContent = label;
    paintTime();
  }
  function tick() {
    remaining = Math.max(0, deadline - Date.now());
    if (!remaining) halt('Session complete. Take a break.', 'Start again');
    else paintTime();
  }
  function begin() {
    deadline = Date.now() + (remaining || duration);
    for (const preset of presets) preset.disabled = true;
    find('timerMessage').textContent = 'Focusing. Keep this tab open.';
    find('toggle').textContent = 'Pause';
    tick();
    interval = setInterval(tick, 250);
  }
  find('toggle').onclick = () => {
    if (!deadline) begin();
    else {
      tick();
      if (remaining) halt('Your session is paused.', 'Resume');
    }
  };
  function resetTimer() {
    remaining = duration;
    halt('Pick one task. Ghost will stay quiet.', 'Start focus');
  }
  find('stop').onclick = resetTimer;
  for (const preset of presets) {
    preset.onclick = () => {
      for (const other of presets) other.setAttribute('aria-pressed', preset === other);
      duration = parseInt(preset.textContent, 10) * 60000;
      resetTimer();
    };
  }

  let breathing;
  find('breathe').onclick = () => {
    find('phase').textContent = 'Breathe in';
    find('pause').showModal();
    breathing = setInterval(() => {
      const phase = find('phase');
      phase.textContent = phase.textContent === 'Breathe in' ? 'Breathe out' : 'Breathe in';
    }, 4000);
  };
  find('pause').onclose = () => clearInterval(breathing);
  if (location.hash === '#breathe') find('breathe').click();
})();
