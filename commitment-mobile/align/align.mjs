// Run inside commitment-mobile:  node align/align.mjs
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import ts from "typescript";

const root = process.cwd();
const src = path.join(root, "src");
const backup = path.join(root, "src-backup");

const MAP = {
  "types/app.types.ts": "CType UserProfile Commitment RegisterRequest SupportRequest SubscribeRequest ReminderSettings SignupDraft Option PermKey CapacitorBridge ProfileSection",
  "services/api/backend.ts": "API_CONFIG DEMO_MODE DEMO demoSession demoAccounts digitsOf findDemoAccount UserFacingError ServiceNotConfiguredError unavailable backend",
  "services/native/permissions.ts": "bridge isNative nativeCall batteryExempt permissions",
  "utils/format.ts": "pad fmtTime dmy longDate isoToday nowHM",
  "utils/storage.ts": "store",
  "utils/commitment.ts": "blank",
  "constants/index.ts": "MONTHS DAYS TYPES LABEL ICON PRESETS EMAIL_RE TABS",
  "context/AppContext.tsx": "Nav Entry Ctx AppCtx useApp",
  "components/common/Icon.tsx": "ICONS Icon",
  "components/common/Clay.tsx": "Clay",
  "components/common/Dialog.tsx": "Dialog",
  "components/common/Confirm.tsx": "Confirm",
  "components/common/Detail.tsx": "Detail",
  "components/forms/Field.tsx": "Field",
  "components/forms/Calendar.tsx": "Calendar",
  "components/forms/TimeColumn.tsx": "TimeColumn",
  "components/forms/Pick.tsx": "Pick",
  "components/forms/Select.tsx": "Select",
  "components/forms/PlaceField.tsx": "PlaceField",
  "components/forms/PasswordInput.tsx": "PasswordInput",
  "components/forms/OtpBoxes.tsx": "OtpBoxes",
  "components/auth/Brand.tsx": "Brand",
  "components/auth/Steps.tsx": "Steps",
  "components/auth/DemoHint.tsx": "DemoHint",
  "components/modals/AccessSetup.tsx": "AccessSetup",
  "components/modals/CustomReminder.tsx": "CustomReminder",
  "components/modals/RepeatDates.tsx": "RepeatDates",
  "layouts/Screen.tsx": "Screen",
  "layouts/Main.tsx": "Main",
  "layouts/Dock.tsx": "Dock",
  "hooks/useSaver.ts": "useSaver",
  "pages/Auth/Login.tsx": "Login",
  "pages/Auth/SignupDetails.tsx": "SignupDetails",
  "pages/Auth/OtpScreen.tsx": "OtpScreen",
  "pages/Auth/SetCredentials.tsx": "SetCredentials",
  "pages/Auth/ForgotPassword.tsx": "ForgotPassword",
  "pages/Auth/ResetOtp.tsx": "ResetOtp",
  "pages/Auth/NewPassword.tsx": "NewPassword",
  "pages/Dashboard/Dashboard.tsx": "Dashboard",
  "pages/Commitments/NewCommitment.tsx": "NewCommitment",
  "pages/Commitments/SavedList.tsx": "SavedList",
  "pages/Commitments/Details.tsx": "Details",
  "pages/Commitments/MeetingRoute.tsx": "MeetingRoute",
  "pages/Commitments/Reached.tsx": "Reached",
  "pages/Location/LocationPicker.tsx": "LocationPicker",
  "pages/Subscription/Subscription.tsx": "Subscription",
  "pages/Subscription/Upgrade.tsx": "Upgrade",
  "pages/Subscription/Payment.tsx": "Payment",
  "pages/Profile/UserDetails.tsx": "UserDetails",
};
const HOME = new Map();
for (const [file, names] of Object.entries(MAP))
  for (const name of names.split(" ")) HOME.set(name, file);

const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};

