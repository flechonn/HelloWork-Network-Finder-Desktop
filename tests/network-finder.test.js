const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const core = require("../network-finder-core");

test("normalise les noms d'entreprise", () => {
  assert.equal(core.normalizeCompany("  KAIZEN   Solutions  "), "kaizen solutions");
  assert.equal(core.normalizeCompany("Électricité & Électronique SAS"), "electricite and electronique");
  assert.equal(core.normalizeCompany("Kaizen Solutions S.A.S."), "kaizen solutions");
  assert.equal(core.normalizeCompany("KAIZEN Solutions (KZS)"), "kaizen solutions");
});

test("reconnaît les offres prises en charge et rejette les autres pages", () => {
  assert.equal(
    core.isDetailedJobPage(
      new URL("https://www.hellowork.com/fr-fr/emplois/ingenieur-12345.html")
    ),
    true
  );
  assert.equal(
    core.isDetailedJobPage(
      new URL("https://www.welcometothejungle.com/fr/companies/alan/jobs/backend-engineer")
    ),
    true
  );
  assert.equal(
    core.isDetailedJobPage(
      new URL("https://candidat.francetravail.fr/offres/recherche/detail/198ABCD")
    ),
    true
  );
  assert.equal(
    core.isDetailedJobPage(new URL("https://www.hellowork.com/fr-fr/recherche.html")),
    false
  );
  assert.equal(
    core.isDetailedJobPage(new URL("https://hellowork.com.example.org/emplois/job-123")),
    false
  );
});

test("importe un CSV et trouve les contacts de la bonne entreprise", () => {
  const csv = [
    "First Name,Last Name,URL,Email Address,Company,Position,Connected On",
    'Ada,Lovelace,https://www.linkedin.com/in/ada,,Kaizen Solutions SAS,"Director, R&D",12 Jan 2026',
    "Grace,Hopper,https://www.linkedin.com/in/grace,,Analytical,Engineer,13 Jan 2026"
  ].join("\r\n");
  const contacts = core.parseConnectionsCsv(csv);
  const matches = core.findMatchingContacts("KAIZEN Solutions", contacts);

  assert.equal(contacts.length, 2);
  assert.equal(matches.length, 1);
  assert.equal(matches[0].name, "Ada Lovelace");
  assert.equal(matches[0].position, "Director, R&D");
  assert.deepEqual(core.findMatchingContacts("Entreprise inconnue", contacts), []);
});

test("le manifeste référence les fichiers de l'extension", () => {
  const manifest = JSON.parse(
    fs.readFileSync(path.join(projectRoot, "manifest.json"), "utf8")
  );
  const contentScript = manifest.content_scripts[0];

  assert.equal(manifest.manifest_version, 2);
  assert.deepEqual(contentScript.matches, [
    "*://*.hellowork.com/*",
    "*://*.welcometothejungle.com/*",
    "*://*.francetravail.fr/*"
  ]);
  assert.deepEqual(contentScript.js, ["network-finder-core.js", "content.js"]);
  assert.ok(fs.existsSync(path.join(projectRoot, contentScript.css[0])));
  assert.ok(manifest.web_accessible_resources.includes("Connections.csv"));
  for (const file of contentScript.js) {
    assert.ok(fs.existsSync(path.join(projectRoot, file)), `${file} absent`);
  }
});
