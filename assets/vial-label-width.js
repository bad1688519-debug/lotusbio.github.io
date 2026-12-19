(() => {
  const panel = document.getElementById('vial-wrap');
  if (!panel) return;
  const diameter = document.getElementById('vial-diameter');
  const gap = document.getElementById('vial-gap');
  const width = document.getElementById('wrap-width');
  const note = document.getElementById('wrap-note');

  function render() {
    const circumference = Math.PI * diameter.valueAsNumber;
    const seam = gap.valueAsNumber;
    if (!Number.isFinite(circumference) || circumference <= 0) {
      width.value = 'Enter a diameter';
      note.textContent = 'Use an outside diameter greater than zero.';
    } else if (!Number.isFinite(seam) || seam < 0 || seam >= circumference) {
      width.value = 'Check the gap';
      note.textContent = 'Use zero or a positive gap smaller than the circumference.';
    } else {
      const mm = value => value < 0.005 ? 'Under 0.01 mm' : value.toFixed(2) + ' mm';
      width.value = mm(circumference - seam);
      note.textContent = 'Full circumference ≈ ' + mm(circumference);
    }
  }
  panel.addEventListener('input', render);
  render();
  panel.hidden = false;
})();
