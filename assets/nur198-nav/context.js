/* Remember the module she is studying so a shared page (Mega Quiz, Medications ...) can send her back to it. */
(function(){
  var bar=document.querySelector('.n198ctx[data-module],.n198ctx[data-shared]'); if(!bar)return;
  var K='nur198-last-module', m=+bar.getAttribute('data-module');
  try{ if(m) sessionStorage.setItem(K,String(m)); else if(bar.hasAttribute('data-shared')) m=+sessionStorage.getItem(K); }catch(e){}
  if(!m)return;
  var here=bar.querySelector('.n198-mods a[href$="#m'+m+'"]'); if(here){here.classList.add('here');here.setAttribute('aria-current','true');}
  if(bar.hasAttribute('data-shared')){var b=bar.querySelector('.n198-back'); if(b){b.href=b.href.replace(/#.*$/,'#m'+m); b.textContent='← Back to Module '+m; b.hidden=false;}}
})();

/* Place the existing navigation, skim and answer controls in a single flow-layout toolbar. */
function dockN198StudyControls() {
  const nav = document.getElementById('navBtns');
  const skim = document.getElementById('skimBtn');
  const quizBar = document.querySelector('.bar:has(> #toggle), .bar:has(> button.toggle)');
  const visibleNav = nav && nav.style.display !== 'none' ? nav : null;
  if ((!visibleNav && !skim && !quizBar) || document.getElementById('n198-study-tools')) return;

  const dock = document.createElement('nav');
  dock.id = 'n198-study-tools';
  dock.className = 'n198-study-tools';
  dock.setAttribute('aria-label', 'Study controls');
  dock.setAttribute('data-absn-keep', '');

  const anchor = visibleNav || quizBar;
  if (anchor) anchor.before(dock);
  else document.body.prepend(dock);
  if (visibleNav) dock.append(visibleNav);
  if (skim) dock.append(skim);
  if (quizBar) {
    quizBar.classList.add('n198-docked-quiz');
    dock.append(quizBar);
  }
  document.documentElement.classList.add('n198-controls-docked');

  // Older pages attach drag handlers to these controls. Keep their normal clicks,
  // keyboard activation and navigation, while leaving the controls in the toolbar.
  const legacyControl = event => event.target.closest('#navBtns, #skimBtn');
  for (const type of ['pointerdown', 'mousedown', 'touchstart', 'dblclick']) {
    dock.addEventListener(type, event => {
      if (legacyControl(event)) event.stopPropagation();
    }, true);
  }
  dock.addEventListener('keydown', event => {
    if (legacyControl(event) && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'Escape'].includes(event.key)) {
      event.stopPropagation();
    }
  }, true);

  // A normal link at the end of a reading page brings the controls back into view.
  const footer = document.querySelector('.n198-foot');
  if (footer || quizBar) {
    const returnLink = document.createElement('a');
    returnLink.className = 'n198-controls-return';
    returnLink.href = '#n198-study-tools';
    returnLink.textContent = '↑ Study controls';
    if (footer) footer.before(returnLink);
    else dock.parentElement.append(returnLink);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', dockN198StudyControls);
} else {
  dockN198StudyControls();
}
