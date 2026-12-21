/* Start-up. */
labBindTools();
LAB.listeners.push(renderComparison);
const steppers=[...document.querySelectorAll('.viewer')].map(el=>new Stepper(el,el.dataset.mode));
labRecompute();
[...document.querySelectorAll('.arena-card')].forEach(el=>new Arena(el,el.dataset.mode));
arenaFrame();
