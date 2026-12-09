const profile = window.academicProfile;
const currentLanguage = new URLSearchParams(location.search).get("lang") === "zh" ? "zh" : "en";
const copy = {
  en: {
    home: "Homepage",
    about: "About Me",
    interests: "Research Interests",
    news: "News",
    education: "Education",
    experiences: "Research Experience",
    "open-source": "Open Source",
    "tech-report": "Technical Reports",
    publications: "Selected Publications",
    equalContribution: "Co-first author",
    equalContributionNote: "† indicates co-first authorship.",
    morePublications: "More Publications",
    fullList: "Full List",
    "honors-awards": "Honors & Awards",
    grants: "Grants",
    scholarships: "Scholarships",
    competitions: "Competitions",
    patents: "Patents",
    "invited-talks": "Invited Talks",
    "academic-services": "Academic Services",
    journals: "Journal Reviewer",
    spc: "Senior Program Committee (SPC)",
    pc: "Program Committee Member / Reviewer",
    sections: "Sections",
    menu: "Toggle section navigation",
    contact: "Contact and academic profiles",
    skip: "Skip to content",
    pending: "Details pending",
    pendingFigure: "Figure pending",
    visitorMap: "Visitor Map",
    views: "Total Views",
    visitors: "Unique Visitors",
    email: "Email",
    github: "GitHub",
    scholar: "Google Scholar",
    xiaohongshu: "Xiaohongshu",
    wechat: "WeChat",
    wechatCopy: "Copy WeChat ID",
    wechatCopied: "Copied",
    csdn: "CSDN",
    cv: "CV",
    project: "Homepage",
    code: "GitHub",
    citations: "Google Scholar",
    demo: "Demo",
    slides: "Slides",
    advisor: "Advisor",
    mentor: "Mentor",
  },
  zh: {
    home: "首页",
    about: "关于我",
    interests: "研究兴趣",
    news: "近期动态",
    education: "教育背景",
    experiences: "研究经历",
    "open-source": "开源工作",
    "tech-report": "技术报告",
    publications: "代表论文",
    equalContribution: "共同第一作者",
    equalContributionNote: "† 表示共同第一作者。",
    morePublications: "更多论文",
    fullList: "完整列表",
    "honors-awards": "荣誉奖项",
    grants: "科研资助",
    scholarships: "奖学金",
    competitions: "竞赛",
    patents: "专利",
    "invited-talks": "受邀报告",
    "academic-services": "学术服务",
    journals: "期刊审稿",
    spc: "高级程序委员会成员",
    pc: "程序委员会成员与审稿",
    sections: "站内导航",
    menu: "展开或收起导航",
    contact: "联系与学术主页",
    skip: "跳至正文",
    pending: "资料待补",
    pendingFigure: "配图待补",
    visitorMap: "访客地图",
    views: "总访问次数",
    visitors: "独立访客",
    email: "邮箱",
    github: "GitHub",
    scholar: "Google Scholar",
    xiaohongshu: "小红书",
    wechat: "微信",
    wechatCopy: "复制微信号",
    wechatCopied: "已复制",
    csdn: "CSDN",
    cv: "个人简历",
    project: "项目主页",
    code: "代码",
    citations: "引用",
    demo: "演示",
    slides: "演示文稿",
    advisor: "导师",
    mentor: "导师",
  },
}[currentLanguage];

const sections = [
  { id: "about-me", label: "about", navEn: "About me", render: renderAbout },
  { id: "news", icon: "🔥", render: renderNews, visible: () => hasEntries(profile.news) },
  { id: "education", icon: "📖", render: () => renderDated(profile.education), visible: () => hasEntries(profile.education) },
  { id: "experiences", icon: "💻", navEn: "Experiences", render: () => renderDated(profile.experience), visible: () => hasEntries(profile.experience) },
  { id: "open-source", icon: "🛠️", render: renderOpenSource, visible: () => hasEntries(profile.openSource?.projects) },
  { id: "tech-report", icon: "📄", render: () => renderWorks(profile.reports), visible: () => hasEntries(profile.reports) },
  { id: "publications", icon: "📝", navEn: "Publications", render: renderPublications, visible: () => hasEntries(profile.publications) || hasEntries(profile.morePublications) },
  { id: "honors-awards", icon: "🏆", render: () => renderGroups(profile.honors, profile.honorSummaries), visible: () => hasGroups(profile.honors) },
  { id: "invited-talks", icon: "🎤", render: () => renderInlineList(profile.talks), visible: () => hasEntries(profile.talks) },
  { id: "academic-services", icon: "🔍", render: () => renderGroups(profile.services), visible: () => hasGroups(profile.services) },
];
const icons = {
  email: "envelope",
  github: "github",
  scholar: "graduation-cap",
  xiaohongshu: "book",
  wechat: "weixin",
  csdn: "code",
  cv: "file-alt",
  project: "home",
  code: "github",
  citations: "graduation-cap",
  demo: "play",
  slides: "file-alt",
};

