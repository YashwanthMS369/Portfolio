/*
 * Renders the page from window.SITE (data/site.js).
 * You should not need to edit this file to change content.
 */
(function () {
  "use strict";

  const site = window.SITE;
  if (!site) {
    console.error("data/site.js did not load.");
    return;
  }

  // ---------- helpers ----------
  const $ = (sel) => document.querySelector(sel);

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function list(items, render) {
    return (items || []).map(render).join("");
  }

  function externalLink(url, label, className = "") {
    return `<a class="${className}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
  }

  // ---------- simple fields ----------
  document.querySelectorAll("[data-field]").forEach((el) => {
    el.textContent = site[el.dataset.field] || "";
  });
  document.querySelectorAll('[data-href="resume"]').forEach((el) => {
    el.href = site.resume;
  });
  document.title = `${site.name} | Portfolio`;
  $("#year").textContent = new Date().getFullYear();

  // ---------- photo: try each file name in order ----------
  const photo = $("#hero-photo");
  const photoFiles = [].concat(site.photo || []);
  let photoIndex = 0;
  photo.alt = `Photo of ${site.name}`;
  photo.addEventListener("error", () => {
    photoIndex += 1;
    if (photoIndex < photoFiles.length) photo.src = photoFiles[photoIndex];
    else photo.hidden = true;
  });
  if (photoFiles.length) photo.src = photoFiles[0];
  else photo.hidden = true;

  // ---------- links ----------
  const links = [];
  if (site.links?.github) links.push(externalLink(site.links.github, "GitHub"));
  if (site.links?.linkedin) links.push(externalLink(site.links.linkedin, "LinkedIn"));
  if (site.email) links.push(`<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`);
  $("#hero-links").innerHTML = links.map((l) => `<li>${l}</li>`).join("");
  $("#contact-list").innerHTML = links.map((l) => `<li>${l}</li>`).join("");

  // ---------- highlights ----------
  $("#highlights").innerHTML = list(
    site.highlights,
    (h) => `<li><strong>${esc(h.value)}</strong><span>${esc(h.label)}</span></li>`
  );

  // ---------- about ----------
  $("#about-text").innerHTML = list(site.about, (p) => `<p>${esc(p)}</p>`);

  // ---------- projects ----------
  $("#project-list").innerHTML = list(site.projects, (p) => {
    const image = p.image
      ? `<figure class="project-image"><img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy" /></figure>`
      : "";
    const metrics = p.metrics?.length
      ? `<ul class="metrics">${list(p.metrics, (m) => `<li><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></li>`)}</ul>`
      : "";
    const points = p.points?.length ? `<ul class="points">${list(p.points, (x) => `<li>${esc(x)}</li>`)}</ul>` : "";
    const tags = p.tags?.length ? `<ul class="tags">${list(p.tags, (t) => `<li>${esc(t)}</li>`)}</ul>` : "";
    const plinks = p.links?.length
      ? `<p class="project-links">${list(p.links, (l) => externalLink(l.url, l.label, "text-link"))}</p>`
      : "";
    return `
      <article class="project${p.image ? " has-image" : ""}">
        <header class="project-header">
          <h3>${esc(p.title)}</h3>
          <p class="meta">${esc(p.context)}${p.date ? ` <span class="date">${esc(p.date)}</span>` : ""}</p>
        </header>
        <div class="project-body">
          <div class="project-text">
            <p>${esc(p.summary)}</p>
            ${metrics}
            ${points}
            ${tags}
            ${plinks}
          </div>
          ${image}
        </div>
      </article>`;
  });

  // ---------- experience ----------
  $("#experience-list").innerHTML = list(
    site.experience,
    (e) => `
      <li class="job">
        <div class="job-period">${esc(e.period)}</div>
        <div class="job-detail">
          <h3>${esc(e.role)}</h3>
          <p class="meta">${esc(e.company)}${e.location ? `, ${esc(e.location)}` : ""}</p>
          <ul class="points">${list(e.points, (x) => `<li>${esc(x)}</li>`)}</ul>
        </div>
      </li>`
  );

  $("#industry-list").innerHTML = list(
    site.industryProjects,
    (a) => `
      <li class="app-card">
        <img src="${esc(a.image)}" alt="${esc(a.title)} screenshot" loading="lazy" />
        <div class="app-card-body">
          <h4>${esc(a.title)}</h4>
          <p>${esc(a.description)}</p>
          ${a.link ? externalLink(a.link, "Watch demo", "text-link") : ""}
        </div>
      </li>`
  );

  // ---------- education and skills ----------
  $("#education-list").innerHTML = list(
    site.education,
    (e) => `
      <li>
        <h3>${esc(e.degree)}</h3>
        <p>${esc(e.school)}</p>
        <p class="meta">${esc(e.period)}</p>
        ${e.details ? `<p class="meta">${esc(e.details)}</p>` : ""}
      </li>`
  );

  $("#skills-list").innerHTML = list(
    site.skills,
    (s) => `<div><dt>${esc(s.group)}</dt><dd><ul class="tags">${list(s.items, (i) => `<li>${esc(i)}</li>`)}</ul></dd></div>`
  );

  // ---------- mobile menu ----------
  const toggle = $(".nav-toggle");
  const nav = $("#site-nav");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }
  });
})();
