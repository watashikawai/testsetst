/**
 * Portfolio — minimal scripts.
 * No heavy animation or effects; only what supports readability and navigation.
 * 프로젝트: 내비 "프로젝트" 클릭 시 data-projects-url에서 목록을 불러와 렌더링.
 */

(function () {
  'use strict';

  var projectsLoaded = false;
  var projectsListEl = document.getElementById('projects-list');
  var projectsUrl = document.body && document.body.getAttribute('data-projects-url');

  function renderProject(project, index) {
    var article = document.createElement('article');
    article.className = 'project';
    article.id = 'project-' + (index + 1);

    var title = document.createElement('h3');
    title.className = 'project__title';
    title.textContent = project.name || '프로젝트';
    article.appendChild(title);

    var meta = document.createElement('div');
    meta.className = 'project__meta';
    var stack = document.createElement('span');
    stack.className = 'project__stack';
    stack.textContent = project.stack || 'HTML, CSS, JavaScript';
    meta.appendChild(stack);
    article.appendChild(meta);

    var body = document.createElement('div');
    body.className = 'project__body prose';

    if (project.description) {
      var p = document.createElement('p');
      p.textContent = project.description;
      body.appendChild(p);
    }

    var details = project.details || {};
    var sections = [
      { key: 'what', heading: '무엇인지' },
      { key: 'why', heading: '왜 이렇게 만들었는지' },
      { key: 'structure', heading: '구조' },
      { key: 'tradeoffs', heading: '트레이드오프' },
      { key: 'limits', heading: '한계와 개선 방향' }
    ];

    sections.forEach(function (s) {
      if (!details[s.key]) return;
      var h4 = document.createElement('h4');
      h4.className = 'project__subheading';
      h4.textContent = s.heading;
      body.appendChild(h4);
      var p = document.createElement('p');
      p.textContent = details[s.key];
      body.appendChild(p);
    });

    article.appendChild(body);

    var links = document.createElement('div');
    links.className = 'project__links';
    if (project.liveUrl) {
      var liveLink = document.createElement('a');
      liveLink.className = 'project__link';
      liveLink.href = project.liveUrl;
      liveLink.rel = 'noopener noreferrer';
      liveLink.target = '_blank';
      liveLink.textContent = '보기';
      links.appendChild(liveLink);
    }
    if (project.repoUrl) {
      var repoLink = document.createElement('a');
      repoLink.className = 'project__link';
      repoLink.href = project.repoUrl;
      repoLink.rel = 'noopener noreferrer';
      repoLink.textContent = '소스 코드';
      links.appendChild(repoLink);
    }
    article.appendChild(links);

    return article;
  }

  function loadProjects() {
    if (!projectsUrl || !projectsListEl || projectsLoaded) return;
    projectsLoaded = true;

    fetch(projectsUrl)
      .then(function (res) {
        if (!res.ok) throw new Error('프로젝트 목록을 불러오지 못했습니다.');
        return res.json();
      })
      .then(function (data) {
        if (!Array.isArray(data) || data.length === 0) return;
        projectsListEl.innerHTML = '';
        data.forEach(function (project, i) {
          projectsListEl.appendChild(renderProject(project, i));
        });
      })
      .catch(function () {
        projectsLoaded = false;
      });
  }

  document.querySelectorAll('.nav__link[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
      if (targetId === '#projects') {
        loadProjects();
      }
    });
  });
})();
