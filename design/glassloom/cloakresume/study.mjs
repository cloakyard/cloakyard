import { destinations } from "../shared/tabs.mjs";
import {
  $,
  all,
  ui,
  icon,
  btn,
  brand,
  exportButton,
  head,
  tools,
  status,
  dialog,
  close,
  picker,
  catalog,
  workspace,
  safe,
} from "../shared/web.mjs";
const fields = {
  profile: [
    ["Full name", "Mira Jensen"],
    ["Title / headline", "Senior Product Designer"],
    [
      "Professional summary",
      "Product designer with eight years of experience building creative tools. I work with engineers, writers and researchers to make complex workflows easier to learn and use.",
      6,
    ],
  ],
  contact: [
    ["Email", "mira@example.com"],
    ["Phone", "+45 00 00 00 00"],
    ["Location", "Copenhagen, Denmark"],
    ["Website", "mira.example.com"],
  ],
  experience: [
    ["Job title", "Senior Product Designer"],
    ["Company", "Northline Studio"],
    ["Dates", "2022 – Present"],
    [
      "Achievements",
      "Led the design of a shared component library used across three creative applications. Ran usability studies with editors and reduced the time to publish a first project by 32%.",
      6,
    ],
  ],
  skills: [
    ["Design", "Interaction design, Prototyping, User research, Design systems, Accessibility", 4],
    ["Tools", "Figma, Framer, Illustrator, HTML & CSS", 3],
  ],
  projects: [
    ["Project", "Atlas for Schools"],
    [
      "Description",
      "Designed a collection of interactive maps for classrooms with an emphasis on legibility, clear navigation and multilingual support.",
      5,
    ],
  ],
  education: [
    ["Degree", "BA, Visual Communication"],
    ["School", "Danish School of Media and Journalism"],
    ["Graduation", "2017"],
  ],
  certifications: [["Certification", "Inclusive Design Fundamentals"]],
  awards: [["Recognition", "Nordic Design Awards · Shortlist"]],
  languages: [["Languages", "Danish · Native, English · Fluent"]],
  interests: [["Interests & tools", "Field recording, Bookbinding"]],
  stats: [["Quick stats", "8 years in design"]],
  custom: [
    ["Heading", "Volunteering"],
    ["Details", "Mentor for emerging designers", 4],
  ],
  jd: [["Job description", "", 9]],
};
let section = "profile",
  zoom = 1,
  size = 0,
  layout = 0,
  accent = 0,
  preview = false;
const colors = ["#116b60", "#315a9e", "#893e62", "#714621"];
const text = (id, i = 0) => safe(fields[id][i][1]);
const buttonSet =
  btn("template", "Choose template", "LayoutTemplate", "Classic Sidebar", "template") +
  btn("color", "Primary colour", "Palette") +
  '<i class="divider"></i><div class="sizes" role="radiogroup" aria-label="Paper size"><button role="radio">A4</button><button role="radio">Letter</button></div>';
ui.innerHTML =
  '<header><div class="pane pill">' +
  brand() +
  '</div><div class="pane pill center design">' +
  buttonSet +
  '</div><div class="pane pill actions-top">' +
  btn("scan", "Scan résumé", "ScanSearch", "", "review") +
  btn("drafts", "Local drafts", "Folders", "", "review") +
  btn("more", "More actions", "Ellipsis") +
  exportButton() +
  "</div></header>" +
  '<div id="rail"></div><aside class="inspector" aria-label="Write résumé"></aside>' +
  '<section class="stage" aria-label="Document preview"><div class="viewport"><div class="page"></div></div><div class="pill pane zoom">' +
  btn("minus", "Zoom out", "Minus") +
  btn("fit", "Fit page", "", "Fit") +
  btn("plus", "Zoom in", "Plus") +
  '<i class="divider"></i>' +
  btn("expand", "Expand preview", "Maximize") +
  "</div></section>";
const form = $("aside"),
  viewer = $(".viewport"),
  paper = $(".page");