const visibleNav = document.querySelector("#section-nav");
const overflowNav = document.querySelector("#overflow-nav");
const menu = document.querySelector("#menu-toggle");
const languageSwitch = document.querySelector("#language-switch");

function localized(value) {
  if (typeof value === "string" || typeof value === "number") return String(value);
  const fallback = currentLanguage === "zh" ? "en" : "zh";
  return value?.[currentLanguage] || value?.[fallback] || "";
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function link(label, destination, className) {
  const node = element("a", className, label);
  node.setAttribute("href", destination);
  return node;
}

function icon(key) {
  const node = element("img", "site-icon");
  node.src = "./assets/icons/" + icons[key] + ".svg";
  node.alt = "";
  node.setAttribute("aria-hidden", "true");
  return node;
}

function pending(label = copy.pending) {
  return element("span", "pending", label);
}

function hasEntries(items) {
  return items?.some((item) => localized(item.title));
}

function hasGroups(groups) {
  return Object.values(groups || {}).some(hasEntries);
}

function renderedList(items, renderItem, className) {
  const list = element("ul", className);
  for (const item of items || []) {
    if (localized(item.title)) list.append(renderItem(item));
  }
  if (!list.childElementCount && profile.showPending) {
    const row = element("li");
    row.append(pending());
    list.append(row);
  }
  return list;
}

function contactItem(key, url, compact = false) {
  let content;
  if (url) {
    const destination = key === "email" ? "mailto:" + url : url;
    content = link("", destination);
  } else {
    content = element("span", "pending");
  }
  content.append(icon(key));
  if (compact) content.setAttribute("aria-label", copy[key]);
  else content.append(" " + copy[key]);
  return content;
}

function wechatButton(id, compact = false) {
  const button = element("button", compact ? "author-contact-copy--icon" : "author-contact-copy");
  button.type = "button";
  button.title = id;
  button.setAttribute("aria-label", copy.wechatCopy + ": " + id);
  const status = element("span");
  status.setAttribute("role", "status");
  button.append(icon("wechat"));
  if (!compact) button.append(" " + copy.wechat);
  button.append(status);

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(id);
      status.textContent = " · " + copy.wechatCopied;
    } catch {
      status.textContent = " · " + id;
    }
  });
  return button;
}

function renderProfile(name) {
  const rail = document.querySelector("#profile-card");
  const avatar = element("div", "author__avatar");
  const fallback = element("span", "portrait-pending", name.charAt(0));
  fallback.setAttribute("aria-hidden", "true");
  avatar.append(fallback);
  if (profile.photo) {
    const photo = element("img", "author__avatar");
    photo.alt = name;
    photo.addEventListener("error", () => {
      photo.remove();
      fallback.hidden = false;
    }, { once: true });
    photo.src = profile.photo;
    fallback.hidden = true;
    avatar.append(photo);
  }

  const content = element("div", "author__content");
  const heading = element("h3", "author__name", name);
  if (currentLanguage === "en" && profile.name?.zh && profile.name.zh !== name) {
    const nativeName = element("span", "native-name", "(" + profile.name.zh + ")");
    nativeName.lang = "zh-CN";
    heading.append(" ", nativeName);
  }
  const tagline = [profile.role, profile.affiliation].map(localized).filter(Boolean);
  content.append(heading, element("p", "author__bio", tagline.join(" @ ")));

  const full = element("ul", "author__contact-list social-icons");
  full.setAttribute("aria-label", copy.contact);
  const mobile = element("div", "author__urls_sm social-icons");
  for (const key of ["email", "github", "scholar", "xiaohongshu", "wechat", "csdn", "cv"]) {
    const value = profile.links?.[key];
    const wechatId = key === "wechat" && !value ? profile.links?.wechatId : "";
    if (!value && !wechatId && (!profile.showPending || key === "cv")) continue;
    const row = element("li");
    row.append(wechatId ? wechatButton(wechatId) : contactItem(key, value));
    full.append(row);
    mobile.append(wechatId ? wechatButton(wechatId, true) : contactItem(key, value, true));
  }
  const mobileWrapper = element("div", "author__urls-wrapper");
  mobileWrapper.append(mobile);
  rail.replaceChildren(avatar, content, full, mobileWrapper);
}