function splitCode() {
  const entry = path.join(src, "App.tsx");
  const options = { noResolve: true, jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ESNext };
  const program = ts.createProgram([entry], options);
  const checker = program.getTypeChecker();
  const sf = program.getSourceFile(entry);

  const imports = sf.statements.filter(ts.isImportDeclaration);
  const owner = new Map(); // declaration node -> info
  const files = new Map(); // file -> statements
  for (const st of sf.statements) {
    if (ts.isImportDeclaration(st)) continue;
    const decls = ts.isVariableStatement(st) ? [...st.declarationList.declarations] : [st];
    const name = decls[0].name?.getText(sf);
    const file = HOME.get(name) ?? "App.tsx";
    const isType = ts.isInterfaceDeclaration(st) || ts.isTypeAliasDeclaration(st);
    for (const d of decls) owner.set(d, { name: d.name.getText(sf), file, st, isType });
    if (!files.has(file)) files.set(file, []);
    files.get(file).push(st);
  }

  const exported = new Set();
  const needs = new Map();
  for (const [file, statements] of files) {
    const local = new Map(); // other file -> Map(name, isType)
    const external = new Set();
    const visit = (node) => {
      if (ts.isIdentifier(node)) {
        const symbol = ts.isShorthandPropertyAssignment(node.parent)
          ? checker.getShorthandAssignmentValueSymbol(node.parent)
          : checker.getSymbolAtLocation(node);
        for (const d of symbol?.declarations ?? []) {
          const info = owner.get(d);
          if (info && info.file !== file) {
            if (!local.has(info.file)) local.set(info.file, new Map());
            local.get(info.file).set(info.name, info.isType);
            exported.add(info.st);
          } else if (d.getSourceFile() === sf && (ts.isImportSpecifier(d) || ts.isImportClause(d))) {
            external.add(d);
          }
        }
      }
      ts.forEachChild(node, visit);
    };
    statements.forEach(visit);
    needs.set(file, { local, external });
  }

  const importLine = (names, from, typeOnly = false) => {
    const head = typeOnly ? "import type" : "import";
    const one = `${head} { ${names.join(", ")} } from "${from}";`;
    return one.length <= 80 ? one : `${head} {\n  ${names.join(",\n  ")},\n} from "${from}";`;
  };

  for (const [file, statements] of files) {
    const { local, external } = needs.get(file);
    const lines = [];
    for (const imp of imports) {
      const from = imp.moduleSpecifier.text;
      const clause = imp.importClause;
      if (!clause) continue;
      const named = clause.namedBindings?.elements.filter((e) => external.has(e)) ?? [];
      if (external.has(clause)) lines.push(`import ${clause.name.text} from "${from}";`);
      if (named.length) lines.push(importLine(named.map((e) => e.getText(sf)), from, clause.isTypeOnly));
    }
    for (const [other, names] of local) {
      let from = path.posix.relative(path.posix.dirname(file), other).replace(/\.tsx?$/, "");
      if (!from.startsWith(".")) from = `./${from}`;
      const allTypes = [...names.values()].every(Boolean);
      const list = [...names].map(([n, t]) => (t && !allTypes ? `type ${n}` : n));
      lines.push(importLine(list, from, allTypes));
    }
    if (file === "App.tsx") lines.push('import "./App.css";');
    const body = statements.map((st) => {
      const full = st.getFullText(sf);
      const at = st.getStart(sf) - st.getFullStart();
      const already = ts.getCombinedModifierFlags(st.declarationList?.declarations[0] ?? st) & ts.ModifierFlags.Export;
      const code = exported.has(st) && !already ? `${full.slice(0, at)}export ${full.slice(at)}` : full;
      return code.replace(/^(\r?\n)+/, "");
    });
    write(path.join(src, file), `${lines.join("\n")}\n\n${body.join("\n")}\n`);
  }
  console.log(`Code: ${files.size} files`);
}

function splitCss() {
  const css = fs.readFileSync(path.join(src, "App.css"), "utf8");
  const parts = css.split(/(?=^\/\* ===== )/m).filter((p) => p.trim());
  const index = parts.map((part, i) => {
    const title = part.match(/^\/\* ===== (.+?) ===== \*\//)?.[1] ?? "base";
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const name = `${String(i + 1).padStart(2, "0")}-${slug}.css`;
    write(path.join(src, "styles", name), part);
    return `@import "./styles/${name}";`;
  });
  write(path.join(src, "App.css"), `${index.join("\n")}\n`);
  console.log(`CSS: ${parts.length} files`);
}

const build = () => execSync("npm run build", { stdio: "inherit" });
const builtCss = () => {
  const dir = path.join(root, "dist", "assets");
  return fs.readdirSync(dir).filter((f) => f.endsWith(".css")).sort()
    .map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("");
};

if (!fs.existsSync(path.join(src, "App.tsx"))) throw new Error("Run this inside commitment-mobile");
if (fs.existsSync(backup)) throw new Error("src-backup already exists. Restore or rename it first.");

console.log("1) Building the original app...");
build();
const before = builtCss();
fs.cpSync(src, backup, { recursive: true });

try {
  console.log("2) Splitting files...");
  splitCode();
  splitCss();
  console.log("3) Building the new structure...");
  build();
  if (builtCss() !== before) throw new Error("Built CSS differs from the original");
  console.log("\nSUCCESS: build passed and the built CSS is identical. Backup: src-backup");
} catch (error) {
  fs.rmSync(src, { recursive: true, force: true });
  fs.cpSync(backup, src, { recursive: true });
  fs.rmSync(backup, { recursive: true, force: true });
  console.error(`\nFAILED, original src restored. ${error.message}`);
  process.exit(1);
}
