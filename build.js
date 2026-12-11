#!/usr/bin/env node
/*
 * Gera o blog a partir dos arquivos .md da pasta posts.
 * Sem dependências: basta ter o Node.js 16 ou mais novo.
 *
 *   node build.js
 *
 * Resultado: dist/index.html (um único arquivo, pronto para hospedar).
 */
const fs = require("fs");
const path = require("path");

const root = __dirname;
const postsDir = path.join(root, "posts");
const outDir = path.join(root, "dist");

const config = JSON.parse(fs.readFileSync(path.join(root, "config.json"), "utf8"));
const template = fs.readFileSync(path.join(root, "template.html"), "utf8");

/* ---------- Markdown ---------- */

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inline(text) {
  const codes = [];
  text = text.replace(/`([^`]+)`/g, function (m, c) {
    codes.push(c);
    return "\u0000" + (codes.length - 1) + "\u0000";
  });
  text = esc(text);
  text = text.replace(/!\[([^\]]*)\]\(((?:https?:\/\/|\.{0,2}\/|assets\/)[^)\s]+)\)/g, function (m, alt, url) {
    return '<img src="' + url.replace(/"/g, "&quot;") + '" alt="' + alt.replace(/"/g, "&quot;") + '" loading="lazy">';
  });
  text = text.replace(/(^|[^!])\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, pre, label, url) {
    if (!/^(https?:\/\/|#|\/|\.|mailto:)/.test(url)) return m;
    const ext = /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
    return pre + '<a href="' + url.replace(/"/g, "&quot;") + '"' + ext + ">" + label + "</a>";
  });
  text = text.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  text = text.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<i>$2</i>");
  text = text.replace(/\u0000(\d+)\u0000/g, function (m, i) {
    return "<code>" + esc(codes[Number(i)]) + "</code>";
  });
  return text;
}

const RE_FENCE = /^```/;
const RE_HEADING = /^(#{1,4})\s+(.*)$/;
const RE_QUOTE = /^>\s?/;
const RE_UL = /^\s*[-*]\s+/;
const RE_OL = /^\s*\d+\.\s+/;

function isBlockStart(line) {
  return RE_FENCE.test(line) || RE_HEADING.test(line) || RE_QUOTE.test(line) || RE_UL.test(line) || RE_OL.test(line);
}

function markdown(src) {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*$/.test(line)) { i++; continue; }

    if (RE_FENCE.test(line)) {
      const buf = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) { buf.push(lines[i]); i++; }
      i++;
      out.push("<pre><code>" + esc(buf.join("\n")) + "</code></pre>");
      continue;
    }

    let m = line.match(RE_HEADING);
    if (m) {
      const level = m[1].length <= 2 ? 2 : 3;
      out.push("<h" + level + ">" + inline(m[2].trim()) + "</h" + level + ">");
      i++;
      continue;
    }

    if (RE_QUOTE.test(line)) {
      const buf = [];
      while (i < lines.length && RE_QUOTE.test(lines[i])) { buf.push(lines[i].replace(RE_QUOTE, "")); i++; }
      out.push('<div class="callout">' + inline(buf.join(" ").trim()) + "</div>");
      continue;
    }

    if (RE_UL.test(line) || RE_OL.test(line)) {
      const ordered = RE_OL.test(line);
      const re = ordered ? RE_OL : RE_UL;
      const items = [];
      while (i < lines.length && (re.test(lines[i]) || (/^\s+\S/.test(lines[i]) && items.length))) {
        if (re.test(lines[i])) items.push(lines[i].replace(re, ""));
        else items[items.length - 1] += " " + lines[i].trim();
        i++;
      }
      const tag = ordered ? "ol" : "ul";
      out.push("<" + tag + ">" + items.map(function (t) { return "<li>" + inline(t.trim()) + "</li>"; }).join("") + "</" + tag + ">");
      continue;
    }

    const para = [];
    while (i < lines.length && !/^\s*$/.test(lines[i]) && (para.length === 0 || !isBlockStart(lines[i]))) {
      para.push(lines[i].trim());
      i++;
    }
    out.push("<p>" + inline(para.join(" ")) + "</p>");
  }
  return out.join("\n");
}

/* ---------- Posts ---------- */

