/**
 * 사과게임 — 1~9 숫자 사과를 드래그해 합이 10이 되면 두 사과가 사라짐
 */

(function () {
  'use strict';

  var NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  var TARGET_SUM = 10;

  /* 초기 사과 숫자: 여러 쌍이 10이 되도록 */
  var initialValues = [
    1, 9, 2, 8, 3, 7, 4, 6, 5, 5,
    1, 9, 2, 8, 3, 7, 4, 6
  ];

  var gameArea = document.getElementById('game-area');
  var scoreEl = document.getElementById('score');
  var resetBtn = document.getElementById('reset');

  var score = 0;
  var draggedEl = null;

  function createApple(value) {
    var el = document.createElement('div');
    el.className = 'apple';
    el.draggable = true;
    el.setAttribute('data-value', value);
    el.textContent = value;
    el.setAttribute('aria-label', '숫자 ' + value + ' 사과');

    el.addEventListener('dragstart', onDragStart);
    el.addEventListener('dragend', onDragEnd);
    el.addEventListener('dragover', onDragOver);
    el.addEventListener('dragleave', onDragLeave);
    el.addEventListener('drop', onDrop);

    return el;
  }

  function onDragStart(e) {
    draggedEl = e.target;
    e.target.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', e.target.getAttribute('data-value'));
    e.dataTransfer.setData('text/html', e.target.outerHTML);
  }

  function onDragEnd(e) {
    e.target.classList.remove('dragging');
    document.querySelectorAll('.apple.drag-over').forEach(function (node) {
      node.classList.remove('drag-over');
    });
    draggedEl = null;
  }

  function onDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    var target = e.target.closest('.apple');
    if (target && target !== draggedEl) {
      target.classList.add('drag-over');
    }
  }

  function onDragLeave(e) {
    var target = e.target.closest('.apple');
    if (target) {
      target.classList.remove('drag-over');
    }
  }

  function onDrop(e) {
    e.preventDefault();
    var target = e.target.closest('.apple');
    if (!target || !draggedEl || target === draggedEl) {
      target && target.classList.remove('drag-over');
      return;
    }
    target.classList.remove('drag-over');

    var a = parseInt(draggedEl.getAttribute('data-value'), 10);
    var b = parseInt(target.getAttribute('data-value'), 10);
    if (a + b !== TARGET_SUM) return;

    score += 1;
    scoreEl.textContent = score;

    target.classList.add('removing');
    draggedEl.classList.add('removing');

    setTimeout(function () {
      target.remove();
      draggedEl.remove();
      draggedEl = null;
    }, 300);
  }

  function render() {
    gameArea.innerHTML = '';
    initialValues.forEach(function (value) {
      gameArea.appendChild(createApple(value));
    });
  }

  function reset() {
    score = 0;
    scoreEl.textContent = '0';
    render();
  }

  resetBtn.addEventListener('click', reset);
  render();
})();
