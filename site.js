(() => {
  "use strict";

  const byId = id => document.getElementById(id);
  const text = value => typeof value === "string" || typeof value === "number" ? String(value).trim() : "";
  const records = list => Array.isArray(list) ? list.filter(item => item && typeof item === "object") : [];

  // The unenhanced navigation is visible even if data.js or this script fails.
  const menu = document.querySelector(".primary-nav");
  const button = menu.querySelector(".nav-toggle");
  const narrow = matchMedia("(max-width: 46rem)");
  const expanded = () => button.getAttribute("aria-expanded") === "true";
  const setMenu = open => button.setAttribute("aria-expanded", String(open));
  button.hidden = false;
  button.addEventListener("click", () => setMenu(!expanded()));
  menu.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && expanded()) {
      setMenu(false);
      button.focus();
    }
  });
  function closeOutside(event) {
    if (expanded() && !menu.contains(event.target)) setMenu(false);
  }
  document.addEventListener("pointerdown", closeOutside);
  document.addEventListener("focusin", closeOutside);
  narrow.addEventListener("change", () => setMenu(false));
  window.addEventListener("pageshow", () => setMenu(false));

  // Links from the former single-page site still lead to their original content.
  if (document.body.dataset.page === "home") {
    const destinations = new Map([
      ["#dissertation", "research.html"], ["#working-papers", "research.html"],
      ["#publications", "research.html"], ["#work-in-progress", "research.html"],
      ["#research-projects", "research.html"], ["#conferences", "activities.html"],
      ["#honors-awards", "activities.html"], ["#paper-slides", "slides.html"]
    ]);
    function redirectLegacySection() {
      const path = destinations.get(location.hash);
      if (path) location.replace(path + location.search + location.hash);
      return Boolean(path);
    }
    if (redirectLegacySection()) return;
    window.addEventListener("hashchange", redirectLegacySection);
  }

  byId("footerYear").textContent = new Date().getFullYear();
  if (!window.loadSiteData || !window.siteURL) return;
  const data = window.loadSiteData();
  const url = window.siteURL;
  const { personal, contact } = data;

  function node(tag, className, value) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (value != null) el.textContent = text(value);
    return el;
  }

  function externalLink(className, label, href) {
    const link = node("a", className, label);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function linkedText(label, value, className = "") {
    const href = url(value);
    return href ? externalLink(className, label, href) : node("span", className, label);
  }

  // Build a complete section before replacing its readable HTML fallback.
  function render(sectionId, listId, items, renderItem) {
    const section = byId(sectionId);
    if (!section) return;
    const entries = records(items).map(renderItem);
    byId(listId).replaceChildren(...entries);
    section.hidden = !entries.length;
    const jump = document.querySelector('.section-links a[href="#' + sectionId + '"]');
    if (jump) jump.hidden = section.hidden;
  }

  byId("navName").textContent = personal.name;
  byId("footerName").textContent = personal.name;
  const email = /^[^\s@?#]+@[^\s@?#]+$/.test(contact.email.trim()) ? contact.email.trim() : "";
  const cv = url(contact.cv);
  document.querySelectorAll("[data-cv-link]").forEach(link => {
    link.hidden = !cv;
    if (cv) link.href = cv;
    else link.removeAttribute("href");
  });
  byId("footerEmail").hidden = !email;
  if (email) byId("footerEmail").href = "mailto:" + email;

  const profiles = [
    ["GitHub", url(contact.github, "external")],
    ["Google Scholar", url(contact.scholar, "external")],
    ["ORCID", url(contact.orcid, "external")]
  ].filter(([, href]) => href);

  function updateStructuredData() {
    const el = byId("siteStructuredData");
    if (!el || !profiles.length) return;
    try {
      const schema = JSON.parse(el.textContent);
      const person = schema["@graph"]?.find(item => item["@type"] === "Person");
      if (person) {
        person.sameAs = profiles.map(([, href]) => href);
        el.textContent = JSON.stringify(schema);
      }
    } catch {
      // A malformed metadata block must not interrupt the rest of the page.
    }
  }
  updateStructuredData();

  if (byId("hero")) {
    byId("heroName").textContent = personal.name;
    byId("heroTitle").textContent = personal.title;
    byId("heroAffiliation").textContent = text(data.education[0]?.school);
    byId("heroBio").textContent = personal.bio;
    const avatar = byId("heroAvatar");
    const src = url(personal.avatar, "avatar");
    const hideAvatar = () => { avatar.parentElement.hidden = true; };
    avatar.addEventListener("error", hideAvatar);
    if (!src) hideAvatar();
    else {
      avatar.alt = "Portrait of " + personal.name;
      if (avatar.getAttribute("src") !== src) avatar.src = src;
      else if (avatar.complete && !avatar.naturalWidth) hideAvatar();
    }

    const contacts = profiles.map(([label, href]) => externalLink("contact-link", label, href));
    if (email) {
      const link = node("a", "contact-link", email);
      link.href = "mailto:" + email;
      contacts.unshift(link);
    }
    byId("contactLinks").replaceChildren(...contacts);
    byId("contact").hidden = !contacts.length;

    const artwork = new Map([[1, "culture"], [2, "migration"], [3, "history"]]);
    render("research", "researchList", data.research, item => {
      const card = node("article", "research-card");
      if (artwork.has(item.id)) card.dataset.art = artwork.get(item.id);
      const title = node("h3", "research-card-title", item.title);
      const parts = title.textContent.split("Long-Run");
      if (parts.length === 2) title.replaceChildren(parts[0], node("span", "keep-together", "Long-Run"), parts[1]);
      card.append(title);
      if (text(item.description)) card.append(node("div", "research-card-desc", item.description));
      return card;
    });
    render("education", "eduList", data.education, entry => {
      const item = node("li", "edu-item");
      item.append(node("span", "edu-degree", entry.degree));
      if (entry.year) item.append(node("span", "edu-year", entry.year));
      item.append(node("span", "edu-school", entry.school));
      return item;
    });
  }

  // Author names and descriptions stay plain text, including local editor values.
  function addAuthors(parent, className, authors, separator, prefix = "") {
    const list = Array.isArray(authors) ? authors : [authors];
    const names = list.map(a => typeof a === "string" ? { name: a } : a).filter(a => text(a?.name));
    if (!names.length) return;
    const row = node("div", className);
    row.append(prefix);
    names.forEach((author, i) => {
      if (i) row.append(separator);
      const href = url(author.url);
      if (author.self) row.append(node("strong", "author-self", author.name));
      else if (href) row.append(externalLink("author-link", author.name, href));
      else row.append(text(author.name));
    });
    parent.append(row);
  }

  function addLinks(article, type, links) {
    const row = node("div", type + "-links");
    for (const [label, value] of links) {
      const href = url(value);
      if (!href) continue;
      if (type === "pub" && row.childElementCount) row.append(" · ");
      row.append(externalLink(type + "-link", label, href));
    }
    if (row.childElementCount) article.append(row);
  }

  render("working-papers", "wpList", data.workingPapers, (paper, i) => {
    const article = node("article", "wp-item");
    const header = node("div", "wp-header");
    const main = node("div", "wp-main");
    const title = node("h3", "wp-title");
    title.append(linkedText(paper.title, paper.link));
    main.append(title);
    addAuthors(main, "wp-authors", paper.authors, " & ");
    header.append(main);
    if (paper.year) header.append(node("div", "wp-status", paper.year));
    article.append(header);
    addLinks(article, "wp", [["Paper", paper.link], ["SSRN", paper.ssrn], ["PDF", paper.fullText]]);

    const notes = (Array.isArray(paper.notes) ? paper.notes : [paper.notes]).map(text).filter(Boolean);
    if (notes.length) {
      const list = node("ul", "wp-notes");
      list.append(...notes.map(note => node("li", "wp-note", note)));
      article.append(list);
    }
    if (text(paper.abstract)) {
      const toggle = node("button", "wp-abstract-toggle", "Abstract");
      const abstract = node("div", "wp-abstract", paper.abstract);
      abstract.id = "wp-abstract-" + i;
      abstract.hidden = true;
      toggle.type = "button";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", abstract.id);
      toggle.addEventListener("click", () => {
        abstract.hidden = !abstract.hidden;
        toggle.setAttribute("aria-expanded", String(!abstract.hidden));
        toggle.textContent = abstract.hidden ? "Abstract" : "Hide Abstract";
      });
      article.append(toggle, abstract);
    }
    return article;
  });

  render("publications", "pubList", data.publications, paper => {
    const article = node("article", "pub-item");
    const title = node("h3", "pub-title");
    title.append(linkedText(paper.title, paper.link));
    article.append(title);
    addAuthors(article, "pub-authors", paper.authors, "; ");
    if (paper.journal || paper.year) {
      const meta = node("div", "pub-meta");
      if (paper.journal) meta.append(node("span", "pub-journal", paper.journal));
      if (paper.year) meta.append((paper.journal ? ", " : "") + text(paper.year));
      article.append(meta);
    }
    addLinks(article, "pub", [["DOI", paper.link], ["PDF", paper.fullText]]);
    return article;
  });

  render("work-in-progress", "wipGrid", data.workInProgress, project => {
    const article = node("article", "wip-item-simple");
    article.append(node("h3", "wip-item-title", project.title));
    addAuthors(article, "wip-item-coauthors", project.coauthors, " & ", "with ");
    return article;
  });

  render("research-projects", "projectList", data.researchProjects, project => {
    const article = node("article", "project-item");
    const heading = node("div", "project-heading");
    heading.append(node("h3", "project-title", project.title));
    if (project.year) heading.append(node("div", "project-year", project.year));
    article.append(heading);
    const meta = [project.role, project.funder, project.projectNo && "Project No. " + text(project.projectNo)]
      .map(text).filter(Boolean);
    if (meta.length) article.append(node("div", "project-meta", meta.join(" · ")));
    return article;
  });

  render("conferences", "confList", data.conferences, conference => {
    const item = node("div", "conf-item");
    const year = text(conference.year || conference.date).match(/\b\d{4}\b/);
    const details = node("div", "conf-content");
    details.append(node("span", "conf-title", conference.conference));
    item.append(node("div", "conf-year", year?.[0]), details);
    return item;
  });

  if (byId("honors-awards")) {
    const byYear = new Map();
    for (const award of data.honorsAwards) {
      if (!text(award.title)) continue;
      const year = text(award.year);
      if (!byYear.has(year)) byYear.set(year, []);
      byYear.get(year).push(award);
    }
    const awards = Array.from(byYear).sort(([a],[b]) => Number(b) - Number(a));
    render("honors-awards", "honorsList", awards, ([year, entries]) => {
      const row = node("div", "honors-row");
      const content = node("p", "honors-content");
      entries.forEach((award, i) => {
        if (i) content.append(node("br"));
        const name = linkedText(award.title, url(award.url, "external"), "honors-name");
        if (award.titleZh) name.title = text(award.titleZh);
        content.append(name);
        if (award.institution) content.append(" ", node("span", "honors-institution", "(" + text(award.institution) + ")"));
      });
      row.append(node("div", "honors-year", year), content);
      return row;
    });
  }

  if (byId("dissertation")) renderDissertation(data.dissertation);

  function renderDissertation(thesis) {
    const overallStages = ["Topic", "Proposal", "Midterm", "Review", "Defense"];
    const paperStages = ["Topic", "Data", "Analysis", "Writing", "Complete"];
    const labels = { done: "Completed", current: "In progress", pending: "Pending", unknown: "Not updated" };

    function steps(list, stages, progress, numbered = false) {
      const states = stages.map(stage => progress[stage.toLowerCase()]);
      const valid = state => ["done", "current", "pending"].includes(state);
      const fallback = states.some(valid) ? "pending" : "unknown";
      const items = stages.map((stage, index) => {
        const state = valid(states[index]) ? states[index] : fallback;
        const item = node("li", (numbered ? "dissertation-step" : "dissertation-paper-stage") + " is-" + state);
        const label = stage === "Writing" ? "Writing and revision" : stage;
        item.title = label + ": " + labels[state];
        item.setAttribute("aria-label", item.title);
        if (state === "current") item.setAttribute("aria-current", "step");
        if (numbered) {
          const marker = node("span", "dissertation-step-index", state === "done" ? "✓" : index + 1);
          marker.setAttribute("aria-hidden", "true");
          item.append(marker, node("span", "dissertation-step-label", stage));
        } else item.textContent = stage;
        return item;
      });
      list.replaceChildren(...items);
      const current = stages.filter((_, i) => states[i] === "current");
      const count = states.filter(state => state === "done").length;
      if (count === stages.length) return "Completed";
      if (current.length) return current.join(", ");
      if (fallback === "unknown") return "Not updated";
      return count ? count + " of " + stages.length + " stages completed" : "Not started";
    }

    const topic = text(thesis.topic || thesis.title);
    const heading = byId("dissertationTopic");
    heading.textContent = topic ? "Topic: " + topic : "Topic to come";
    heading.classList.toggle("is-placeholder", !topic);
    byId("dissertationStatus").textContent = text(thesis.status) || "Not updated";
    const summary = byId("dissertationSummary");
    summary.textContent = text(thesis.summary);
    summary.hidden = !summary.textContent;
    const overall = new Map();
    for (const step of records(thesis.milestones)) {
      const label = text(step.label).toLowerCase();
      overall.set(label === "topic selection" ? "topic" : label, step.status);
    }
    const progress = { ...Object.fromEntries(overall), ...thesis.overall?.progress };
    steps(byId("dissertationMilestones"), overallStages, progress, true);

    // Keep the original three rows and first paper's published progress as defaults.
    const papers = records(Array.isArray(thesis.papers) ? thesis.papers : thesis.chapters);
    const rows = Array.from({ length: Math.max(3, papers.length) }, (_, index) => {
      const paper = papers[index] || {};
      const title = text(paper.title) || "Paper " + (index + 1);
      const row = node("li", "dissertation-paper-row");
      const list = node("ol", "dissertation-paper-progress");
      const fallback = index === 0 ? { topic: "done", data: "current" } : {};
      const status = steps(list, paperStages, paper.progress ?? fallback);
      list.setAttribute("aria-label", title + ": " + status);
      row.append(linkedText(title, paper.link, "dissertation-paper-title"), list);
      return row;
    });
    byId("dissertationPaperList").replaceChildren(...rows);

    const updates = byId("dissertationUpdate");
    const updated = text(thesis.updated);
    updates.textContent = [updated && "Updated " + updated, text(thesis.latestUpdate)].filter(Boolean).join(" · ");
    updates.hidden = !updates.textContent;
    const href = url(thesis.link);
    const link = byId("dissertationLink");
    link.hidden = !href;
    if (href) {
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  }
})();