function renderAbout() {
  const block = element("div", "compact-section");
  const academicBio = element("p");
  const bio = localized(profile.bio);
  for (const part of Array.isArray(bio) ? bio : [bio]) {
    if (part) academicBio.append(part.url ? link(part.label, part.url) : part);
  }
  if (academicBio.hasChildNodes()) block.append(academicBio);

  const internships = localized(profile.internshipBio);
  if (internships) block.append(element("p", "", internships));

  if (hasEntries(profile.interests)) {
    const list = renderedList(profile.interests, (interest) => {
      const row = element("li");
      row.append(element("strong", "", localized(interest.title)));
      if (localized(interest.description)) row.append(" — " + localized(interest.description));
      return row;
    });
    block.append(element("h3", "research-interests", copy.interests + "："), list);
  }
  const goal = localized(profile.researchGoal);
  const availability = localized(profile.availability);
  if (goal) block.append(element("p", "", goal));
  if (availability) block.append(element("p", "availability", "🔍 " + availability));
  return block;
}

function inlineEntry(item) {
  const row = element("li");
  const date = localized(item.dates);
  if (date) row.append(element("em", "", date), ": ");
  const title = localized(item.title);
  const titleNode = item.url ? link(title, item.url) : title;
  if (item.emphasis) {
    const strong = element("strong");
    strong.append(titleNode);
    row.append(strong);
  } else {
    row.append(titleNode);
  }
  if (localized(item.organization)) row.append(", " + localized(item.organization));
  if (localized(item.description)) row.append(" " + localized(item.description));
  for (const key of ["slides", "demo"]) {
    if (item[key]) row.append(" · ", link(copy[key], item[key]));
  }
  return row;
}

function renderNews() {
  const block = element("div", "news-scroll compact-section");
  block.append(renderedList(profile.news, inlineEntry));
  return block;
}

function renderOpenSource() {
  const block = element("div", "compact-section");
  const intro = localized(profile.openSource?.intro);
  if (intro) block.append(element("p", "", intro));

  const projects = renderedList(profile.openSource?.projects, (project) => {
    const row = inlineEntry(project);
    if (project.starBadge) {
      const badge = element("img", "open-source-stars");
      badge.src = project.starBadge;
      badge.alt = "GitHub Stars: " + project.stars;
      row.append(badge);
    }
    return row;
  });
  block.append(projects);
  return block;
}

function renderInlineList(items) {
  const block = element("div", "compact-section");
  block.append(renderedList(items, inlineEntry));
  return block;
}

function logo(details) {
  const image = element("img", "org-logo");
  image.src = details.src;
  image.alt = localized(details.alt);
  image.loading = "lazy";
  if (Number.isFinite(details.width)) image.style.width = details.width + "em";
  return image;
}

function datedEntry(item) {
  const row = element("li");
  const paragraph = element("p");
  const titleRow = element("span", "dated-title");
  const date = localized(item.dates);
  if (date) titleRow.append(element("strong", "", date), " | ");
  if (item.logo?.src) titleRow.append(logo(item.logo), " ");
  else if (profile.showPending) {
    const slot = element("span", "org-logo-slot");
    slot.setAttribute("aria-hidden", "true");
    titleRow.append(slot, " ");
  }
  const title = localized(item.title);
  const strong = element("strong");
  strong.append(item.url ? link(title, item.url) : title);
  titleRow.append(strong);
  paragraph.append(titleRow);
  for (const line of [item.organization, item.description].map(localized).filter(Boolean)) {
    paragraph.append(element("br"), element("span", "dated-detail", line));
  }
  for (const key of ["advisor", "mentor"]) {
    const person = item[key];
    const name = localized(person?.name);
    if (!name) continue;
    const detail = element("span", "dated-detail", copy[key] + ": ");
    detail.append(person.url ? link(name, person.url) : name);
    paragraph.append(element("br"), detail);
  }
  row.append(paragraph);
  return row;
}

function renderDated(items) {
  const block = element("div", "compact-section");
  block.append(renderedList(items, datedEntry));
  return block;
}

