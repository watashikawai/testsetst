/**
 * QNA — 질문 클릭 시 답변 열기/닫기
 */

(function () {
  'use strict';

  var questions = document.querySelectorAll('.qna__question');
  if (!questions.length) return;

  questions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var controlsId = this.getAttribute('aria-controls');
      var answer = controlsId ? document.getElementById(controlsId) : null;
      var item = this.closest('.qna__item');
      if (!answer || !item) return;

      var isOpen = this.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        this.setAttribute('aria-expanded', 'false');
        answer.hidden = true;
        item.removeAttribute('data-open');
      } else {
        this.setAttribute('aria-expanded', 'true');
        answer.hidden = false;
        item.setAttribute('data-open', '');
      }
    });
  });
})();