const nav = catalog(section, choose);
const sizes = picker($(".sizes"), 0, (n) => {
  size = n;
  renderPage();
});
const refresh = workspace(
  act,
  null,
  btn("drafts", "Local drafts", "Folders", "Local drafts", "row") +
    btn("scan", "Scan résumé", "ScanSearch", "Scan résumé", "row"),
);
function choose(id) {
  section = id;
  preview = false;
  ui.classList.remove("expanded");
  ui.classList.remove("preview");
  const labels = fields[id];
  const fieldsHtml = labels
    .map(
      ([name, value, lines], index) =>
        '<label class="field"><span>' +
        name +
        "</span>" +
        (lines
          ? '<textarea rows="' +
            lines +
            '" data-index="' +
            index +
            '">' +
            safe(value) +
            "</textarea>"
          : '<input data-index="' + index + '" value="' + safe(value) + '">') +
        "</label>",
    )
    .join("");
  const intro =
    id === "profile"
      ? '<div class="person"><div class="avatar"></div><div><strong>Profile photo</strong><small>Optional · JPG or PNG</small></div>' +
        btn("photo", "Add photo", "Camera", "Add", "add") +
        "</div>"
      : id === "experience"
        ? '<div class="line role"><span>' +
          icon("BriefcaseBusiness") +
          " Current role</span><small>1 of 2</small></div>"
        : "";
  form.innerHTML =
    head(tools(id).label, btn("expand", "View full page", "Maximize")) +
    '<div class="body">' +
    intro +
    fieldsHtml +
    (id === "jd" ? "<p>Use this text for job matching. It stays off the printed page.</p>" : "") +
    '</div><div class="save">' +
    icon("CircleCheck") +
    "<span>Session draft</span></div>";
  for (const [i, n] of all("[data-index]").entries())
    n.oninput = () => {
      fields[section][i][1] = n.value;
      renderPage();
      $(".save span").textContent = "Updated in this tab";
    };
  nav.update(id);
  renderPage();
  setPreview(false);
}
function renderPage() {
  const avatar = $(".avatar");
  if (avatar)
    avatar.textContent = fields.profile[0][1]
      .split(" ")
      .filter(Boolean)
      .map((x) => x[0])
      .slice(0, 2)
      .join("");
  const chips = (id, i = 0) =>
    fields[id][i][1]
      .split(",")
      .map((x) => "<span>" + safe(x.trim()) + "</span>")
      .join("");
  const title = (label) => "<h4>" + label + "</h4>";
  const job = (role, company, dates, body) =>
    '<div class="company"><b>' +
    role +
    "</b><time>" +
    dates +
    "</time></div><strong>" +
    company +
    "</strong><p>" +
    body +
    "</p>";
  paper.innerHTML =
    '<div class="sidebar"><h1>' +
    text("profile") +
    '</h1><div class="headline">' +
    text("profile", 1) +
    '</div><div class="rule"></div>' +
    title("Contact") +
    ["Mail", "Phone", "MapPin", "Globe"]
      .map((key, i) => '<div class="contact">' + icon(key) + text("contact", i) + "</div>")
      .join("") +
    title("Core expertise") +
    '<div class="skill-list">' +
    chips("skills") +
    "</div>" +
    title("Tools") +
    '<div class="skill-list">' +
    chips("skills", 1) +
    "</div>" +
    title("Languages") +
    '<div class="skill-list">' +
    chips("languages") +
    "</div>" +
    title("Interests") +
    '<div class="skill-list">' +
    chips("interests") +
    "</div></div>" +
    '<div class="copy">' +
    title("Professional summary") +
    "<p>" +
    text("profile", 2) +
    "</p>" +
    title("Work experience") +
    job(text("experience"), text("experience", 1), text("experience", 2), text("experience", 3)) +
    job(
      "Product Designer",
      "Strand Digital",
      "2018 – 2022",
      "Designed editorial and publishing tools for independent publishers. Worked with the accessibility team to deliver keyboard navigation across the editor.",
    ) +
    title("Selected project") +
    "<b>" +
    text("projects") +
    "</b><p>" +
    text("projects", 1) +
    "</p>" +
    title("Education") +
    "<b>" +
    text("education") +
    "</b><p>" +
    text("education", 1) +
    " · " +
    text("education", 2) +
    "</p>" +
    title("Credentials & recognition") +
    "<p>" +
    text("certifications") +
    "<br>" +
    text("awards") +
    "</p>" +
    title(text("custom")) +
    "<p>" +
    text("custom", 1) +
    "</p><small>" +
    text("stats") +
    "</small></div>";
  paper.classList.toggle("plain", !!layout);
  paper.style.setProperty("--accent", colors[accent]);
  paper.style.setProperty("--ratio", size ? 8.5 / 11 : 210 / 297);
  $("[data-action=color]").style.color = colors[accent];
  $(".template span").textContent = layout ? "Minimal" : "Classic Sidebar";
  sizes.update(size);
  requestAnimationFrame(() => {
    if ($(".save span") && paper.scrollHeight > paper.clientHeight + 3)
      $(".save span").textContent = "Check page fit at this length";
  });
}
function setPreview(value) {
  preview = value;
  ui.classList.toggle("preview", preview);
  tabs?.set(Number(value));
  refresh();
}
function act(id) {
  if (id === "expand") {
    if (matchMedia("(max-width:999px),(max-height:560px)").matches) setPreview(!preview);
    else ui.classList.toggle("expanded");
    refresh();
  }

  if (["minus", "plus", "fit"].includes(id)) {
    zoom = id === "fit" ? 1 : Math.min(2.5, Math.max(0.6, zoom + (id === "plus" ? 0.2 : -0.2)));
    viewer.style.setProperty("--zoom", zoom);
    $(".zoom [data-action=fit] span").textContent =
      zoom === 1 ? "Fit" : Math.round(zoom * 100) + "%";
  }
  if (id === "more")
    dialog(
      "Résumé options",
      btn("template", "Template", "LayoutTemplate", "Template", "row") +
        btn("color", "Colour", "Palette", "Primary colour", "row") +
        btn("size", "Paper size", "FileText", "Paper size · " + (size ? "Letter" : "A4"), "row") +
        btn("drafts", "Local drafts", "Folders", "Local drafts", "row") +
        btn("scan", "Scan résumé", "ScanSearch", "Scan résumé", "row"),
    );
  if (id === "size") {
    size = 1 - size;
    renderPage();
    close();
    status(size ? "US Letter" : "A4");
  }
  if (id === "template")
    dialog(
      "Template",
      ["Classic Sidebar", "Minimal"]
        .map((label, i) =>
          btn(
            "layout" + i,
            label,
            i ? "AlignLeft" : "Columns2",
            label,
            "row" + (layout === i ? " chosen" : ""),
          ),
        )
        .join("") + "<p>Two layout examples from the template picker.</p>",
    );
  if (id === "color")
    dialog(
      "Primary colour",
      ["Pine", "Sapphire", "Plum", "Walnut"]
        .map((n, i) => btn("tint" + i, n, "Palette", n, "row" + (accent === i ? " chosen" : "")))
        .join(""),
    );
  if (id.startsWith("tint") || id.startsWith("layout")) {
    if (id.startsWith("tint")) accent = Number(id.at(-1));
    else layout = Number(id.at(-1));
    close();
    renderPage();
    refresh();
  }
  if (id === "drafts")
    dialog(
      "Local drafts",
      '<div class="row">' +
        icon("FileText") +
        "<div><strong>" +
        text("profile") +
        "</strong><p>Current session · " +
        text("profile", 1) +
        "</p></div></div><p>This design keeps one sample in memory. Reloading resets the draft.</p>" +
        btn("close", "Continue writing", "", "Continue writing", "primary"),
    );
  if (id === "scan")
    dialog(
      "Résumé review",
      "<p>Check profile, contact and experience before exporting.</p>" +
        ["profile", "contact", "experience"]
          .map(
            (key) =>
              '<div class="row">' +
              icon(fields[key].every((row) => row[1].trim()) ? "CircleCheck" : "CircleDashed") +
              tools(key).label +
              "</div>",
          )
          .join("") +
        "<p>This preview checks only for empty fields.</p>",
    );
  if (id === "photo")
    dialog(
      "Profile photo",
      "<p>The full editor supports JPG and PNG uploads. This sample uses initials.</p>",
    );
  if (id === "export")
    dialog(
      "Export résumé",
      '<div class="row">' +
        icon("FileText") +
        "<strong>" +
        text("profile") +
        ' · PDF</strong></div><hr><div class="line">Paper<strong>' +
        (size ? "US Letter" : "A4") +
        '</strong></div><hr><div class="line">Template<strong>' +
        $(".template span").textContent +
        "</strong></div><p>This is a design preview. Pagination, file generation and persistent drafts stay in CloakResume.</p>" +
        btn("close", "Return to editor", "", "Return to editor", "primary"),
    );
}
let tabs;
const compact = matchMedia("(max-width:999px),(max-height:560px)");
function placement() {
  if (compact.matches) {
    tabs = destinations(
      [
        ["edit", "Edit", "Pencil", form],
        ["preview", "Preview", "Eye", $(".zoom")],
      ],
      (i) => setPreview(!!i),
    );
    ui.classList.remove("expanded");
    setPreview(preview);
  } else {
    tabs?.destroy();
    tabs = null;
    ui.classList.remove("preview");
    ui.classList.toggle("expanded", preview);
    refresh();
  }
}
compact.addEventListener("change", placement);
placement();
choose(section);