function renderWorkBody(item) {
  const block = element("div", "work-body");
  if (!item) {
    const row = element("div", "work-title-row");
    row.append(pending());
    block.append(row);
    return block;
  }

  const titleRow = element("div", "work-title-row");
  const title = element("strong", "paper-title");
  const titleText = localized(item.title);
  title.append(item.paper ? link(titleText, item.paper) : titleText);
  titleRow.append(title);
  if (item.logo?.src) titleRow.append(logo(item.logo));
  block.append(titleRow);

  const authors = Array.isArray(item.authors) ? item.authors : [{ name: item.authors }];
  const profileNames = [profile.name, profile.name?.en, profile.name?.zh];
  const byline = element("span", "paper-authors");
  for (const entry of authors) {
    const author = typeof entry === "string" ? { name: entry } : entry;
    const name = localized(author.name);
    if (!name) continue;
    if (byline.hasChildNodes()) byline.append(", ");
    const label = author.url ? link(name, author.url) : name;
    if (profileNames.includes(name)) {
      const highlight = element("strong");
      highlight.append(label);
      byline.append(highlight);
    } else {
      byline.append(label);
    }
    if (author.equalContribution) {
      const mark = element("sup", "", "†");
      mark.title = copy.equalContribution;
      mark.setAttribute("aria-label", copy.equalContribution);
      byline.append(mark);
    }
  }
  if (byline.hasChildNodes()) block.append(byline);
  const venue = [item.venue, item.year, item.contribution].map(localized).filter(Boolean).join(" · ");
  if (venue) block.append(element("span", "paper-venue", venue));

  const badges = element("div", "work-badges");
  for (const key of ["project", "code", "citations", "demo", "slides"]) {
    if (!item[key]) continue;
    const badge = link("", item[key], "paper-link-badge homepage-badge");
    badge.append(icon(key), " " + copy[key]);
    badges.append(badge);
  }
  if (badges.childElementCount) block.append(badges);
  if (localized(item.description)) block.append(element("p", "work-summary", localized(item.description)));
  return block;
}

function workCard(item, showFigures) {
  const card = element("article", "work-card");
  if (showFigures && item?.image) {
    const figure = item.paper ? link("", item.paper, "work-figure") : element("div", "work-figure");
    const image = element("img");
    image.src = item.image;
    image.alt = localized(item.imageAlt) || localized(item.title);
    image.loading = "lazy";
    figure.append(image);
    card.append(figure);
  } else if (showFigures && profile.showPending) {
    const figure = element("div", "work-figure figure-pending");
    figure.append(pending(copy.pendingFigure));
    card.append(figure);
  } else {
    card.classList.add("work-without-figure");
  }
  card.append(renderWorkBody(item));
  return card;
}

function renderWorks(items, { showFigures = true } = {}) {
  const list = element("div", "work-list");
  for (const item of items || []) {
    if (localized(item.title)) list.append(workCard(item, showFigures));
  }
  if (!list.childElementCount && profile.showPending) list.append(workCard(null, showFigures));
  return list;
}

function renderPublications() {
  const block = document.createDocumentFragment();
  const papers = [...(profile.publications || []), ...(profile.morePublications || [])];
  if (papers.some((paper) => Array.isArray(paper.authors) && paper.authors.some((author) => author.equalContribution))) {
    block.append(element("p", "", copy.equalContributionNote));
  }
  block.append(renderWorks(profile.publications, { showFigures: false }));
  if (hasEntries(profile.morePublications)) {
    const heading = element("h3", "subsection-heading", copy.morePublications);
    heading.id = "more-publications";
    const list = renderedList(profile.morePublications, (item) => {
      const row = element("li");
      row.append(renderWorkBody(item));
      return row;
    }, "more-works-list");
    block.append(heading, list);
  }
  const note = localized(profile.publicationNote);
  if (note) block.append(element("hr"), element("p", "", note));
  return block;
}

function renderGroups(groups, summaries) {
  const block = element("div", "compact-section");
  for (const [name, items] of Object.entries(groups)) {
    if (!hasEntries(items) && !profile.showPending) continue;
    const heading = element("h3", "", copy[name]);
    heading.id = name;
    block.append(heading, renderedList(items, inlineEntry));
    const summary = localized(summaries?.[name]);
    if (summary) block.append(element("p", "", summary));
  }
  return block;
}

