'use strict';
(() => {
  const example = document.getElementById('policy-example');
  if (!example) return;
  const person = document.getElementById('example-person');
  const view = document.getElementById('example-view');
  const result = example.querySelector('.example-result');
  const label = document.getElementById('example-label');
  const title = document.getElementById('example-title');
  const output = document.getElementById('example-output');
  const boundary = document.getElementById('example-boundary');
  const controls = example.querySelector('.example-controls');
  if (!person || !view || !result || !label || !title || !output || !boundary || !controls) return;
  const render = () => {
    const denied = person.value === 'former';
    const corrected = view.value === 'corrected';
    result.dataset.denied = String(denied);
    label.textContent = denied ? 'Current access does not permit this request' : 'Current access permits this view';
    title.textContent = denied ? 'The historical date does not restore access' : corrected ? 'Corrected account of the same launch' : 'Recorded as of 4 March';
    output.textContent = denied
      ? 'The project history is not returned to this participant. Changing the requested date or restoring an old session does not reinstate their former permission.'
      : corrected
        ? 'The corrected forecast is 5,000 orders, recorded on 18 March. The earlier $100,000 approval remains a recorded event; the correction creates a reason to review it, not an automatic new budget decision.'
        : 'The retained forecast version says 50,000 orders. The associated budget approval is $100,000. The later correction does not belong inside this earlier recorded view.';
    boundary.textContent = denied
      ? 'A real system must also decide whether it may disclose the existence of restricted records. This public example reveals no private data.'
      : 'This reconstructs the database record. It does not prove what a particular person or agent received.';
  };
  person.addEventListener('change', render);
  view.addEventListener('change', render);
  // Browsers may restore form values without dispatching change events.
  window.addEventListener('pageshow', render);
  render();
  controls.hidden = false;
})();