function parsePost(file) {
  const raw = fs.readFileSync(path.join(postsDir, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(file + ": o arquivo precisa começar com um cabeçalho entre linhas '---'.");

  const meta = {};
  m[1].split("\n").forEach(function (l) {
    const k = l.match(/^(\w+):\s*(.*)$/);
    if (k) {
      let v = k[2].trim();
      if (/^".*"$/.test(v)) { try { v = JSON.parse(v); } catch (e) { v = v.slice(1, -1); } }
      else v = v.replace(/^'(.*)'$/, "$1");
      meta[k[1]] = v;
    }
  });

  ["title", "date", "tech", "topic", "summary"].forEach(function (f) {
    if (!meta[f]) throw new Error(file + ": falta o campo '" + f + "' no cabeçalho.");
  });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(file + ": a data precisa estar no formato AAAA-MM-DD.");

  const slug = meta.slug || file.replace(/\.md$/, "");
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(file + ": o nome do arquivo (ou 'slug') só pode ter letras minúsculas, números e hífens.");

  if (meta.tech !== "Geral" && !config.techs.some(function (t) { return t.name === meta.tech; })) {
    console.warn("Aviso: " + file + ": a tecnologia '" + meta.tech + "' não está em config.json e não aparecerá nos filtros.");
  }
  /* "topic" aceita vários assuntos separados por vírgula: topic: SQL e modelagem, Performance */
  const topics = meta.topic.split(",").map(function (x) { return x.trim(); }).filter(Boolean);
  topics.forEach(function (t) {
    if (config.topics.indexOf(t) === -1) {
      console.warn("Aviso: " + file + ": o assunto '" + t + "' não está em config.json e não aparecerá nos filtros.");
    }
  });

  return {
    slug: slug,
    tech: meta.tech,
    topic: topics.join(", "),
    topics: topics,
    date: meta.date,
    title: meta.title,
    summary: meta.summary,
    draft: meta.draft === "true",
    body: markdown(m[2])
  };
}

const files = fs.readdirSync(postsDir).filter(function (f) { return f.endsWith(".md") && !f.startsWith("_"); });
const all = files.map(parsePost);
const posts = all.filter(function (p) { return !p.draft; });

const seen = {};
posts.forEach(function (p) {
  if (seen[p.slug]) throw new Error("Dois posts com o mesmo endereço: " + p.slug);
  seen[p.slug] = true;
});
posts.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
posts.forEach(function (p) { delete p.draft; });

/* ---------- Perfil (coluna lateral) ---------- */

function imageSrc(rel) {
  if (!rel) return null;
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) {
    console.warn("Aviso: imagem não encontrada em '" + rel + "'. Coloque o arquivo na pasta assets (veja o README).");
    return null;
  }
  const mimes = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif" };
  const mime = mimes[path.extname(file).toLowerCase().slice(1)];
  if (!mime) {
    console.warn("Aviso: formato de imagem não suportado em '" + rel + "' (use .jpg, .png ou .webp).");
    return null;
  }
  const buf = fs.readFileSync(file);
  if (buf.length > 500 * 1024) {
    console.warn("Aviso: '" + rel + "' tem " + Math.round(buf.length / 1024) + " KB e fica dentro do HTML. Prefira menos de 300 KB.");
  }
  return "data:" + mime + ";base64," + buf.toString("base64");
}

function renderProfile(cfg) {
  const p = cfg.profile;
  if (!p) return "";
  const name = cfg.author || "";
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase() || "DBA";
  const src = imageSrc(p.photo);
  const avatar = src
    ? '<img src="' + src + '" alt="Foto de ' + esc(name) + '" width="240" height="240">'
    : '<span aria-hidden="true">' + esc(initials) + "</span>";

  const placeholder = /seu-usuario|seu-email|exemplo\.com|Nome da certificação/i;
  const warnPlaceholder = [];

  const allCerts = (p.certifications || []).filter(function (c) { return c && c.name; });
  allCerts.forEach(function (c) { if (placeholder.test(c.name)) warnPlaceholder.push("certificação '" + c.name + "'"); });

  const badges = allCerts.filter(function (c) { return c.badge; }).map(function (c) {
    const src = imageSrc(c.badge);
    if (!src) return "";
    const label = c.name + (c.year ? " (" + c.year + ")" : "");
    const img = '<img src="' + src + '" alt="' + esc(label) + '">';
    const inner = c.url ? '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + img + "</a>" : img;
    return '<li title="' + esc(label) + '">' + inner + "</li>";
  }).join("");

  const certs = allCerts.filter(function (c) { return !c.badge; }).map(function (c) {
    const title = c.url ? '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.name) + "</a>" : esc(c.name);
    const sub = [c.issuer, c.year].filter(Boolean).map(esc).join(" · ");
    return "<li><b>" + title + "</b>" + (sub ? "<span>" + sub + "</span>" : "") + "</li>";
  }).join("");

  const socials = (p.socials || []).filter(function (s) { return s && s.url; }).map(function (s) {
    if (placeholder.test(s.url)) warnPlaceholder.push("rede '" + s.label + "'");
    const ext = /^https?:/.test(s.url) ? ' target="_blank" rel="noopener"' : "";
    return '<li><a href="' + esc(s.url) + '"' + ext + ">" + esc(s.label || s.url) + "</a></li>";
  }).join("");

  if (warnPlaceholder.length) {
    console.warn("Aviso: ainda há dados de exemplo no cartão lateral (" + warnPlaceholder.join(", ") + "). Edite em config.json.");
  }

  const bio = (p.bio || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");

  return '<aside class="profile" aria-label="Sobre o autor">' +
    '<div class="avatar">' + avatar + "</div>" +
    '<div><h2 class="p-name">' + esc(name) + '</h2><p class="p-role">' + esc(p.role || "") + "</p></div>" +
    (p.years ? '<div class="p-years"><b>' + esc(String(p.years)) + "</b><span>anos como DBA</span></div>" : "") +
    (bio ? '<div class="p-bio">' + bio + "</div>" : "") +
    ((badges || certs) ? "<h3>Certificações e reconhecimentos</h3>" + (badges ? "<ul class=\"badges\">" + badges + "</ul>" : "") + (certs ? "<ul class=\"certs\">" + certs + "</ul>" : "") : "") +
    (socials ? "<h3>Redes</h3><ul class=\"socials\">" + socials + "</ul>" : "") +
    "</aside>";
}

/* ---------- Saída ---------- */

function js(value) {
  return JSON.stringify(value, null, 2)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

let html = template.replace("__PROFILE__", function () { return renderProfile(config); });
const replacements = {
  __CONFIG__: js({ name: config.name, author: config.author }),
  __TECHS__: js(config.techs),
  __TOPICS__: js(config.topics),
  __ROAD__: js(config.roadmap),
  __POSTS__: js(posts)
};
Object.keys(replacements).forEach(function (key) {
  html = html.replace(key, function () { return replacements[key]; });
});
html = html.replace(/<title>[^<]*<\/title>/, "<title>" + esc(config.name) + "</title>");

/* Cabeçalho do documento: idioma, escala no celular e ícone para "Adicionar à Tela de Início" */
const cabecalho = '<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n' +
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
  '<meta name="theme-color" content="#0a3fb8">\n' +
  '<meta name="apple-mobile-web-app-capable" content="yes">\n' +
  '<meta name="mobile-web-app-capable" content="yes">\n' +
  '<meta name="apple-mobile-web-app-title" content="Plantão DBA">\n' +
  '<meta name="apple-mobile-web-app-status-bar-style" content="default">\n' +
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n' +
  '<link rel="icon" type="image/png" href="/icone-192.png">\n' +
  '<link rel="manifest" href="/manifest.webmanifest">\n';
if (!/^\s*<!doctype/i.test(html)) html = cabecalho + html.replace(/^\s*/, "") + "\n</body>\n</html>\n";

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");

const iconDir = path.join(root, "assets", "icons");
if (fs.existsSync(iconDir)) {
  ["icone-192.png", "icone-512.png", "manifest.webmanifest"].forEach(function (f) {
    if (fs.existsSync(path.join(iconDir, f))) fs.copyFileSync(path.join(iconDir, f), path.join(outDir, f));
  });
  if (fs.existsSync(path.join(iconDir, "icone-180.png"))) fs.copyFileSync(path.join(iconDir, "icone-180.png"), path.join(outDir, "apple-touch-icon.png"));
}

const imgSrc = path.join(root, "assets", "posts");
if (fs.existsSync(imgSrc) && fs.readdirSync(imgSrc).length) {
  const imgOut = path.join(outDir, "assets", "posts");
  fs.rmSync(imgOut, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(imgOut), { recursive: true });
  fs.cpSync(imgSrc, imgOut, { recursive: true });
}

const drafts = all.length - posts.length;
console.log("Pronto: dist/index.html com " + posts.length + " post(s)" + (drafts ? " (" + drafts + " rascunho(s) ignorado(s))" : "") + ".");