function renderFooter(name) {
  const block = document.createDocumentFragment();
  const rule = element("hr", "footer-rule");
  const footer = element("footer", "homepage-footer");
  footer.append(element("p", "", "© " + new Date().getFullYear() + " " + name));
  const visitors = profile.visitors;
  if (profile.showPending || visitors?.mapImage || visitors?.views || visitors?.unique) {
    const stats = element("p", "visitor-totals");
    stats.append(copy.views + ": " + (visitors?.views || "—") + " | " +
      copy.visitors + ": " + (visitors?.unique || "—"));
    footer.append(stats);
    if (visitors?.mapImage) {
      const map = visitors.mapUrl ? link("", visitors.mapUrl, "visitor-map") : element("div", "visitor-map");
      const image = element("img");
      image.alt = copy.visitorMap;
      image.src = visitors.mapImage;
      image.loading = "lazy";
      map.append(image);
      footer.append(map);
    }
  }
  block.append(rule, footer);
  return block;
}

function navItem(label, href, home = false) {
  const item = element("li", home
    ? "masthead__menu-item masthead__menu-item--lg masthead__menu-home-item"
    : "masthead__menu-item");
  item.append(link(label, href));
  return item;
}

function renderSection(section) {
  const title = copy[section.label || section.id];
  const anchor = element("span", "anchor");
  anchor.id = section.id;
  const anchorLine = element("p");
  anchorLine.append(anchor);
  const heading = element("h1", "", (section.icon ? section.icon + " " : "") + title);
  if (section.id === "publications" && (profile.links.scholar || profile.showPending)) {
    const full = profile.links.scholar ? link(copy.fullList, profile.links.scholar) : pending(copy.fullList);
    heading.append("（", full, "）");
  }
  const block = document.createDocumentFragment();
  block.append(anchorLine, heading, section.render());
  return block;
}

function fitNavigation() {
  while (overflowNav.firstElementChild) visibleNav.append(overflowNav.firstElementChild);
  const container = visibleNav.parentElement;
  const reserve = 45;
  if (visibleNav.offsetWidth > container.clientWidth) {
    while (visibleNav.children.length > 1 && visibleNav.offsetWidth > container.clientWidth - reserve) {
      overflowNav.prepend(visibleNav.lastElementChild);
    }
  }
  menu.hidden = !overflowNav.childElementCount;
  if (menu.hidden) {
    overflowNav.hidden = true;
    menu.setAttribute("aria-expanded", "false");
  }
}

function updateLanguageLink() {
  const toChinese = currentLanguage === "en";
  const destination = new URL(location.href);
  if (toChinese) destination.searchParams.set("lang", "zh");
  else destination.searchParams.delete("lang");

  languageSwitch.href = destination.href;
  languageSwitch.lang = toChinese ? "zh-CN" : "en";
  languageSwitch.hreflang = languageSwitch.lang;
  languageSwitch.textContent = toChinese ? "中文" : "EN";
  languageSwitch.setAttribute("aria-label", toChinese ? "切换为中文" : "Switch to English");
}

function render() {
  const name = localized(profile.name);
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";
  document.title = name + " | " + copy.home;
  document.querySelector("[data-label='skip']").textContent = copy.skip;
  document.querySelector("#site-nav").setAttribute("aria-label", copy.sections);
  menu.setAttribute("aria-label", copy.menu);
  updateLanguageLink();
  renderProfile(name);

  const content = document.querySelector("#main-content");
  visibleNav.replaceChildren(navItem(copy.home, "#about-me", true));
  for (const section of sections) {
    if (profile.hiddenSections?.includes(section.id)) continue;
    if (!profile.showPending && section.visible && !section.visible()) continue;
    content.append(renderSection(section));
    const label = (currentLanguage === "en" && section.navEn) || copy[section.label || section.id];
    visibleNav.append(navItem(label, "#" + section.id));
  }
  content.append(renderFooter(name));
  fitNavigation();
}

menu.addEventListener("click", () => {
  const open = overflowNav.hidden;
  overflowNav.hidden = !open;
  menu.setAttribute("aria-expanded", String(open));
});
overflowNav.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  overflowNav.hidden = true;
  menu.setAttribute("aria-expanded", "false");
});
document.querySelector("#site-nav").addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || overflowNav.hidden) return;
  overflowNav.hidden = true;
  menu.setAttribute("aria-expanded", "false");
  menu.focus();
});
window.addEventListener("resize", fitNavigation);
window.addEventListener("hashchange", updateLanguageLink);
render();
