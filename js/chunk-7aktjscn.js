import {
  __toESM,
  require_react,
  require_jsx_runtime,
  useQueryClient,
  useMutation,
  createLucideIcon,
  Undo2,
  Upload,
  X,
  todayLocalISO,
  isISODate,
  lastDayOfMonth,
  toISO,
  shiftMonthKey,
  formatDateBR,
  formatMonthBR,
  invoiceCycleFor,
  api,
  EmptyText,
  FIELDS,
  formatBRL,
  parseBRLToCents,
  centsToInput,
  cardAvailableLimit
} from "./chunk-0x0vzz5e.js";

// src/pdf-import-screen.tsx
var import_react = __toESM(require_react());

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/file-text.js
var FileText = createLucideIcon("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);

// src/core/pdf-import.ts
function linesFromTextItems(items) {
  const byPage = new Map;
  for (const item of items) {
    if (!item.str.trim())
      continue;
    const list = byPage.get(item.page) ?? [];
    list.push(item);
    byPage.set(item.page, list);
  }
  const lines = [];
  for (const page of [...byPage.keys()].sort((a, b) => a - b)) {
    const pageItems = (byPage.get(page) ?? []).slice().sort((a, b) => b.y - a.y || a.x - b.x);
    const rows = [];
    for (const item of pageItems) {
      const row = rows.find((r) => Math.abs(r.y - item.y) <= 2.5);
      if (row)
        row.parts.push(item);
      else
        rows.push({ y: item.y, parts: [item] });
    }
    for (const row of rows) {
      const text = row.parts.slice().sort((a, b) => a.x - b.x).map((part) => part.str.trim()).filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
      if (text)
        lines.push(text);
    }
  }
  return lines;
}
function normalizeDescription(value) {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}
function learnedDescriptionKey(description) {
  const tokens = normalizeDescription(description).split(" ").filter(Boolean);
  while (tokens.length > 1 && /^\d+$/.test(tokens[0] ?? ""))
    tokens.shift();
  if (tokens.length >= 4 && tokens[tokens.length - 3] === "parcela" && /^\d+$/.test(tokens[tokens.length - 2] ?? "") && /^\d+$/.test(tokens[tokens.length - 1] ?? "")) {
    tokens.splice(tokens.length - 3);
  } else if (tokens.length >= 4 && tokens[tokens.length - 2] === "de" && /^\d+$/.test(tokens[tokens.length - 3] ?? "") && /^\d+$/.test(tokens[tokens.length - 1] ?? "")) {
    tokens.splice(tokens.length - 3);
  }
  return tokens.join(" ");
}
function cleanLearnedLabel(description) {
  return description.replace(/^\s*\d{3,}\s+/, "").replace(/\s+parc(?:ela)?\.?\s*\d{1,2}\s*(?:\/|de)\s*\d{1,2}\s*$/i, "").replace(/\s+\d{1,2}\s+de\s+\d{1,2}\s*$/, "").replace(/\s+\d{1,2}\/\d{1,2}\s*$/, "").replace(/\s+/g, " ").trim().slice(0, 80);
}
function isRecognizedDescription(description, learned) {
  const key = learnedDescriptionKey(description);
  if (!key)
    return false;
  return learned.some((entry) => {
    const learnedKey = learnedDescriptionKey(entry);
    if (!learnedKey)
      return false;
    const shorter = key.length <= learnedKey.length ? key : learnedKey;
    if (shorter.split(" ").length < 2 && shorter.length < 8)
      return false;
    return key === learnedKey || key.startsWith(`${learnedKey} `) || learnedKey.startsWith(`${key} `);
  });
}
var STOP_WORDS = new Set([
  "de",
  "da",
  "do",
  "das",
  "dos",
  "e",
  "em",
  "a",
  "o",
  "para",
  "com",
  "pix",
  "compra",
  "cartao",
  "debito",
  "credito",
  "pagamento",
  "parcela",
  "parc",
  "br",
  "ltda",
  "me",
  "sa",
  "eireli"
]);
function descriptionTokens(value) {
  return new Set(normalizeDescription(value).split(" ").filter((token) => token.length >= 3 && !STOP_WORDS.has(token)));
}
function descriptionSimilarity(a, b) {
  const na = normalizeDescription(a);
  const nb = normalizeDescription(b);
  if (!na || !nb)
    return 0;
  if (na === nb)
    return 1;
  if (na.includes(nb) || nb.includes(na))
    return 0.85;
  const ta = descriptionTokens(a);
  const tb = descriptionTokens(b);
  if (ta.size === 0 || tb.size === 0)
    return 0;
  let common = 0;
  for (const token of ta)
    if (tb.has(token))
      common += 1;
  return common / Math.max(ta.size, tb.size);
}
var MONTH_ABBR = {
  jan: 1,
  fev: 2,
  mar: 3,
  abr: 4,
  mai: 5,
  jun: 6,
  jul: 7,
  ago: 8,
  set: 9,
  out: 10,
  nov: 11,
  dez: 12
};
var MONTH_FULL = {
  janeiro: 1,
  fevereiro: 2,
  marco: 3,
  abril: 4,
  maio: 5,
  junho: 6,
  julho: 7,
  agosto: 8,
  setembro: 9,
  outubro: 10,
  novembro: 11,
  dezembro: 12
};
function validDayMonth(day, month) {
  return month >= 1 && month <= 12 && day >= 1 && day <= 31;
}
function makeISO(day, month, year) {
  if (!validDayMonth(day, month))
    return null;
  if (day > lastDayOfMonth(year, month))
    return null;
  const iso = toISO(year, month, day);
  return isISODate(iso) ? iso : null;
}
function fullDatesInLine(line) {
  const found = [];
  const push = (day, month, year) => {
    if (year < 2000 || year > 2100)
      return;
    const iso = makeISO(day, month, year);
    if (iso)
      found.push(iso);
  };
  for (const m of line.matchAll(/\b(\d{1,2})[/-](\d{1,2})[/-](\d{4})\b/g)) {
    push(Number(m[1]), Number(m[2]), Number(m[3]));
  }
  for (const m of line.matchAll(/\b(\d{4})-(\d{2})-(\d{2})\b/g)) {
    push(Number(m[3]), Number(m[2]), Number(m[1]));
  }
  const normalized = normalizeDescription(line);
  for (const m of normalized.matchAll(/\b(\d{1,2}) (?:de )?(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro) (?:de )?(\d{4})\b/g)) {
    push(Number(m[1]), MONTH_FULL[m[2] ?? ""] ?? 0, Number(m[3]));
  }
  for (const m of normalized.matchAll(/\b(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro) (?:de )?(\d{4})\b/g)) {
    const month = MONTH_FULL[m[1] ?? ""] ?? 0;
    const year = Number(m[2]);
    if (month >= 1)
      push(lastDayOfMonth(year, month), month, year);
  }
  return found;
}
function findDateInLine(line) {
  const candidates = [];
  const add = (match, day, month, year) => {
    if (!validDayMonth(day, month))
      return;
    if (match.index === undefined)
      return;
    const plausibleYear = year !== null && year >= 2000 && year <= 2100 ? year : null;
    candidates.push({
      iso: plausibleYear !== null ? makeISO(day, month, plausibleYear) : null,
      day,
      month,
      year: plausibleYear,
      start: match.index,
      end: match.index + match[0].length
    });
  };
  for (const m of line.matchAll(/\b(\d{1,2})[/-](\d{1,2})[/-](\d{4})\b/g)) {
    add(m, Number(m[1]), Number(m[2]), Number(m[3]));
  }
  for (const m of line.matchAll(/\b(\d{1,2})[/-](\d{1,2})[/-](\d{2})\b/g)) {
    add(m, Number(m[1]), Number(m[2]), 2000 + Number(m[3]));
  }
  for (const m of line.matchAll(/\b(\d{4})-(\d{2})-(\d{2})\b/g)) {
    add(m, Number(m[3]), Number(m[2]), Number(m[1]));
  }
  for (const m of line.matchAll(/\b(\d{1,2})\s+de\s+(janeiro|fevereiro|mar[çc]o|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?:\s+de\s+(\d{4}))?\b/gi)) {
    const monthName = normalizeDescription(m[2] ?? "");
    add(m, Number(m[1]), MONTH_FULL[monthName] ?? 0, m[3] ? Number(m[3]) : null);
  }
  for (const m of line.matchAll(/\b(\d{1,2})[\s/-](jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\b(?:[\s/-](\d{4}))?/gi)) {
    add(m, Number(m[1]), MONTH_ABBR[(m[2] ?? "").toLowerCase()] ?? 0, m[3] ? Number(m[3]) : null);
  }
  for (const m of line.matchAll(/\b(\d{1,2})\/(\d{1,2})\b(?!\/)/g)) {
    add(m, Number(m[1]), Number(m[2]), null);
  }
  const valid = candidates.filter((c) => c.year === null || c.iso !== null);
  valid.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start));
  return valid[0] ?? null;
}
function resolvePartialDate(day, month, referenceISO, todayISO) {
  const reference = referenceISO ?? todayISO;
  const refYear = Number(reference.slice(0, 4));
  const candidates = [refYear + 1, refYear, refYear - 1].map((year) => makeISO(day, month, year)).filter((iso) => iso !== null).sort();
  const limit = (() => {
    const [y = 1970, m = 1, d = 1] = reference.split("-").map(Number);
    const date = new Date(y, m - 1, d + 15);
    return toISO(date.getFullYear(), date.getMonth() + 1, date.getDate());
  })();
  const past = candidates.filter((iso) => iso <= limit);
  return past[past.length - 1] ?? candidates[0] ?? null;
}
var AMOUNT_RE = /(US\$|USD|EUR|€)?\s*([+-])?\s*(R\$)?\s*([+-])?\s*(\()?\s*(\d{1,3}(?:\.\d{3})*,\d{2}|\d+,\d{2})(?!\d)\s*(\))?\s*(-|DB|CR|D|C)?(?![\d%A-Za-zÀ-ÿ])/g;
function amountsInLine(line) {
  const found = [];
  for (const m of line.matchAll(AMOUNT_RE)) {
    if (m.index === undefined)
      continue;
    const raw = m[6] ?? "";
    const cents = Math.round(Number(raw.replace(/\./g, "").replace(",", ".")) * 100);
    if (!Number.isFinite(cents))
      continue;
    let explicitSign = 0;
    const sign = m[2] ?? m[4];
    if (sign === "-")
      explicitSign = -1;
    else if (sign === "+")
      explicitSign = 1;
    if (m[5] === "(" && m[7] === ")")
      explicitSign = -1;
    const suffix = m[8];
    if (suffix === "-")
      explicitSign = -1;
    else if (suffix === "D" || suffix === "DB")
      explicitSign = -1;
    else if (suffix === "C" || suffix === "CR")
      explicitSign = 1;
    found.push({
      cents,
      explicitSign,
      start: m.index,
      end: m.index + m[0].length,
      foreign: Boolean(m[1])
    });
  }
  return found;
}
function findInstallment(line, hasOtherDate) {
  const keyword = /\bparc(?:ela)?\.?\s*(\d{1,2})\s*(?:\/|de)\s*(\d{1,2})\b/i.exec(line);
  if (keyword && keyword.index !== undefined) {
    const number = Number(keyword[1]);
    const total = Number(keyword[2]);
    if (total >= 2 && number >= 1 && number <= total) {
      return {
        number,
        total,
        start: keyword.index,
        end: keyword.index + keyword[0].length
      };
    }
  }
  if (hasOtherDate) {
    for (const m of line.matchAll(/\b(\d{1,2})\/(\d{1,2})\b(?!\/)/g)) {
      const number = Number(m[1]);
      const total = Number(m[2]);
      if (m.index === undefined)
        continue;
      if (total >= 2 && total <= 60 && number >= 1 && number <= total) {
        return { number, total, start: m.index, end: m.index + m[0].length };
      }
    }
    for (const m of line.matchAll(/\b(\d{1,2})\s+de\s+(\d{1,2})\b/gi)) {
      const number = Number(m[1]);
      const total = Number(m[2]);
      if (m.index === undefined)
        continue;
      if (total >= 2 && total <= 36 && number >= 1 && number <= total) {
        return { number, total, start: m.index, end: m.index + m[0].length };
      }
    }
  }
  return null;
}
var SUMMARY_PATTERNS = [
  { re: /\bsaldo (anterior|inicial)\b/, reason: "saldo anterior/inicial, não é lançamento" },
  { re: /\bsaldo (final|atual|disponivel|em conta|do periodo|total)\b/, reason: "saldo do documento, não é lançamento", totalLabel: "Saldo final no documento" },
  { re: /\btotal (da fatura|a pagar|desta fatura|do mes)\b/, reason: "total da fatura, não é lançamento", totalLabel: "Total da fatura no documento" },
  { re: /\btotal (de )?(entradas|creditos|recebimentos)\b/, reason: "total de entradas do documento", totalLabel: "Total de entradas no documento" },
  { re: /\btotal (de )?(saidas|debitos|pagamentos)\b/, reason: "total de saídas do documento", totalLabel: "Total de saídas no documento" },
  { re: /\b(subtotal|total de compras|total geral)\b/, reason: "subtotal do documento, não é lançamento" },
  { re: /\blimite (de credito|total|disponivel|utilizado)?\b/, reason: "limite do cartão, não é lançamento" },
  { re: /\bcredito (disponivel|total)\b/, reason: "crédito disponível, não é lançamento" },
  { re: /\b(valor|pagamento) minimo\b/, reason: "pagamento mínimo, não é lançamento" },
  { re: /\bsaldo devedor\b/, reason: "saldo devedor, não é lançamento" },
  { re: /^saldo\b/, reason: "saldo do documento, não é lançamento" },
  { re: /\bresumo da fatura\b/, reason: "resumo da fatura, não é lançamento" },
  { re: /^total( de| da| do| geral|:|$)/, reason: "total do documento, não é lançamento" },
  { re: /\bvalor maximo\b/, reason: "valor máximo/limite, não é lançamento" },
  { re: /\bproximas faturas\b/, reason: "próximas faturas, não é lançamento desta" },
  { re: /\bfatura anterior\b/, reason: "fatura anterior, não é lançamento desta" }
];
var INVOICE_PAYMENT_IN_INVOICE = /\b(pagamento recebido|pagamento efetuado|pagamento de fatura|pagto\.? fatura|credito de pagamento|pagamento da fatura anterior)\b/;
var INVOICE_PAYMENT_LINE = /^(pagamentos?|pagamento em\b|pagamento (recebido|efetuado|da fatura|de fatura|anterior))\b/;
var TRANSACTIONS_SECTION_HEADER = /^(compras( e saques| nacionais| internacionais)?|movimentacoes( do periodo| da conta| do cartao)?|lancamentos( do cartao| da fatura| do periodo)?|detalhes da fatura|extrato de movimentacoes)$/;
var INFO_SECTION_HEADER = /^(resumo da fatura|pagamentos|limites?|como funciona|simulac\w*|proximas faturas)\b/;
var INFO_SECTION_AMBIGUOUS_HEADER = /^(parcelamento|informacoes|encargos|atendimento|fale conosco)$/;
var INFO_SECTION_ANYWHERE = /\b(resumo da fatura|como funciona)\b/;
var INFO_SECTION_STRONG_START = /^(resumo da fatura|como funciona)\b/;
var EXPLANATORY_STRONG = /\b(consulte|nao tem juros|nem multa|fatura atual|valor cresce|menor de juros|maior que o|faca o pagamento|ideal para|simulac\w*|como funciona|voce pode|saiba mais|melhor dia|taxa de juros|juros ao mes|ao mes o valor|resumo da fatura|valor maximo|pagamento minimo|limite (total|disponivel|de credito)|credito disponivel)\b/;
var FUNCTION_WORDS = new Set([
  "de",
  "da",
  "do",
  "das",
  "dos",
  "e",
  "em",
  "a",
  "o",
  "para",
  "com",
  "que",
  "no",
  "na",
  "nos",
  "nas",
  "se",
  "ao",
  "um",
  "uma",
  "por",
  "quando",
  "maior",
  "menor",
  "valor",
  "voce",
  "mais",
  "sem",
  "sobre"
]);
function looksLikeSentence(description, normalized, kind) {
  const words = normalized.split(" ").filter(Boolean);
  if (/^\d+\.\s+\p{L}/u.test(description))
    return true;
  if (description.startsWith("("))
    return true;
  if (words.length >= 4 && /\.\s+\p{L}/u.test(description))
    return true;
  const functionCount = words.filter((w) => FUNCTION_WORDS.has(w)).length;
  if (words.length >= 5 && functionCount >= 3)
    return true;
  if (kind === "fatura" && words.length >= 8)
    return true;
  return false;
}
var INVOICE_PAYMENT_IN_STATEMENT = /\b(pagamento|pagto\.?|debito automatico|deb\.? aut\.?)\b[^.]*\b(fatura|cartao)\b|\bfatura\b[^.]*\b(cartao|credito)\b/;
var CREDIT_KEYWORDS = /\b(estorno|devolucao|reembolso|cashback|ajuste a credito|credito de|desconto|bonificacao)\b/;
var INCOME_KEYWORDS = /\b(recebido|recebida|credito|deposito|salario|proventos|rendimento|resgate|transferencia recebida|pix recebido|ted recebida|doc recebido|estorno|reembolso|devolucao|pensao|beneficio|aposentadoria)\b/;
var EXPENSE_KEYWORDS = /\b(enviado|enviada|pagamento|pagto|compra|debito|saque|tarifa|boleto|transferencia enviada|pix enviado|ted enviada|doc enviado|anuidade|juros|multa|iof|encargo|mensalidade|assinatura)\b/;
var FOOTER_OR_HEADER = /\b(pagina \d+|ouvidoria|central de atendimento|sac\b|em caso de duvidas|agencia \d|conta corrente|cpf|cnpj|extrato de conta|fatura do cartao|data descricao valor|historico valor|descricao valor|vencimento fechamento)\b/;
var TRANSACTION_TYPE_WORDS = /\b(pix|pagamento|compra|transferencia|saque|deposito|tarifa|boleto|debito|credito|ted|doc|estorno)\b/;
function cleanDescription(raw) {
  return raw.replace(/R\$\s*/g, " ").replace(/\s+/g, " ").replace(/^[\s\-–—|•·:;,.]+/, "").replace(/[\s\-–—|•·:;,]+$/, "").trim().slice(0, 120);
}
var MOVEMENT_START = /^(?:\d{3,} )?(?:transferencia|transf|pix|ted|doc|enviad[ao]|recebid[ao])\b/;
var MOVEMENT_PHRASE = /\b(?:transferencia|transf|pix|ted|doc)\b(?: \w+){0,3}? (?:enviad[ao]|recebid[ao]|via pix|pelo pix)\b|\b(?:enviad[ao]|recebid[ao]) (?:via|pelo) (?:pix|ted|doc)\b/;
var EXPLANATORY_VOICE = /\b(consulte|voce pode|saiba mais|como funciona|simulac\w*|faca o pagamento|ideal para)\b/;
function isKnownMovement(normalized) {
  if (EXPLANATORY_VOICE.test(normalized))
    return false;
  if (!MOVEMENT_START.test(normalized))
    return false;
  return MOVEMENT_PHRASE.test(normalized) || /^(?:transferencia|transf|pix|ted|doc)(?: via| pelo)?(?: pix)?\b/.test(normalized);
}
function movementDirection(normalized) {
  if (EXPLANATORY_VOICE.test(normalized))
    return null;
  if (!MOVEMENT_PHRASE.test(normalized))
    return null;
  const sent = /\benviad[ao]\b/.exec(normalized);
  const received = /\brecebid[ao]\b/.exec(normalized);
  if (sent && received) {
    return (sent.index ?? 0) < (received.index ?? 0) ? -1 : 1;
  }
  if (sent)
    return -1;
  if (received)
    return 1;
  return null;
}
function counterpartyName(raw) {
  const head = raw.split(/\s+[-–—|•·]\s+|\s{2,}/)[0]?.replace(/\b(cpf|cnpj|agencia|agência|conta|banco)\b.*$/i, "").replace(/[\d•*][\d•*.\-/]*\s*$/, "").trim();
  if (!head || head.length < 3 || head.length > 60)
    return null;
  const normalized = normalizeDescription(head);
  if (!normalized || TRANSACTION_TYPE_WORDS.test(normalized))
    return null;
  if (EXPLANATORY_STRONG.test(normalized) || EXPLANATORY_VOICE.test(normalized)) {
    return null;
  }
  if (looksLikeSentence(head, normalized, "extrato"))
    return null;
  if (!/\p{L}{3,}/u.test(head))
    return null;
  return cleanDescription(head);
}
function removeSpans(line, spans) {
  let result = line;
  const sorted = spans.slice().sort((a, b) => b.start - a.start);
  for (const span of sorted) {
    result = result.slice(0, span.start) + " ".repeat(Math.max(1, span.end - span.start)) + result.slice(span.end);
  }
  return result;
}
function detectInvoiceMeta(lines, referenceDate, todayISO) {
  let invoiceDueDate = null;
  let invoiceClosingDate = null;
  let invoiceMonthHint = null;
  const dateAfter = (line, keyword) => {
    const match = keyword.exec(line);
    if (!match || match.index === undefined)
      return null;
    const rest = line.slice(match.index + match[0].length);
    const found = findDateInLine(rest);
    if (!found)
      return null;
    return found.iso ?? resolvePartialDate(found.day, found.month, referenceDate, todayISO);
  };
  for (const line of lines) {
    const normalized = normalizeDescription(line);
    const isSimulation = /\b(proxima fatura|simulac\w*|parcelamento da fatura|se voce pagar|pagamento minimo)\b/.test(normalized);
    if (!invoiceDueDate && !isSimulation) {
      invoiceDueDate = dateAfter(line, /\b(vencimento|data de vencimento|vence em|vence dia)\b/i);
    }
    if (!invoiceClosingDate && !isSimulation) {
      invoiceClosingDate = dateAfter(line, /\b(fechamento|data de fechamento|fecha em|fechou em)\b/i);
    }
    if (!invoiceMonthHint && !/\bproxima\b/.test(normalized)) {
      const explicit = /\bfatura (?:de |do mes de )?(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro) (?:de )?(\d{4})\b/.exec(normalized) ?? (/\b(fatura|vencimento|resumo|competencia)\b/.test(normalized) ? /\b(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro) (?:de |\/)(\d{4})\b/.exec(normalized) : null);
      if (explicit) {
        const month = MONTH_FULL[explicit[1] ?? ""] ?? 0;
        const year = Number(explicit[2]);
        if (month >= 1 && year >= 2000 && year <= 2100) {
          invoiceMonthHint = `${year}-${month.toString().padStart(2, "0")}`;
        }
      }
    }
    if (invoiceDueDate && invoiceClosingDate && invoiceMonthHint)
      break;
  }
  return { invoiceDueDate, invoiceClosingDate, invoiceMonthHint };
}
function parsePdfText(lines, kind, todayISO, learnedDescriptions = []) {
  const cleanLines = lines.map((line) => line.replace(/\s+/g, " ").trim()).filter(Boolean);
  const allFullDates = cleanLines.flatMap(fullDatesInLine).sort();
  const referenceDate = allFullDates[allFullDates.length - 1] ?? null;
  const ignored = [];
  const documentTotals = [];
  const warnings = [];
  const candidates = [];
  let currentDate = null;
  let currentDateSource = "herdada";
  let section = "desconhecida";
  let pendingDescription = null;
  let lastCandidate = null;
  let headerMentionsBalance = false;
  for (let index = 0;index < cleanLines.length; index += 1) {
    const line = cleanLines[index] ?? "";
    const normalized = normalizeDescription(line);
    if (/\bvalor\b/.test(normalized) && /\bsaldo\b/.test(normalized)) {
      headerMentionsBalance = true;
    }
    const amounts = amountsInLine(line).filter((a) => !a.foreign);
    const installmentKeyword = findInstallment(line, false);
    const masked = installmentKeyword ? removeSpans(line, [installmentKeyword]) : line;
    const foundDate = findDateInLine(masked);
    const dateISO = foundDate ? foundDate.iso ?? resolvePartialDate(foundDate.day, foundDate.month, referenceDate, todayISO) : null;
    const withoutDate = foundDate ? removeSpans(masked, [foundDate]) : masked;
    const descriptionRaw = cleanDescription(removeSpans(withoutDate, amounts));
    const descNorm = normalizeDescription(descriptionRaw);
    const descWords = descNorm.split(" ").filter(Boolean);
    const letters = line.replace(/[^\p{L}]/gu, "");
    const upperRatio = letters.length > 0 ? letters.replace(/[^\p{Lu}]/gu, "").length / letters.length : 0;
    const headerLike = !foundDate || upperRatio >= 0.7;
    if (/^transacoes\b/.test(descNorm) || headerLike && descWords.length <= 6 && TRANSACTIONS_SECTION_HEADER.test(descNorm)) {
      section = "transacoes";
      if (amounts.length > 0) {
        ignored.push({
          text: line,
          reason: "cabeçalho da seção de transações, não é lançamento"
        });
      }
      pendingDescription = null;
      continue;
    }
    if (/^(vencimento|fechamento)\b/.test(descNorm) && (foundDate || descWords.length <= 2)) {
      if (amounts.length > 0) {
        ignored.push({
          text: line,
          reason: "vencimento/fechamento do documento, não é lançamento"
        });
      }
      pendingDescription = null;
      continue;
    }
    if (!(amounts.length > 0 && /^limites?\b/.test(descNorm)) && (descNorm === "pagamentos" || INFO_SECTION_STRONG_START.test(descNorm) || INFO_SECTION_ANYWHERE.test(normalized) || headerLike && descWords.length <= 6 && INFO_SECTION_HEADER.test(descNorm) || headerLike && INFO_SECTION_AMBIGUOUS_HEADER.test(descNorm))) {
      section = "info";
      currentDate = null;
      if (amounts.length > 0) {
        ignored.push({
          text: line,
          reason: "seção informativa do documento, não é lançamento"
        });
      }
      pendingDescription = null;
      continue;
    }
    const summary = SUMMARY_PATTERNS.find((pattern) => pattern.re.test(normalized));
    if (summary && amounts.length > 0) {
      if (kind === "extrato" && dateISO && foundDate && foundDate.start <= 3) {
        currentDate = dateISO;
        currentDateSource = "agrupamento-dia";
      }
      ignored.push({ text: line, reason: summary.reason });
      if (summary.totalLabel) {
        const amount = amounts[amounts.length - 1];
        if (amount && !documentTotals.some((t) => t.label === summary.totalLabel)) {
          documentTotals.push({ label: summary.totalLabel, cents: amount.cents });
        }
      }
      pendingDescription = null;
      continue;
    }
    if (kind === "fatura" && amounts.length > 0 && (INVOICE_PAYMENT_IN_INVOICE.test(normalized) || INVOICE_PAYMENT_LINE.test(descNorm))) {
      ignored.push({
        text: line,
        reason: "pagamento da fatura anterior, não é compra nem estorno"
      });
      pendingDescription = null;
      continue;
    }
    if (amounts.length > 0 && EXPLANATORY_STRONG.test(descNorm) && !(kind === "extrato" && isKnownMovement(descNorm))) {
      ignored.push({
        text: line,
        reason: "texto explicativo do documento, não é lançamento"
      });
      pendingDescription = null;
      continue;
    }
    const weekdayStripped = descNorm.replace(/\b(segunda|terca|quarta|quinta|sexta|sabado|domingo)( feira)?\b/g, "").trim();
    if (dateISO && amounts.length === 0 && weekdayStripped.length <= 2) {
      currentDate = dateISO;
      currentDateSource = "agrupamento-dia";
      pendingDescription = null;
      continue;
    }
    if (amounts.length === 0) {
      const knownMovementLine = kind === "extrato" && isKnownMovement(descNorm);
      if (kind === "extrato" && !knownMovementLine && !foundDate && lastCandidate && lastCandidate.lineIndex === index - 1 && isKnownMovement(lastCandidate.normalized)) {
        const name = counterpartyName(descriptionRaw);
        if (name) {
          if (!lastCandidate.normalized.includes(normalizeDescription(name))) {
            lastCandidate.description = cleanDescription(`${lastCandidate.description} ${name}`);
            lastCandidate.normalized = normalizeDescription(lastCandidate.description);
          }
          pendingDescription = null;
          continue;
        }
      }
      if (!knownMovementLine && (FOOTER_OR_HEADER.test(normalized) || descriptionRaw.length < 3 || section === "info" || EXPLANATORY_STRONG.test(descNorm) || looksLikeSentence(descriptionRaw, descNorm, kind))) {
        pendingDescription = null;
        continue;
      }
      if (lastCandidate && !TRANSACTION_TYPE_WORDS.test(normalized) && descriptionRaw.length <= 48 && lastCandidate.lineIndex === index - 1) {
        lastCandidate.description = cleanDescription(`${lastCandidate.description} ${descriptionRaw}`);
        lastCandidate.normalized = normalizeDescription(lastCandidate.description);
      } else if (dateISO) {
        currentDate = dateISO;
        currentDateSource = "herdada";
        pendingDescription = descriptionRaw;
      } else {
        pendingDescription = descriptionRaw;
      }
      continue;
    }
    if (section === "info" && !foundDate && amounts.length > 0 && !(kind === "extrato" && (isKnownMovement(descNorm) || pendingDescription !== null && isKnownMovement(normalizeDescription(pendingDescription))))) {
      ignored.push({
        text: line,
        reason: "seção informativa do documento, não é lançamento"
      });
      pendingDescription = null;
      continue;
    }
    const itemDate = dateISO ?? currentDate;
    if (!itemDate) {
      ignored.push({ text: line, reason: "valor sem data de lançamento" });
      pendingDescription = null;
      continue;
    }
    const installment = installmentKeyword ?? findInstallment(line, Boolean(foundDate));
    let description = cleanDescription(removeSpans(withoutDate, [
      ...amounts,
      ...installment ? [installment] : []
    ]));
    if (pendingDescription && (description.length <= 12 || isKnownMovement(normalizeDescription(pendingDescription)) || !foundDate && pendingDescription.length <= 48)) {
      description = cleanDescription(`${pendingDescription} ${description}`);
    }
    pendingDescription = null;
    const candidate = {
      lineIndex: index,
      line,
      dateISO: itemDate,
      description: description || "Lançamento importado",
      amounts,
      installment,
      normalized: normalizeDescription(description),
      section,
      dateSource: foundDate ? "propria" : currentDateSource,
      descriptionWasEmpty: !description
    };
    candidates.push(candidate);
    lastCandidate = candidate;
    if (foundDate && dateISO) {
      if (currentDate !== dateISO || currentDateSource !== "agrupamento-dia") {
        currentDate = dateISO;
        currentDateSource = "herdada";
      }
    }
  }
  const multiAmount = candidates.filter((c) => c.amounts.length >= 2);
  let balanceColumn = false;
  if (multiAmount.length >= 2) {
    let matches = 0;
    for (let i = 1;i < multiAmount.length; i += 1) {
      const prev = multiAmount[i - 1];
      const curr = multiAmount[i];
      if (!prev || !curr)
        continue;
      const prevBalance = prev.amounts[prev.amounts.length - 1];
      const currBalance = curr.amounts[curr.amounts.length - 1];
      const currValue = curr.amounts[curr.amounts.length - 2];
      if (!prevBalance || !currBalance || !currValue)
        continue;
      const signedPrevBalance = prevBalance.explicitSign === -1 ? -prevBalance.cents : prevBalance.cents;
      const signedCurrBalance = currBalance.explicitSign === -1 ? -currBalance.cents : currBalance.cents;
      const signedValue = currValue.explicitSign === 0 ? null : currValue.explicitSign * currValue.cents;
      if (signedValue !== null && signedPrevBalance + signedValue === signedCurrBalance) {
        matches += 1;
      }
    }
    balanceColumn = matches >= 2 || matches >= 1 && headerMentionsBalance;
  } else if (multiAmount.length === 1 && headerMentionsBalance) {
    balanceColumn = true;
  }
  const lowercaseStarts = candidates.filter((c) => /^\p{Ll}/u.test(c.description)).length;
  const lowercaseIsSignal = candidates.length > 0 && lowercaseStarts / candidates.length < 0.5;
  const suspectReasonFor = (candidate) => {
    if (candidate.descriptionWasEmpty)
      return "sem descrição no documento";
    const recognized = isRecognizedDescription(candidate.description, learnedDescriptions);
    const knownMovement = kind === "extrato" && isKnownMovement(candidate.normalized);
    if (candidate.section === "info" && !knownMovement) {
      return "fora da seção de transações do documento";
    }
    if (kind === "fatura" && candidate.dateSource === "herdada") {
      return "sem data própria na linha";
    }
    if (!recognized && !knownMovement && looksLikeSentence(candidate.description, candidate.normalized, kind)) {
      return "descrição com cara de texto explicativo";
    }
    const firstWord = candidate.normalized.split(" ")[0] ?? "";
    if (!recognized && !knownMovement && lowercaseIsSignal && /^\p{Ll}/u.test(candidate.description) && firstWord.length >= 3) {
      return "descrição com cara de texto explicativo";
    }
    return null;
  };
  const items = [];
  let guessedSigns = 0;
  let suspectCount = 0;
  for (const candidate of candidates) {
    const usable = balanceColumn ? candidate.amounts.slice(0, -1) : candidate.amounts;
    const nonZero = usable.filter((a) => a.cents > 0);
    const amount = (nonZero.length > 0 ? nonZero : usable)[(nonZero.length > 0 ? nonZero : usable).length - 1];
    if (!amount || amount.cents === 0) {
      ignored.push({ text: candidate.line, reason: "valor zerado" });
      continue;
    }
    let signedCents;
    let signGuessed = false;
    const direction = kind === "extrato" ? movementDirection(candidate.normalized) : null;
    if (direction !== null) {
      signedCents = direction * amount.cents;
      signGuessed = amount.explicitSign !== direction;
    } else if (amount.explicitSign !== 0) {
      signedCents = kind === "fatura" ? amount.explicitSign === -1 || CREDIT_KEYWORDS.test(candidate.normalized) ? amount.cents : -amount.cents : amount.explicitSign * amount.cents;
    } else if (kind === "fatura") {
      signedCents = CREDIT_KEYWORDS.test(candidate.normalized) ? amount.cents : -amount.cents;
    } else if (INCOME_KEYWORDS.test(candidate.normalized)) {
      signedCents = amount.cents;
      signGuessed = true;
    } else if (EXPENSE_KEYWORDS.test(candidate.normalized)) {
      signedCents = -amount.cents;
      signGuessed = true;
    } else {
      signedCents = -amount.cents;
      signGuessed = true;
    }
    if (signGuessed)
      guessedSigns += 1;
    const suspectReason = suspectReasonFor(candidate);
    if (suspectReason)
      suspectCount += 1;
    items.push({
      key: `linha-${candidate.lineIndex}`,
      date: candidate.dateISO,
      description: candidate.description,
      signedCents,
      installmentNumber: candidate.installment?.number ?? null,
      installmentTotal: candidate.installment?.total ?? null,
      invoicePaymentCandidate: kind === "extrato" && signedCents < 0 && INVOICE_PAYMENT_IN_STATEMENT.test(candidate.normalized),
      signGuessed,
      suspectReason,
      recognized: isRecognizedDescription(candidate.description, learnedDescriptions),
      rawLine: candidate.line
    });
  }
  if (suspectCount > 0) {
    warnings.push(`${suspectCount} item(ns) duvidoso(s) (texto informativo, sem data própria ou fora da seção de transações) ficou(aram) desmarcado(s) no fim da prévia — marque só se for lançamento de verdade.`);
  }
  if (items.length === 0) {
    warnings.push("Nenhum lançamento foi identificado neste PDF. Confira se o arquivo é mesmo o extrato/fatura e se ele tem texto selecionável (PDF de imagem escaneada não tem).");
  }
  if (guessedSigns > 0) {
    warnings.push(`${guessedSigns} item(ns) sem sinal claro no documento: entrada/saída foi deduzida da descrição — confira na prévia.`);
  }
  if (balanceColumn) {
    warnings.push("O documento traz uma coluna de saldo ao lado do valor; ela foi ignorada e só o valor de cada lançamento entrou na prévia.");
  }
  const meta = kind === "fatura" ? detectInvoiceMeta(cleanLines, referenceDate, todayISO) : {
    invoiceDueDate: null,
    invoiceClosingDate: null,
    invoiceMonthHint: null
  };
  return { items, ignored, documentTotals, referenceDate, ...meta, warnings };
}
function importedInvoiceMonth(card, item) {
  const firstMonth = invoiceCycleFor(item.date, card.closingDay, card.dueDay).competenceMonth;
  const offset = Math.max(0, (item.installmentNumber ?? 1) - 1);
  return shiftMonthKey(firstMonth, offset);
}
function invoiceMonthFromDueDate(card, dueDate) {
  const dueMonth = dueDate.slice(0, 7);
  const [y = "1970", m = "01"] = dueMonth.split("-");
  const closingDay = Math.min(card.closingDay, lastDayOfMonth(Number(y), Number(m)));
  const closingThisMonth = `${dueMonth}-${closingDay.toString().padStart(2, "0")}`;
  return closingThisMonth < dueDate ? dueMonth : shiftMonthKey(dueMonth, -1);
}
function futureInstallmentMonths(documentMonth, installmentNumber, installmentTotal) {
  if (!installmentNumber || !installmentTotal)
    return [];
  const months = [];
  for (let next = installmentNumber + 1;next <= installmentTotal; next += 1) {
    months.push(shiftMonthKey(documentMonth, next - installmentNumber));
  }
  return months;
}
var GENERIC_DESCRIPTION_WORDS = new Set([
  "transferencia",
  "transf",
  "pix",
  "ted",
  "doc",
  "enviada",
  "enviado",
  "recebida",
  "recebido",
  "via",
  "pelo",
  "pela",
  "para",
  "de",
  "da",
  "do",
  "das",
  "dos",
  "e",
  "pagamento",
  "pagto",
  "compra",
  "debito",
  "credito",
  "cartao",
  "parcela",
  "parc"
]);
function descriptionsMatchForDuplicate(a, b) {
  const na = learnedDescriptionKey(a);
  const nb = learnedDescriptionKey(b);
  if (!na || !nb)
    return false;
  if (na === nb)
    return true;
  const [shorter, longer] = na.length <= nb.length ? [na, nb] : [nb, na];
  if (longer.startsWith(`${shorter} `) || longer.endsWith(` ${shorter}`)) {
    return true;
  }
  const meaningful = shorter.split(" ").filter((word) => word.length >= 3 && !GENERIC_DESCRIPTION_WORDS.has(word));
  if (meaningful.length === 0)
    return false;
  const longerWords = new Set(longer.split(" "));
  return meaningful.every((word) => longerWords.has(word));
}
function findProbableDuplicate(item, kind, destinationId, card, existing, documentMonth) {
  for (const tx of existing) {
    if (tx.status === "cancelado")
      continue;
    if (!descriptionsMatchForDuplicate(item.description, tx.description)) {
      continue;
    }
    if (kind === "extrato") {
      if (tx.accountId !== destinationId || tx.cardId)
        continue;
      const expectedType = item.signedCents >= 0 ? "receita" : "despesa";
      if (tx.type !== expectedType)
        continue;
      if (tx.amountCents !== Math.abs(item.signedCents))
        continue;
      if (tx.competenceDate !== item.date)
        continue;
      return tx;
    }
    if (tx.cardId !== destinationId || tx.type !== "despesa")
      continue;
    if (tx.purchaseDate && tx.purchaseDate !== item.date)
      continue;
    if (tx.anticipationId && documentMonth && tx.anticipatedFromMonth === documentMonth && item.installmentNumber && item.installmentTotal && tx.installmentNumber === item.installmentNumber && tx.installmentTotal === item.installmentTotal && (tx.amountCents === -item.signedCents || tx.anticipatedOriginalAmountCents === -item.signedCents)) {
      return tx;
    }
    if (tx.amountCents !== -item.signedCents)
      continue;
    const txMonth = tx.invoiceMonth ?? (card ? invoiceCycleFor(tx.competenceDate, card.closingDay, card.dueDay).competenceMonth : tx.competenceDate.slice(0, 7));
    if (documentMonth && txMonth !== documentMonth)
      continue;
    if (item.installmentNumber && item.installmentTotal) {
      if (tx.installmentNumber !== item.installmentNumber || tx.installmentTotal !== item.installmentTotal) {
        continue;
      }
      return tx;
    }
    if (tx.installmentNumber && tx.installmentTotal)
      continue;
    if (tx.purchaseDate === item.date || !tx.purchaseDate && tx.competenceDate === item.date) {
      return tx;
    }
  }
  return null;
}
var CATEGORY_HINTS = [
  { keywords: /\b(supermercado|mercado|atacadao|carrefour|assai|hortifruti|acougue)\b/, categoryFragments: ["mercado", "supermercado", "alimentacao"] },
  { keywords: /\b(ifood|restaurante|lanchonete|padaria|pizzaria|hamburguer|lanche|marmita|delivery)\b/, categoryFragments: ["alimentacao", "restaurante", "comida"] },
  { keywords: /\b(posto|combustivel|gasolina|etanol|shell|ipiranga|petrobras)\b/, categoryFragments: ["combustivel", "transporte", "carro"] },
  { keywords: /\b(uber|99app|taxi|onibus|metro|passagem|pedagio|estacionamento)\b/, categoryFragments: ["transporte"] },
  { keywords: /\b(farmacia|drogaria|droga raia|pacheco|ultrafarma)\b/, categoryFragments: ["farmacia", "saude"] },
  { keywords: /\b(hospital|clinica|laboratorio|unimed|plano de saude|dentista|odonto)\b/, categoryFragments: ["saude"] },
  { keywords: /\b(netflix|spotify|amazon prime|disney|hbo|youtube premium|assinatura|icloud|google one)\b/, categoryFragments: ["assinaturas", "assinatura", "lazer"] },
  { keywords: /\b(academia|smart fit|gympass|wellhub)\b/, categoryFragments: ["academia", "saude", "lazer"] },
  { keywords: /\b(escola|faculdade|curso|udemy|alura|mensalidade escolar)\b/, categoryFragments: ["educacao", "escola"] },
  { keywords: /\b(energia|enel|light|cemig|copel|conta de luz|eletricidade)\b/, categoryFragments: ["moradia", "contas da casa", "energia", "casa", "contas"] },
  { keywords: /\b(sabesp|saneamento|conta de agua|caesb|copasa)\b/, categoryFragments: ["moradia", "contas da casa", "casa", "contas"] },
  { keywords: /\b(internet|fibra|vivo|claro|tim|oi movel|banda larga)\b/, categoryFragments: ["internet", "celular", "contas"] },
  { keywords: /\b(aluguel|condominio|imobiliaria)\b/, categoryFragments: ["moradia", "casa"] },
  { keywords: /\b(petshop|pet shop|veterinario|racao)\b/, categoryFragments: ["pets", "pet"] },
  { keywords: /\b(amazon|mercado livre|shopee|magalu|magazine luiza|americanas|aliexpress)\b/, categoryFragments: ["compras"] },
  { keywords: /\b(salario|proventos|folha de pagamento)\b/, categoryFragments: ["renda", "salario"] }
];
function suggestCategoryId(description, categories, existing) {
  const validIds = new Set(categories.map((c) => c.id));
  const counts = new Map;
  for (const tx of existing) {
    if (!tx.categoryId || !validIds.has(tx.categoryId))
      continue;
    if (descriptionSimilarity(description, tx.description) >= 0.8) {
      counts.set(tx.categoryId, (counts.get(tx.categoryId) ?? 0) + 1);
    }
  }
  const learned = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  if (learned)
    return learned[0];
  const normalized = normalizeDescription(description);
  for (const hint of CATEGORY_HINTS) {
    if (!hint.keywords.test(normalized))
      continue;
    for (const fragment of hint.categoryFragments) {
      const category = categories.find((c) => normalizeDescription(c.name).includes(fragment));
      if (category)
        return category.id;
    }
  }
  return null;
}

// src/core/pdf-text.ts
class PdfExtractError extends Error {
  kind;
  constructor(kind, message) {
    super(message);
    this.kind = kind;
  }
}
function bytesToLatin1(bytes) {
  const parts = [];
  let current = "";
  for (const byte of bytes) {
    current += String.fromCharCode(byte);
    if (current.length >= 8192) {
      parts.push(current);
      current = "";
    }
  }
  parts.push(current);
  return parts.join("");
}
function latin1ToBytes(text) {
  const bytes = new Uint8Array(text.length);
  for (let i = 0;i < text.length; i += 1)
    bytes[i] = text.charCodeAt(i) & 255;
  return bytes;
}
function parseIndirectObjects(data) {
  const text = bytesToLatin1(data);
  const objects = new Map;
  const headerRe = /(\d+)\s+(\d+)\s+obj\b/g;
  let match;
  while ((match = headerRe.exec(text)) !== null) {
    const id = Number(match[1]);
    const bodyStart = match.index + match[0].length;
    const endIndex = text.indexOf("endobj", bodyStart);
    if (endIndex === -1)
      continue;
    const body = text.slice(bodyStart, endIndex);
    let dict = body;
    let stream = null;
    const streamKeyword = /\bstream\r?\n|\bstream\r/.exec(body);
    if (streamKeyword) {
      dict = body.slice(0, streamKeyword.index);
      const dataStart = bodyStart + streamKeyword.index + streamKeyword[0].length;
      const lengthMatch = /\/Length\s+(\d+)(?!\s+\d+\s+R)/.exec(dict);
      if (lengthMatch) {
        const length = Number(lengthMatch[1]);
        stream = data.slice(dataStart, dataStart + length);
      } else {
        const streamEnd = text.indexOf("endstream", dataStart);
        if (streamEnd !== -1) {
          let end = streamEnd;
          if (text[end - 1] === `
`)
            end -= 1;
          if (text[end - 1] === "\r")
            end -= 1;
          stream = data.slice(dataStart, end);
        }
      }
    }
    objects.set(id, { dict, stream });
  }
  return objects;
}
async function inflate(bytes) {
  if (typeof DecompressionStream === "undefined") {
    throw new PdfExtractError("invalid", "Este aparelho não conseguiu descomprimir o PDF. Tente em outro navegador ou exporte o documento de novo no banco.");
  }
  const stream = new DecompressionStream("deflate");
  const writer = stream.writable.getWriter();
  writer.write(bytes).catch(() => {
    return;
  });
  writer.close().catch(() => {
    return;
  });
  const chunks = [];
  const reader = stream.readable.getReader();
  for (;; ) {
    const { done, value } = await reader.read();
    if (done)
      break;
    if (value)
      chunks.push(value);
  }
  const total = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const result = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }
  return result;
}
function decodeAsciiHex(bytes) {
  const text = bytesToLatin1(bytes).replace(/[^0-9a-fA-F>]/g, "");
  const hex = text.split(">")[0] ?? "";
  const padded = hex.length % 2 ? `${hex}0` : hex;
  const result = new Uint8Array(padded.length / 2);
  for (let i = 0;i < result.length; i += 1) {
    result[i] = parseInt(padded.slice(i * 2, i * 2 + 2), 16);
  }
  return result;
}
function decodeAscii85(bytes) {
  const text = bytesToLatin1(bytes);
  const result = [];
  let group = [];
  for (const char of text) {
    if (char === "z" && group.length === 0) {
      result.push(0, 0, 0, 0);
      continue;
    }
    if (char === "~")
      break;
    const code = char.charCodeAt(0);
    if (code < 33 || code > 117)
      continue;
    group.push(code - 33);
    if (group.length === 5) {
      let value = 0;
      for (const digit of group)
        value = value * 85 + digit;
      result.push(value >>> 24 & 255, value >>> 16 & 255, value >>> 8 & 255, value & 255);
      group = [];
    }
  }
  if (group.length > 1) {
    const padded = [...group, ...Array(5 - group.length).fill(84)];
    let value = 0;
    for (const digit of padded)
      value = value * 85 + digit;
    const bytesOut = [
      value >>> 24 & 255,
      value >>> 16 & 255,
      value >>> 8 & 255,
      value & 255
    ];
    result.push(...bytesOut.slice(0, group.length - 1));
  }
  return new Uint8Array(result);
}
function decodeRunLength(bytes) {
  const result = [];
  let i = 0;
  while (i < bytes.length) {
    const length = bytes[i] ?? 128;
    i += 1;
    if (length === 128)
      break;
    if (length < 128) {
      for (let j = 0;j <= length && i < bytes.length; j += 1) {
        result.push(bytes[i] ?? 0);
        i += 1;
      }
    } else {
      const value = bytes[i] ?? 0;
      i += 1;
      for (let j = 0;j < 257 - length; j += 1)
        result.push(value);
    }
  }
  return new Uint8Array(result);
}
function applyPredictor(bytes, predictor, columns) {
  if (predictor <= 1 || columns <= 0)
    return bytes;
  const rowSize = columns;
  if (predictor === 2) {
    const result = new Uint8Array(bytes);
    for (let rowStart = 0;rowStart < result.length; rowStart += rowSize) {
      for (let i = 1;i < rowSize && rowStart + i < result.length; i += 1) {
        result[rowStart + i] = (result[rowStart + i] ?? 0) + (result[rowStart + i - 1] ?? 0) & 255;
      }
    }
    return result;
  }
  const stride = rowSize + 1;
  const rows = Math.floor(bytes.length / stride);
  const result = new Uint8Array(rows * rowSize);
  for (let row = 0;row < rows; row += 1) {
    const filter = bytes[row * stride] ?? 0;
    const current = bytes.subarray(row * stride + 1, (row + 1) * stride);
    const previous = row > 0 ? result.subarray((row - 1) * rowSize, row * rowSize) : null;
    const out = result.subarray(row * rowSize, (row + 1) * rowSize);
    for (let i = 0;i < rowSize; i += 1) {
      const raw = current[i] ?? 0;
      const left = i > 0 ? out[i - 1] ?? 0 : 0;
      const up = previous ? previous[i] ?? 0 : 0;
      const upLeft = previous && i > 0 ? previous[i - 1] ?? 0 : 0;
      let value;
      switch (filter) {
        case 1:
          value = raw + left;
          break;
        case 2:
          value = raw + up;
          break;
        case 3:
          value = raw + Math.floor((left + up) / 2);
          break;
        case 4: {
          const p = left + up - upLeft;
          const pa = Math.abs(p - left);
          const pb = Math.abs(p - up);
          const pc = Math.abs(p - upLeft);
          value = raw + (pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft);
          break;
        }
        default:
          value = raw;
      }
      out[i] = value & 255;
    }
  }
  return result;
}
async function decodeStream(object) {
  if (!object.stream)
    return null;
  let bytes = object.stream;
  const filterMatch = /\/Filter\s*(\[[^\]]*\]|\/[A-Za-z0-9]+)/.exec(object.dict);
  if (!filterMatch)
    return bytes;
  const filters = [...(filterMatch[1] ?? "").matchAll(/\/([A-Za-z0-9]+)/g)].map((m) => m[1] ?? "");
  for (const filter of filters) {
    try {
      if (filter === "FlateDecode" || filter === "Fl") {
        bytes = await inflate(bytes);
        const predictor = Number(/\/Predictor\s+(\d+)/.exec(object.dict)?.[1] ?? 1);
        const columns = Number(/\/Columns\s+(\d+)/.exec(object.dict)?.[1] ?? 1);
        bytes = applyPredictor(bytes, predictor, columns);
      } else if (filter === "ASCIIHexDecode" || filter === "AHx") {
        bytes = decodeAsciiHex(bytes);
      } else if (filter === "ASCII85Decode" || filter === "A85") {
        bytes = decodeAscii85(bytes);
      } else if (filter === "RunLengthDecode" || filter === "RL") {
        bytes = decodeRunLength(bytes);
      } else {
        return null;
      }
    } catch (error) {
      if (error instanceof PdfExtractError)
        throw error;
      return null;
    }
  }
  return bytes;
}
async function expandObjectStreams(objects) {
  for (const object of [...objects.values()]) {
    if (!/\/Type\s*\/ObjStm\b/.test(object.dict))
      continue;
    const decoded = await decodeStream(object);
    if (!decoded)
      continue;
    const first = Number(/\/First\s+(\d+)/.exec(object.dict)?.[1] ?? 0);
    const count = Number(/\/N\s+(\d+)/.exec(object.dict)?.[1] ?? 0);
    if (!first || !count)
      continue;
    const header = bytesToLatin1(decoded.subarray(0, first));
    const pairs = [...header.matchAll(/(\d+)\s+(\d+)/g)].map((m) => ({
      id: Number(m[1]),
      offset: Number(m[2])
    }));
    pairs.forEach((pair, index) => {
      if (objects.has(pair.id))
        return;
      const start = first + pair.offset;
      const end = index + 1 < pairs.length ? first + (pairs[index + 1]?.offset ?? 0) : decoded.length;
      objects.set(pair.id, {
        dict: bytesToLatin1(decoded.subarray(start, end)),
        stream: null
      });
    });
  }
}
function refOf(dict, key) {
  const match = new RegExp(`/${key}\\s+(\\d+)\\s+\\d+\\s+R\\b`).exec(dict);
  return match ? Number(match[1]) : null;
}
function nameOf(dict, key) {
  const match = new RegExp(`/${key}\\s*/([A-Za-z0-9+._-]+)`).exec(dict);
  return match ? match[1] ?? null : null;
}
function subDictOf(dict, key) {
  const keyIndex = dict.indexOf(`/${key}`);
  if (keyIndex === -1)
    return null;
  const start = dict.indexOf("<<", keyIndex);
  if (start === -1)
    return null;
  let depth = 0;
  for (let i = start;i < dict.length - 1; i += 1) {
    const pair = dict.slice(i, i + 2);
    if (pair === "<<") {
      depth += 1;
      i += 1;
    } else if (pair === ">>") {
      depth -= 1;
      i += 1;
      if (depth === 0)
        return dict.slice(start, i + 1);
    }
  }
  return null;
}
function resolveDict(objects, dict, key) {
  const ref = refOf(dict, key);
  if (ref !== null)
    return objects.get(ref)?.dict ?? null;
  return subDictOf(dict, key);
}
var WIN_ANSI_HIGH = {
  128: "€",
  130: "‚",
  131: "ƒ",
  132: "„",
  133: "…",
  134: "†",
  135: "‡",
  136: "ˆ",
  137: "‰",
  138: "Š",
  139: "‹",
  140: "Œ",
  142: "Ž",
  145: "‘",
  146: "’",
  147: "“",
  148: "”",
  149: "•",
  150: "–",
  151: "—",
  152: "˜",
  153: "™",
  154: "š",
  155: "›",
  156: "œ",
  158: "ž",
  159: "Ÿ"
};
var GLYPH_NAMES = {
  space: " ",
  exclam: "!",
  quotedbl: '"',
  numbersign: "#",
  dollar: "$",
  percent: "%",
  ampersand: "&",
  quotesingle: "'",
  parenleft: "(",
  parenright: ")",
  asterisk: "*",
  plus: "+",
  comma: ",",
  hyphen: "-",
  period: ".",
  slash: "/",
  colon: ":",
  semicolon: ";",
  less: "<",
  equal: "=",
  greater: ">",
  question: "?",
  at: "@",
  bracketleft: "[",
  backslash: "\\",
  bracketright: "]",
  asciicircum: "^",
  underscore: "_",
  grave: "`",
  braceleft: "{",
  bar: "|",
  braceright: "}",
  asciitilde: "~",
  bullet: "•",
  Euro: "€",
  sterling: "£",
  yen: "¥",
  cent: "¢",
  currency: "¤",
  degree: "°",
  plusminus: "±",
  multiply: "×",
  divide: "÷",
  minus: "−",
  endash: "–",
  emdash: "—",
  quoteleft: "‘",
  quoteright: "’",
  quotedblleft: "“",
  quotedblright: "”",
  ellipsis: "…",
  guilsinglleft: "‹",
  guilsinglright: "›",
  guillemotleft: "«",
  guillemotright: "»",
  nbspace: " ",
  Agrave: "À",
  Aacute: "Á",
  Acircumflex: "Â",
  Atilde: "Ã",
  Adieresis: "Ä",
  Aring: "Å",
  AE: "Æ",
  Ccedilla: "Ç",
  Egrave: "È",
  Eacute: "É",
  Ecircumflex: "Ê",
  Edieresis: "Ë",
  Igrave: "Ì",
  Iacute: "Í",
  Icircumflex: "Î",
  Idieresis: "Ï",
  Eth: "Ð",
  Ntilde: "Ñ",
  Ograve: "Ò",
  Oacute: "Ó",
  Ocircumflex: "Ô",
  Otilde: "Õ",
  Odieresis: "Ö",
  Oslash: "Ø",
  Ugrave: "Ù",
  Uacute: "Ú",
  Ucircumflex: "Û",
  Udieresis: "Ü",
  Yacute: "Ý",
  Thorn: "Þ",
  germandbls: "ß",
  agrave: "à",
  aacute: "á",
  acircumflex: "â",
  atilde: "ã",
  adieresis: "ä",
  aring: "å",
  ae: "æ",
  ccedilla: "ç",
  egrave: "è",
  eacute: "é",
  ecircumflex: "ê",
  edieresis: "ë",
  igrave: "ì",
  iacute: "í",
  icircumflex: "î",
  idieresis: "ï",
  eth: "ð",
  ntilde: "ñ",
  ograve: "ò",
  oacute: "ó",
  ocircumflex: "ô",
  otilde: "õ",
  odieresis: "ö",
  oslash: "ø",
  ugrave: "ù",
  uacute: "ú",
  ucircumflex: "û",
  udieresis: "ü",
  yacute: "ý",
  thorn: "þ",
  ydieresis: "ÿ",
  ordfeminine: "ª",
  ordmasculine: "º",
  section: "§",
  paragraph: "¶",
  dagger: "†",
  daggerdbl: "‡",
  trademark: "™",
  copyright: "©",
  registered: "®",
  logicalnot: "¬",
  brokenbar: "¦",
  dieresis: "¨",
  macron: "¯",
  acute: "´",
  cedilla: "¸",
  periodcentered: "·",
  exclamdown: "¡",
  questiondown: "¿",
  fraction: "⁄",
  perthousand: "‰"
};
function hexToUnicode(hex) {
  const clean = hex.replace(/[^0-9a-fA-F]/g, "");
  let result = "";
  if (clean.length % 4 === 0 && clean.length >= 4) {
    for (let i = 0;i < clean.length; i += 4) {
      result += String.fromCharCode(parseInt(clean.slice(i, i + 4), 16));
    }
    return result;
  }
  for (let i = 0;i + 1 < clean.length; i += 2) {
    result += String.fromCharCode(parseInt(clean.slice(i, i + 2), 16));
  }
  return result;
}
function parseToUnicode(cmap) {
  const map = new Map;
  let codeLength = 2;
  const codespace = /begincodespacerange([\s\S]*?)endcodespacerange/.exec(cmap);
  if (codespace) {
    const first = /<([0-9a-fA-F]+)>/.exec(codespace[1] ?? "");
    if (first)
      codeLength = Math.max(1, (first[1] ?? "").length / 2);
  }
  for (const section of cmap.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
    for (const pair of (section[1] ?? "").matchAll(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g)) {
      map.set(parseInt(pair[1] ?? "0", 16), hexToUnicode(pair[2] ?? ""));
    }
  }
  for (const section of cmap.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
    const body = section[1] ?? "";
    for (const range of body.matchAll(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*\[([^\]]*)\]/g)) {
      const start = parseInt(range[1] ?? "0", 16);
      const values = [...(range[3] ?? "").matchAll(/<([0-9a-fA-F]+)>/g)];
      values.forEach((value, index) => {
        map.set(start + index, hexToUnicode(value[1] ?? ""));
      });
    }
    for (const range of body.matchAll(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g)) {
      const start = parseInt(range[1] ?? "0", 16);
      const end = parseInt(range[2] ?? "0", 16);
      const baseHex = range[3] ?? "";
      const base = parseInt(baseHex.slice(-4) || "0", 16);
      const prefix = baseHex.length > 4 ? hexToUnicode(baseHex.slice(0, -4)) : "";
      for (let code = start;code <= end && code - start < 1e4; code += 1) {
        map.set(code, prefix + String.fromCharCode(base + (code - start)));
      }
    }
  }
  return { map, codeLength };
}
async function fontInfo(objects, fontDict) {
  const subtype = nameOf(fontDict, "Subtype");
  let codeLength = subtype === "Type0" ? 2 : 1;
  let toUnicode = null;
  const toUnicodeRef = refOf(fontDict, "ToUnicode");
  if (toUnicodeRef !== null) {
    const cmapObject = objects.get(toUnicodeRef);
    if (cmapObject) {
      const decoded = await decodeStream(cmapObject);
      if (decoded) {
        const parsed = parseToUnicode(bytesToLatin1(decoded));
        toUnicode = parsed.map;
        codeLength = parsed.codeLength;
      }
    }
  }
  let differences = null;
  const encodingDict = resolveDict(objects, fontDict, "Encoding");
  if (encodingDict) {
    const diffMatch = /\/Differences\s*\[([\s\S]*?)\]/.exec(encodingDict);
    if (diffMatch) {
      differences = new Map;
      let code = 0;
      for (const token of (diffMatch[1] ?? "").matchAll(/(\d+)|\/([A-Za-z0-9._-]+)/g)) {
        if (token[1])
          code = Number(token[1]);
        else if (token[2]) {
          const glyph = GLYPH_NAMES[token[2]] ?? (token[2].length === 1 ? token[2] : "");
          if (glyph)
            differences.set(code, glyph);
          code += 1;
        }
      }
    }
  }
  return { codeLength, toUnicode, differences };
}
function decodeGlyphs(bytes, font) {
  let result = "";
  if (font.codeLength === 2) {
    for (let i = 0;i + 1 < bytes.length; i += 2) {
      const code = (bytes[i] ?? 0) << 8 | (bytes[i + 1] ?? 0);
      result += font.toUnicode?.get(code) ?? "";
    }
    return result;
  }
  for (const byte of bytes) {
    const mapped = font.toUnicode?.get(byte) ?? font.differences?.get(byte);
    if (mapped !== undefined) {
      result += mapped;
    } else if (byte >= 128 && byte <= 159) {
      result += WIN_ANSI_HIGH[byte] ?? "";
    } else {
      result += String.fromCharCode(byte);
    }
  }
  return result;
}
function parseLiteralString(bytes, start) {
  const result = [];
  let depth = 1;
  let i = start + 1;
  while (i < bytes.length && depth > 0) {
    const byte = bytes[i] ?? 0;
    if (byte === 92) {
      const next = bytes[i + 1] ?? 0;
      const escapes = {
        110: 10,
        114: 13,
        116: 9,
        98: 8,
        102: 12,
        40: 40,
        41: 41,
        92: 92
      };
      if (next in escapes) {
        result.push(escapes[next] ?? next);
        i += 2;
      } else if (next >= 48 && next <= 55) {
        let octal = "";
        let j = i + 1;
        while (j < bytes.length && octal.length < 3) {
          const digit = bytes[j] ?? 0;
          if (digit < 48 || digit > 55)
            break;
          octal += String.fromCharCode(digit);
          j += 1;
        }
        result.push(parseInt(octal, 8) & 255);
        i = j;
      } else if (next === 13 || next === 10) {
        i += next === 13 && bytes[i + 2] === 10 ? 3 : 2;
      } else {
        result.push(next);
        i += 2;
      }
      continue;
    }
    if (byte === 40)
      depth += 1;
    if (byte === 41) {
      depth -= 1;
      if (depth === 0) {
        i += 1;
        break;
      }
    }
    result.push(byte);
    i += 1;
  }
  return { bytes: new Uint8Array(result), end: i };
}
var IDENTITY = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
function multiply(m, n) {
  return {
    a: m.a * n.a + m.b * n.c,
    b: m.a * n.b + m.b * n.d,
    c: m.c * n.a + m.d * n.c,
    d: m.c * n.b + m.d * n.d,
    e: m.e * n.a + m.f * n.c + n.e,
    f: m.e * n.b + m.f * n.d + n.f
  };
}
function extractPageText(content, fonts, page) {
  const items = [];
  const operands = [];
  let ctm = { ...IDENTITY };
  const ctmStack = [];
  let font = null;
  let fontSize = 10;
  let leading = 0;
  let lineX = 0;
  let lineY = 0;
  let textX = 0;
  let textY = 0;
  const showText = (bytes) => {
    if (!font)
      return;
    const str = decodeGlyphs(bytes, font);
    if (!str.trim()) {
      textX += str.length * fontSize * 0.3;
      return;
    }
    const x = ctm.a * textX + ctm.c * textY + ctm.e;
    const y = ctm.b * textX + ctm.d * textY + ctm.f;
    const width = str.length * fontSize * 0.5 * Math.abs(ctm.a || 1);
    items.push({ str, x, y, width, page });
    textX += str.length * fontSize * 0.5;
  };
  const numberAt = (index) => {
    const operand = operands[operands.length - 1 - index];
    return operand?.kind === "number" ? operand.value : 0;
  };
  const handleOperator = (operator) => {
    switch (operator) {
      case "q":
        ctmStack.push(ctm);
        break;
      case "Q":
        ctm = ctmStack.pop() ?? { ...IDENTITY };
        break;
      case "cm":
        ctm = multiply({
          a: numberAt(5),
          b: numberAt(4),
          c: numberAt(3),
          d: numberAt(2),
          e: numberAt(1),
          f: numberAt(0)
        }, ctm);
        break;
      case "BT":
        lineX = 0;
        lineY = 0;
        textX = 0;
        textY = 0;
        break;
      case "Tf": {
        const nameOperand = operands[operands.length - 2];
        if (nameOperand?.kind === "name") {
          font = fonts.get(nameOperand.value) ?? font;
        }
        fontSize = numberAt(0) || fontSize;
        break;
      }
      case "TL":
        leading = numberAt(0);
        break;
      case "Td":
      case "TD": {
        const tx = numberAt(1);
        const ty = numberAt(0);
        lineX += tx;
        lineY += ty;
        textX = lineX;
        textY = lineY;
        if (operator === "TD")
          leading = -ty;
        break;
      }
      case "Tm":
        lineX = numberAt(1);
        lineY = numberAt(0);
        textX = lineX;
        textY = lineY;
        break;
      case "T*":
        lineY -= leading;
        textX = lineX;
        textY = lineY;
        break;
      case "Tj": {
        const operand = operands[operands.length - 1];
        if (operand?.kind === "string")
          showText(operand.bytes);
        break;
      }
      case "'":
      case '"': {
        lineY -= leading;
        textX = lineX;
        textY = lineY;
        const operand = operands[operands.length - 1];
        if (operand?.kind === "string")
          showText(operand.bytes);
        break;
      }
      case "TJ": {
        const operand = operands[operands.length - 1];
        if (operand?.kind === "array") {
          let combined = "";
          const startX = textX;
          const startY = textY;
          for (const part of operand.value) {
            if (part.kind === "string" && font) {
              combined += decodeGlyphs(part.bytes, font);
            } else if (part.kind === "number" && part.value < -180) {
              if (combined && !combined.endsWith(" "))
                combined += " ";
            }
          }
          if (combined.trim() && font) {
            const x = ctm.a * startX + ctm.c * startY + ctm.e;
            const y = ctm.b * startX + ctm.d * startY + ctm.f;
            items.push({
              str: combined,
              x,
              y,
              width: combined.length * fontSize * 0.5 * Math.abs(ctm.a || 1),
              page
            });
            textX = startX + combined.length * fontSize * 0.5;
            textY = startY;
          }
        }
        break;
      }
      default:
        break;
    }
    operands.length = 0;
  };
  let i = 0;
  const isSpace = (byte) => byte === 32 || byte === 10 || byte === 13 || byte === 9 || byte === 12 || byte === 0;
  const isDelimiter = (byte) => isSpace(byte) || byte === 40 || byte === 41 || byte === 60 || byte === 62 || byte === 91 || byte === 93 || byte === 123 || byte === 125 || byte === 47 || byte === 37;
  const readToken = () => {
    while (i < content.length && isSpace(content[i] ?? 0))
      i += 1;
    if (i >= content.length)
      return null;
    const byte = content[i] ?? 0;
    if (byte === 37) {
      while (i < content.length && content[i] !== 10 && content[i] !== 13)
        i += 1;
      return readToken();
    }
    if (byte === 40) {
      const parsed = parseLiteralString(content, i);
      i = parsed.end;
      return { operand: { kind: "string", bytes: parsed.bytes } };
    }
    if (byte === 60 && content[i + 1] !== 60) {
      const end = content.indexOf(62, i);
      const hex = bytesToLatin1(content.subarray(i + 1, end === -1 ? content.length : end));
      i = end === -1 ? content.length : end + 1;
      return { operand: { kind: "string", bytes: decodeAsciiHex(latin1ToBytes(hex)) } };
    }
    if (byte === 60 && content[i + 1] === 60) {
      let depth = 0;
      while (i < content.length - 1) {
        const pair = String.fromCharCode(content[i] ?? 0, content[i + 1] ?? 0);
        if (pair === "<<")
          depth += 1;
        if (pair === ">>") {
          depth -= 1;
          i += 2;
          if (depth === 0)
            break;
          continue;
        }
        i += pair === "<<" ? 2 : 1;
      }
      return { operand: { kind: "other" } };
    }
    if (byte === 91) {
      i += 1;
      const array = [];
      for (;; ) {
        while (i < content.length && isSpace(content[i] ?? 0))
          i += 1;
        if (i >= content.length || content[i] === 93) {
          i += 1;
          break;
        }
        const token = readToken();
        if (!token)
          break;
        if (token.operand)
          array.push(token.operand);
      }
      return { operand: { kind: "array", value: array } };
    }
    if (byte === 47) {
      let j = i + 1;
      while (j < content.length && !isDelimiter(content[j] ?? 0))
        j += 1;
      const name = bytesToLatin1(content.subarray(i + 1, j));
      i = j;
      return { operand: { kind: "name", value: name } };
    }
    let j = i;
    while (j < content.length && !isDelimiter(content[j] ?? 0))
      j += 1;
    if (j === i) {
      i += 1;
      return readToken();
    }
    const word = bytesToLatin1(content.subarray(i, j));
    i = j;
    if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(word)) {
      return { operand: { kind: "number", value: Number(word) } };
    }
    return { operator: word };
  };
  for (;; ) {
    const token = readToken();
    if (!token)
      break;
    if (token.operator)
      handleOperator(token.operator);
    else if (token.operand)
      operands.push(token.operand);
  }
  return items;
}
function collectPages(objects, nodeId, inheritedResources, pages, visited) {
  if (visited.has(nodeId) || pages.length > 500)
    return;
  visited.add(nodeId);
  const node = objects.get(nodeId);
  if (!node)
    return;
  const resources = resolveDict(objects, node.dict, "Resources") ?? inheritedResources;
  const type = nameOf(node.dict, "Type");
  if (type === "Page") {
    pages.push({ dict: node.dict, resources });
    return;
  }
  const kidsMatch = /\/Kids\s*\[([^\]]*)\]/.exec(node.dict);
  if (kidsMatch) {
    for (const kid of (kidsMatch[1] ?? "").matchAll(/(\d+)\s+\d+\s+R/g)) {
      collectPages(objects, Number(kid[1]), resources, pages, visited);
    }
    return;
  }
  if (type !== "Pages") {
    if (/\/Contents\b/.test(node.dict)) {
      pages.push({ dict: node.dict, resources });
    }
  }
}
async function pageFonts(objects, resources) {
  const fonts = new Map;
  if (!resources)
    return fonts;
  const fontDict = resolveDict(objects, resources, "Font");
  if (!fontDict)
    return fonts;
  for (const entry of fontDict.matchAll(/\/([A-Za-z0-9+._-]+)\s+(\d+)\s+\d+\s+R/g)) {
    const fontObject = objects.get(Number(entry[2]));
    if (fontObject && entry[1]) {
      fonts.set(entry[1], await fontInfo(objects, fontObject.dict));
    }
  }
  for (const entry of fontDict.matchAll(/\/([A-Za-z0-9+._-]+)\s*<</g)) {
    const name = entry[1];
    if (!name || fonts.has(name))
      continue;
    const inline = subDictOf(fontDict, name);
    if (inline)
      fonts.set(name, await fontInfo(objects, inline));
  }
  return fonts;
}
async function extractPdfTextItems(data) {
  const header = bytesToLatin1(data.subarray(0, 1024));
  if (!header.includes("%PDF-")) {
    throw new PdfExtractError("invalid", "Este arquivo não é um PDF válido. Envie o PDF original do banco — nada foi importado.");
  }
  const objects = parseIndirectObjects(data);
  if (objects.size === 0) {
    throw new PdfExtractError("invalid", "Não deu para abrir este PDF. Confira se o arquivo não está corrompido e tente de novo — nada foi importado.");
  }
  const fullText = bytesToLatin1(data);
  const trailerEncrypt = /trailer[\s\S]{0,2000}?\/Encrypt\b/.test(fullText) || [...objects.values()].some((object) => /\/Type\s*\/XRef\b/.test(object.dict) && /\/Encrypt\b/.test(object.dict));
  if (trailerEncrypt) {
    throw new PdfExtractError("password", "Este PDF está protegido por senha. Exporte o documento sem senha no app do banco e tente de novo — nada foi importado.");
  }
  await expandObjectStreams(objects);
  const pages = [];
  const catalog = [...objects.values()].find((object) => /\/Type\s*\/Catalog\b/.test(object.dict));
  const pagesRef = catalog ? refOf(catalog.dict, "Pages") : null;
  if (pagesRef !== null) {
    collectPages(objects, pagesRef, null, pages, new Set);
  }
  if (pages.length === 0) {
    for (const [id, object] of [...objects.entries()].sort((a, b) => a[0] - b[0])) {
      if (/\/Type\s*\/Page\b/.test(object.dict)) {
        pages.push({
          dict: object.dict,
          resources: resolveDict(objects, object.dict, "Resources")
        });
      }
    }
  }
  if (pages.length === 0) {
    throw new PdfExtractError("invalid", "Não deu para encontrar páginas neste PDF. Tente exportar de novo no banco — nada foi importado.");
  }
  const items = [];
  for (let index = 0;index < pages.length; index += 1) {
    const page = pages[index];
    if (!page)
      continue;
    const fonts = await pageFonts(objects, page.resources);
    const contentRefs = [];
    const singleRef = refOf(page.dict, "Contents");
    if (singleRef !== null)
      contentRefs.push(singleRef);
    const arrayMatch = /\/Contents\s*\[([^\]]*)\]/.exec(page.dict);
    if (arrayMatch) {
      for (const ref of (arrayMatch[1] ?? "").matchAll(/(\d+)\s+\d+\s+R/g)) {
        contentRefs.push(Number(ref[1]));
      }
    }
    for (const ref of contentRefs) {
      const contentObject = objects.get(ref);
      if (!contentObject)
        continue;
      const decoded = await decodeStream(contentObject);
      if (!decoded)
        continue;
      items.push(...extractPageText(decoded, fonts, index + 1));
    }
  }
  if (items.length === 0) {
    throw new PdfExtractError("no-text", "Este PDF não tem texto extraível (parece imagem escaneada). Exporte o extrato/fatura em PDF pelo app ou site do banco e tente de novo — nada foi importado.");
  }
  return { items, pageCount: pages.length };
}

// src/pdf-import-screen.tsx
var jsx_runtime = __toESM(require_jsx_runtime());
var inputCls = "w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[var(--text)] outline-none focus:border-[var(--accent)]";
var smallInputCls = "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]";
async function extractPdfLines(file) {
  const data = new Uint8Array(await file.arrayBuffer());
  const { items } = await extractPdfTextItems(data);
  return linesFromTextItems(items);
}
function PdfImportScreen({ state }) {
  const queryClient = useQueryClient();
  const cards = state.cards.filter((c) => !c.archived);
  const categories = state.categories.filter((c) => !c.archived);
  const people = state.people.filter((p) => !p.archived);
  const [cardId, setCardId] = import_react.useState("");
  const [fileName, setFileName] = import_react.useState("");
  const [lines, setLines] = import_react.useState(null);
  const [reading, setReading] = import_react.useState(false);
  const [error, setError] = import_react.useState("");
  const [result, setResult] = import_react.useState(null);
  const [items, setItems] = import_react.useState([]);
  const [invoiceMonth, setInvoiceMonth] = import_react.useState("");
  const [showIgnored, setShowIgnored] = import_react.useState(false);
  const [showSuspects, setShowSuspects] = import_react.useState(false);
  const [bulkCategoryId, setBulkCategoryId] = import_react.useState("");
  const [bulkPersonId, setBulkPersonId] = import_react.useState("");
  const [imported, setImported] = import_react.useState(null);
  const [localNotice, setLocalNotice] = import_react.useState("");
  const [newLearnedLabel, setNewLearnedLabel] = import_react.useState("");
  const destinationCard = cards.find((c) => c.id === cardId) ?? cards[0] ?? null;
  const buildPreview = (pdfLines, nextDestinationId, nextFileName = fileName) => {
    const parsed = parsePdfText(pdfLines, "fatura", todayLocalISO(), state.learnedDescriptions.map((entry) => entry.normalized));
    setResult(parsed);
    const card = cards.find((c) => c.id === nextDestinationId) ?? null;
    let documentMonth = "";
    if (card) {
      if (parsed.invoiceDueDate) {
        documentMonth = invoiceMonthFromDueDate(card, parsed.invoiceDueDate);
      } else if (parsed.invoiceClosingDate) {
        documentMonth = parsed.invoiceClosingDate.slice(0, 7);
      } else if (parsed.invoiceMonthHint) {
        documentMonth = parsed.invoiceMonthHint;
      } else {
        const fileDate = /(\d{4})-(\d{2})-(\d{2})/.exec(nextFileName);
        if (fileDate) {
          documentMonth = invoiceMonthFromDueDate(card, `${fileDate[1]}-${fileDate[2]}-${fileDate[3]}`);
        } else {
          const counts = new Map;
          for (const item of parsed.items) {
            if (item.suspectReason)
              continue;
            const month = importedInvoiceMonth(card, item);
            counts.set(month, (counts.get(month) ?? 0) + 1);
          }
          documentMonth = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? todayLocalISO().slice(0, 7);
        }
      }
    }
    setInvoiceMonth(documentMonth);
    const seen = new Set;
    setItems(parsed.items.map((item) => {
      const duplicate = nextDestinationId ? findProbableDuplicate(item, "fatura", nextDestinationId, card, state.transactions, documentMonth || null) : null;
      const signature = `${item.date}|${item.signedCents}|${normalizeDescription(item.description)}`;
      const repeatedInDocument = seen.has(signature);
      seen.add(signature);
      const duplicateLabel = duplicate ? `provável duplicado de “${duplicate.description}” (${formatDateBR(duplicate.purchaseDate ?? duplicate.competenceDate)})` : repeatedInDocument ? "repetido neste documento" : null;
      return {
        key: item.key,
        selected: !duplicateLabel && !item.invoicePaymentCandidate && !item.suspectReason,
        date: item.date,
        description: item.description,
        amountInput: centsToInput(Math.abs(item.signedCents)),
        credit: item.signedCents > 0,
        categoryId: item.signedCents < 0 ? suggestCategoryId(item.description, categories, state.transactions) ?? "" : "",
        personId: "",
        installmentNumber: item.installmentNumber,
        installmentTotal: item.installmentTotal,
        generateFuture: item.signedCents < 0 && item.installmentNumber !== null && item.installmentTotal !== null && item.installmentNumber < item.installmentTotal,
        repeatedInDocument,
        duplicateLabel,
        invoicePaymentCandidate: item.invoicePaymentCandidate,
        signGuessed: item.signGuessed,
        suspectReason: item.suspectReason,
        recognized: item.recognized,
        wasSuspect: Boolean(item.suspectReason),
        rawLine: item.rawLine
      };
    }));
  };
  const handleFile = async (file) => {
    setError("");
    setLocalNotice("");
    setImported(null);
    if (!file)
      return;
    setFileName(file.name);
    if (file.size > 10 * 1024 * 1024) {
      setError("PDF acima de 10 MB. Exporte um período menor no banco e tente de novo — nada foi importado.");
      return;
    }
    setReading(true);
    try {
      const pdfLines = await extractPdfLines(file);
      if (pdfLines.length === 0) {
        setLines(null);
        setResult(null);
        setItems([]);
        setError("Este PDF não tem texto extraível (parece imagem escaneada). Exporte a fatura em PDF pelo app ou site do banco e tente de novo — nada foi importado.");
        return;
      }
      setLines(pdfLines);
      buildPreview(pdfLines, destinationCard?.id, file.name);
    } catch (readError) {
      setLines(null);
      setResult(null);
      setItems([]);
      setError(readError instanceof Error ? readError.message : "Não deu para ler este PDF — nada foi importado.");
    } finally {
      setReading(false);
    }
  };
  const changeDestination = (nextId) => {
    setCardId(nextId);
    if (lines)
      buildPreview(lines, nextId);
  };
  const updateItem = (key, patch) => setItems((current) => current.map((item) => item.key === key ? { ...item, ...patch } : item));
  const selectedItems = items.filter((item) => item.selected);
  const itemCents = (item) => parseBRLToCents(item.amountInput);
  const invalidSelected = selectedItems.filter((item) => !item.description.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(item.date) || itemCents(item) === null || (itemCents(item) ?? 0) <= 0);
  const creditTotal = selectedItems.filter((item) => item.credit).reduce((sum, item) => sum + (itemCents(item) ?? 0), 0);
  const debitTotal = selectedItems.filter((item) => !item.credit).reduce((sum, item) => sum + (itemCents(item) ?? 0), 0);
  const duplicateCount = items.filter((item) => item.duplicateLabel).length;
  const mainItems = items.filter((item) => !item.suspectReason);
  const suspectItems = items.filter((item) => item.suspectReason);
  const futureInstallments = selectedItems.flatMap((item) => item.generateFuture && !item.credit ? futureInstallmentMonths(invoiceMonth, item.installmentNumber, item.installmentTotal).map((month) => ({ month, cents: itemCents(item) ?? 0 })) : []);
  const futureCount = futureInstallments.length;
  const futureTotal = futureInstallments.reduce((sum, future) => sum + future.cents, 0);
  const invoiceMonthsSummary = import_react.useMemo(() => {
    if (!/^\d{4}-\d{2}$/.test(invoiceMonth))
      return [];
    const totals = new Map;
    for (const item of selectedItems) {
      const signed = (item.credit ? -1 : 1) * (itemCents(item) ?? 0);
      totals.set(invoiceMonth, (totals.get(invoiceMonth) ?? 0) + signed);
      if (item.generateFuture && !item.credit) {
        for (const month of futureInstallmentMonths(invoiceMonth, item.installmentNumber, item.installmentTotal)) {
          totals.set(month, (totals.get(month) ?? 0) + (itemCents(item) ?? 0));
        }
      }
    }
    return [...totals.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [invoiceMonth, items]);
  const invoiceMonthValid = /^\d{4}-(0[1-9]|1[0-2])$/.test(invoiceMonth);
  const changeInvoiceMonth = (month) => {
    setInvoiceMonth(month);
    if (!destinationCard)
      return;
    setItems((current) => current.map((item) => {
      const duplicate = findProbableDuplicate({
        date: item.date,
        description: item.description,
        signedCents: (item.credit ? 1 : -1) * (parseBRLToCents(item.amountInput) ?? 0),
        installmentNumber: item.installmentNumber,
        installmentTotal: item.installmentTotal
      }, "fatura", destinationCard.id, destinationCard, state.transactions, month || null);
      const duplicateLabel = duplicate ? `provável duplicado de “${duplicate.description}” (${formatDateBR(duplicate.purchaseDate ?? duplicate.competenceDate)})` : item.repeatedInDocument ? "repetido neste documento" : null;
      return {
        ...item,
        duplicateLabel,
        selected: duplicate ? false : item.selected
      };
    }));
  };
  const availableLimit = destinationCard ? cardAvailableLimit(destinationCard, state.transactions, state.invoicePayments) : null;
  const overLimit = availableLimit !== null && debitTotal - creditTotal + futureTotal > availableLimit;
  const importMut = useMutation({
    mutationFn: () => api.importPdfBatch({
      kind: "fatura",
      accountId: null,
      cardId: destinationCard?.id ?? null,
      invoiceMonth,
      fileName,
      items: selectedItems.map((item) => ({
        description: item.description.trim().slice(0, 120),
        amountCents: (item.credit ? -1 : 1) * (itemCents(item) ?? 0),
        date: item.date,
        type: "despesa",
        categoryId: item.categoryId || null,
        personId: item.personId || null,
        installmentNumber: item.installmentNumber,
        installmentTotal: item.installmentTotal,
        generateFutureInstallments: item.generateFuture && !item.credit,
        wasSuspect: item.wasSuspect
      }))
    }),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["state"] });
      if (data.ok && data.batchId) {
        setImported({ batchId: data.batchId, message: data.message });
        setResult(null);
        setItems([]);
        setLines(null);
        setFileName("");
        setError("");
      } else {
        setError(data.message);
      }
    },
    onError: (mutationError) => setError(`Não deu para importar: ${mutationError instanceof Error ? mutationError.message : "erro inesperado"}. Nada foi gravado.`)
  });
  const undoMut = useMutation({
    mutationFn: (batchId) => api.undoPdfImport({ batchId }),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["state"] });
      setLocalNotice(data.message);
      if (data.ok)
        setImported(null);
    },
    onError: (mutationError) => setLocalNotice(`Não deu para desfazer: ${mutationError instanceof Error ? mutationError.message : "erro inesperado"}.`)
  });
  const learnMut = useMutation({
    mutationFn: (label) => api.saveLearnedDescription({ label }),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["state"] });
      setLocalNotice(data.message);
      if (data.ok)
        setNewLearnedLabel("");
    },
    onError: (mutationError) => setLocalNotice(`Não deu para salvar o nome reconhecido: ${mutationError instanceof Error ? mutationError.message : "erro inesperado"}.`)
  });
  const deleteLearnedMut = useMutation({
    mutationFn: (id) => api.deleteLearnedDescription({ id }),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["state"] });
      setLocalNotice(data.message);
    },
    onError: (mutationError) => setLocalNotice(`Não deu para remover: ${mutationError instanceof Error ? mutationError.message : "erro inesperado"}.`)
  });
  const resetAll = () => {
    setImported(null);
    setResult(null);
    setItems([]);
    setLines(null);
    setFileName("");
    setError("");
    setLocalNotice("");
  };
  const documentTotalFor = (fragment) => result?.documentTotals.find((total) => total.label.toLowerCase().includes(fragment));
  const renderPreviewItem = (item) => {
    const invalid = item.selected && (!item.description.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(item.date) || itemCents(item) === null || (itemCents(item) ?? 0) <= 0);
    const itemInvoiceMonth = invoiceMonthValid ? invoiceMonth : null;
    const futureMonths = invoiceMonthValid && !item.credit ? futureInstallmentMonths(invoiceMonth, item.installmentNumber, item.installmentTotal) : [];
    return /* @__PURE__ */ jsx_runtime.jsxs("article", {
      className: "rounded-2xl bg-[var(--surface-2)] p-3",
      style: { opacity: item.selected ? 1 : 0.55 },
      children: [
        /* @__PURE__ */ jsx_runtime.jsxs("div", {
          className: "flex items-start gap-2",
          children: [
            /* @__PURE__ */ jsx_runtime.jsx("input", {
              type: "checkbox",
              "aria-label": `Importar ${item.description}`,
              checked: item.selected,
              onChange: (e) => updateItem(item.key, {
                selected: e.target.checked
              }),
              className: "mt-2.5 h-5 w-5 shrink-0"
            }),
            /* @__PURE__ */ jsx_runtime.jsxs("div", {
              className: "min-w-0 flex-1",
              children: [
                /* @__PURE__ */ jsx_runtime.jsx("input", {
                  "aria-label": `Descrição de ${item.description}`,
                  className: smallInputCls,
                  value: item.description,
                  maxLength: 120,
                  onChange: (e) => updateItem(item.key, {
                    description: e.target.value
                  })
                }),
                /* @__PURE__ */ jsx_runtime.jsxs("div", {
                  className: "mt-1.5 flex flex-wrap gap-1",
                  children: [
                    item.installmentNumber && item.installmentTotal && /* @__PURE__ */ jsx_runtime.jsxs("span", {
                      className: "rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]",
                      children: [
                        "parcela ",
                        item.installmentNumber,
                        "/",
                        item.installmentTotal
                      ]
                    }),
                    itemInvoiceMonth && /* @__PURE__ */ jsx_runtime.jsxs("span", {
                      className: "rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dim)]",
                      children: [
                        "fatura de ",
                        formatMonthBR(itemInvoiceMonth)
                      ]
                    }),
                    item.duplicateLabel && /* @__PURE__ */ jsx_runtime.jsx("span", {
                      className: "rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--warn)]",
                      children: item.duplicateLabel
                    }),
                    item.suspectReason && /* @__PURE__ */ jsx_runtime.jsxs("span", {
                      className: "rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--warn)]",
                      children: [
                        "duvidoso: ",
                        item.suspectReason
                      ]
                    }),
                    item.recognized && !item.suspectReason && /* @__PURE__ */ jsx_runtime.jsx("span", {
                      className: "rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent)]",
                      children: "reconhecido"
                    }),
                    item.signGuessed && /* @__PURE__ */ jsx_runtime.jsx("span", {
                      className: "rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dim)]",
                      children: "sinal deduzido da descrição"
                    })
                  ]
                })
              ]
            }),
            /* @__PURE__ */ jsx_runtime.jsxs("div", {
              className: "w-24 shrink-0",
              children: [
                /* @__PURE__ */ jsx_runtime.jsx("input", {
                  "aria-label": `Valor de ${item.description}`,
                  className: `${smallInputCls} money text-right font-bold`,
                  inputMode: "decimal",
                  value: item.amountInput,
                  onChange: (e) => updateItem(item.key, {
                    amountInput: e.target.value
                  })
                }),
                /* @__PURE__ */ jsx_runtime.jsxs("span", {
                  className: "money mt-1 block text-right text-xs font-bold",
                  style: {
                    color: item.credit ? "var(--income)" : "var(--expense)"
                  },
                  children: [
                    item.credit ? "+" : "−",
                    formatBRL(itemCents(item) ?? 0)
                  ]
                })
              ]
            })
          ]
        }),
        /* @__PURE__ */ jsx_runtime.jsxs("div", {
          className: "mt-2 grid grid-cols-2 gap-2 pl-7",
          children: [
            /* @__PURE__ */ jsx_runtime.jsxs("label", {
              className: "block",
              children: [
                /* @__PURE__ */ jsx_runtime.jsx("span", {
                  className: "mb-0.5 block text-[11px] font-semibold text-[var(--dim)]",
                  children: "Data da compra"
                }),
                /* @__PURE__ */ jsx_runtime.jsx("input", {
                  "aria-label": `Data da compra de ${item.description}`,
                  type: "date",
                  className: smallInputCls,
                  value: item.date,
                  onChange: (e) => updateItem(item.key, { date: e.target.value })
                })
              ]
            }),
            /* @__PURE__ */ jsx_runtime.jsxs("label", {
              className: "block",
              children: [
                /* @__PURE__ */ jsx_runtime.jsx("span", {
                  className: "mb-0.5 block text-[11px] font-semibold text-[var(--dim)]",
                  children: "Tipo"
                }),
                /* @__PURE__ */ jsx_runtime.jsxs("select", {
                  "aria-label": `Tipo de ${item.description}`,
                  className: smallInputCls,
                  value: item.credit ? "credito" : "debito",
                  onChange: (e) => updateItem(item.key, {
                    credit: e.target.value === "credito"
                  }),
                  children: [
                    /* @__PURE__ */ jsx_runtime.jsx("option", {
                      value: "debito",
                      children: "Compra"
                    }),
                    /* @__PURE__ */ jsx_runtime.jsx("option", {
                      value: "credito",
                      children: "Estorno"
                    })
                  ]
                })
              ]
            }),
            /* @__PURE__ */ jsx_runtime.jsxs("label", {
              className: "block",
              children: [
                /* @__PURE__ */ jsx_runtime.jsx("span", {
                  className: "mb-0.5 block text-[11px] font-semibold text-[var(--dim)]",
                  children: "Categoria"
                }),
                /* @__PURE__ */ jsx_runtime.jsxs("select", {
                  "aria-label": `Categoria de ${item.description}`,
                  className: smallInputCls,
                  value: item.categoryId,
                  onChange: (e) => updateItem(item.key, {
                    categoryId: e.target.value
                  }),
                  children: [
                    /* @__PURE__ */ jsx_runtime.jsx("option", {
                      value: "",
                      children: "Sem categoria"
                    }),
                    categories.map((category) => /* @__PURE__ */ jsx_runtime.jsx("option", {
                      value: category.id,
                      children: category.name
                    }, category.id))
                  ]
                })
              ]
            }),
            /* @__PURE__ */ jsx_runtime.jsxs("label", {
              className: "block",
              children: [
                /* @__PURE__ */ jsx_runtime.jsx("span", {
                  className: "mb-0.5 block text-[11px] font-semibold text-[var(--dim)]",
                  children: "Pessoa"
                }),
                /* @__PURE__ */ jsx_runtime.jsxs("select", {
                  "aria-label": `Pessoa de ${item.description}`,
                  className: smallInputCls,
                  value: item.personId,
                  onChange: (e) => updateItem(item.key, {
                    personId: e.target.value
                  }),
                  children: [
                    /* @__PURE__ */ jsx_runtime.jsx("option", {
                      value: "",
                      children: "Sem pessoa"
                    }),
                    people.map((person) => /* @__PURE__ */ jsx_runtime.jsx("option", {
                      value: person.id,
                      children: person.name
                    }, person.id))
                  ]
                })
              ]
            })
          ]
        }),
        item.suspectReason && /* @__PURE__ */ jsx_runtime.jsx("button", {
          type: "button",
          "aria-label": `Reconhecer sempre ${item.description} como gasto de verdade`,
          disabled: learnMut.isPending,
          onClick: () => {
            updateItem(item.key, {
              selected: true,
              suspectReason: null,
              recognized: true
            });
            learnMut.mutate(cleanLearnedLabel(item.description));
          },
          className: "mt-2 ml-7 rounded-xl bg-[var(--surface)] px-3 py-2 text-xs font-bold text-[var(--accent)] disabled:opacity-60",
          children: "É gasto de verdade — reconhecer sempre"
        }),
        futureMonths.length > 0 && /* @__PURE__ */ jsx_runtime.jsxs("label", {
          className: "mt-2 flex items-start gap-2 pl-7 text-xs leading-relaxed text-[var(--dim)]",
          children: [
            /* @__PURE__ */ jsx_runtime.jsx("input", {
              type: "checkbox",
              "aria-label": `Gerar parcelas futuras de ${item.description}`,
              checked: item.generateFuture,
              onChange: (e) => updateItem(item.key, { generateFuture: e.target.checked }),
              className: "mt-0.5 h-4 w-4 shrink-0"
            }),
            /* @__PURE__ */ jsx_runtime.jsxs("span", {
              children: [
                "Gerar ",
                futureMonths.length,
                " parcela(s) futura(s) (",
                futureMonths.map((month) => formatMonthBR(month)).join(", "),
                "), mesmo valor. Desmarque para importar só a parcela desta fatura."
              ]
            })
          ]
        }),
        invalid && /* @__PURE__ */ jsx_runtime.jsx("p", {
          className: "mt-2 pl-7 text-xs font-semibold text-[var(--expense)]",
          children: "Confira descrição, data e valor (maior que zero, como 1.234,56) para importar este item."
        })
      ]
    }, item.key);
  };
  return /* @__PURE__ */ jsx_runtime.jsxs("section", {
    className: "mt-6",
    children: [
      /* @__PURE__ */ jsx_runtime.jsxs("div", {
        className: "rounded-3xl bg-[var(--surface)] p-5",
        children: [
          /* @__PURE__ */ jsx_runtime.jsxs("h2", {
            className: "flex items-center gap-2 text-lg font-bold",
            children: [
              /* @__PURE__ */ jsx_runtime.jsx(FileText, {
                size: 20,
                className: "text-[var(--accent)]"
              }),
              " Importar fatura do cartão (PDF)"
            ]
          }),
          /* @__PURE__ */ jsx_runtime.jsx("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: "Escolha o cartão e o PDF da fatura. Você revisa a prévia antes de gravar — nada entra sem a sua confirmação."
          }),
          cards.length > 0 && destinationCard ? /* @__PURE__ */ jsx_runtime.jsxs("label", {
            className: "mt-3 block",
            children: [
              /* @__PURE__ */ jsx_runtime.jsx("span", {
                className: "mb-1 block text-sm font-semibold",
                children: "Cartão de destino"
              }),
              /* @__PURE__ */ jsx_runtime.jsx("select", {
                "aria-label": "Cartão de destino da fatura",
                className: inputCls,
                value: destinationCard.id,
                onChange: (e) => changeDestination(e.target.value),
                children: cards.map((card) => /* @__PURE__ */ jsx_runtime.jsxs("option", {
                  value: card.id,
                  children: [
                    card.name,
                    " (fecha dia ",
                    card.closingDay,
                    ", vence dia",
                    " ",
                    card.dueDay,
                    ")"
                  ]
                }, card.id))
              }),
              /* @__PURE__ */ jsx_runtime.jsx("span", {
                className: "mt-1 block text-xs leading-relaxed text-[var(--dim)]",
                children: "Todos os itens entram na fatura do documento, mesmo comprados no mês anterior. Parcelado (x/y) gera as parcelas seguintes, desligável por item na prévia."
              })
            ]
          }) : /* @__PURE__ */ jsx_runtime.jsx(EmptyText, {
            nested: true,
            tone: "warn",
            className: "mt-3",
            text: "Nenhum cartão cadastrado ainda. Crie em Mais → Criar para importar a fatura nele."
          }),
          /* @__PURE__ */ jsx_runtime.jsxs("label", {
            className: "mt-3 block",
            children: [
              /* @__PURE__ */ jsx_runtime.jsx("span", {
                className: "mb-1 block text-sm font-semibold",
                children: "Arquivo PDF da fatura"
              }),
              /* @__PURE__ */ jsx_runtime.jsx("input", {
                "aria-label": "Arquivo PDF da fatura para importar",
                type: "file",
                accept: "application/pdf,.pdf",
                disabled: reading || !destinationCard,
                className: `${inputCls} disabled:opacity-60`,
                onChange: (e) => void handleFile(e.target.files?.[0] ?? null)
              })
            ]
          }),
          reading && /* @__PURE__ */ jsx_runtime.jsx("p", {
            role: "status",
            className: "mt-3 text-sm text-[var(--dim)]",
            children: "Lendo o PDF…"
          }),
          error && /* @__PURE__ */ jsx_runtime.jsx("p", {
            role: "alert",
            className: "mt-3 rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm leading-relaxed text-[var(--expense)]",
            children: error
          }),
          imported && /* @__PURE__ */ jsx_runtime.jsxs("div", {
            className: "mt-4 rounded-[20px] bg-[var(--surface-2)] px-4 py-3",
            children: [
              /* @__PURE__ */ jsx_runtime.jsx("p", {
                role: "status",
                className: "text-sm leading-relaxed",
                children: imported.message
              }),
              /* @__PURE__ */ jsx_runtime.jsxs("div", {
                className: "mt-3 flex flex-wrap gap-2",
                children: [
                  /* @__PURE__ */ jsx_runtime.jsxs("button", {
                    type: "button",
                    disabled: undoMut.isPending,
                    onClick: () => undoMut.mutate(imported.batchId),
                    className: "flex items-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-2.5 text-sm font-bold text-[var(--expense)] disabled:opacity-60",
                    children: [
                      /* @__PURE__ */ jsx_runtime.jsx(Undo2, {
                        size: 16
                      }),
                      undoMut.isPending ? "Desfazendo…" : "Desfazer esta importação"
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime.jsx("button", {
                    type: "button",
                    onClick: resetAll,
                    className: "rounded-xl bg-[var(--surface)] px-4 py-2.5 text-sm font-bold text-[var(--accent)]",
                    children: "Importar outro PDF"
                  })
                ]
              })
            ]
          }),
          localNotice && /* @__PURE__ */ jsx_runtime.jsxs("div", {
            role: "status",
            className: "mt-3 flex items-start justify-between gap-3 rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm",
            children: [
              /* @__PURE__ */ jsx_runtime.jsx("span", {
                children: localNotice
              }),
              /* @__PURE__ */ jsx_runtime.jsx("button", {
                type: "button",
                "aria-label": "Fechar aviso da importação",
                onClick: () => setLocalNotice(""),
                className: "shrink-0 text-[var(--dim)]",
                children: /* @__PURE__ */ jsx_runtime.jsx(X, {
                  size: 18
                })
              })
            ]
          }),
          result && /* @__PURE__ */ jsx_runtime.jsxs("div", {
            className: "mt-5",
            children: [
              /* @__PURE__ */ jsx_runtime.jsxs("h3", {
                className: "font-bold",
                children: [
                  "Prévia de ",
                  fileName || "PDF",
                  " · ",
                  mainItems.length,
                  " item(ns) identificado(s)",
                  suspectItems.length > 0 && ` · ${suspectItems.length} duvidoso(s) desmarcado(s) no fim`
                ]
              }),
              /* @__PURE__ */ jsx_runtime.jsxs("div", {
                className: "mt-3 rounded-2xl bg-[var(--surface-2)] p-4",
                children: [
                  /* @__PURE__ */ jsx_runtime.jsxs("label", {
                    className: "block",
                    children: [
                      /* @__PURE__ */ jsx_runtime.jsx("span", {
                        className: "mb-1 block text-sm font-semibold",
                        children: "Mês da fatura deste documento"
                      }),
                      /* @__PURE__ */ jsx_runtime.jsx("input", {
                        "aria-label": "Mês da fatura deste documento",
                        type: "month",
                        className: inputCls,
                        value: invoiceMonth,
                        onChange: (e) => changeInvoiceMonth(e.target.value)
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime.jsx("p", {
                    className: "mt-2 text-sm leading-relaxed text-[var(--dim)]",
                    children: invoiceMonthValid ? /* @__PURE__ */ jsx_runtime.jsxs(jsx_runtime.Fragment, {
                      children: [
                        "Todos os itens marcados entram na",
                        " ",
                        /* @__PURE__ */ jsx_runtime.jsxs("strong", {
                          className: "text-[var(--text)]",
                          children: [
                            "fatura de ",
                            formatMonthBR(invoiceMonth)
                          ]
                        }),
                        ", inclusive compras do mês anterior e estornos. Só as parcelas futuras dos parcelados vão para os meses seguintes."
                      ]
                    }) : /* @__PURE__ */ jsx_runtime.jsx("span", {
                      className: "font-semibold text-[var(--expense)]",
                      children: "Informe o mês da fatura para importar."
                    })
                  })
                ]
              }),
              result.warnings.map((warning) => /* @__PURE__ */ jsx_runtime.jsx("p", {
                className: "mt-2 rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm leading-relaxed text-[var(--warn)]",
                children: warning
              }, warning)),
              duplicateCount > 0 && /* @__PURE__ */ jsx_runtime.jsxs("p", {
                className: "mt-2 text-sm leading-relaxed text-[var(--dim)]",
                children: [
                  duplicateCount,
                  " provável(is) duplicado(s) já veio(ram) desmarcado(s) — reimportar o mesmo PDF não duplica. Marque só se for lançamento de verdade repetido."
                ]
              }),
              overLimit && destinationCard && availableLimit !== null && /* @__PURE__ */ jsx_runtime.jsxs("p", {
                className: "mt-2 text-sm leading-relaxed text-[var(--warn)]",
                children: [
                  "O total marcado (",
                  formatBRL(debitTotal - creditTotal),
                  futureCount > 0 ? ` + ${formatBRL(futureTotal)} de parcelas futuras` : "",
                  ") passa do limite disponível atual do ",
                  destinationCard.name,
                  " (",
                  formatBRL(availableLimit),
                  "). A importação não é bloqueada — é o registro do documento —, mas confira se a fatura já não foi paga fora do app."
                ]
              }),
              items.length > 0 && /* @__PURE__ */ jsx_runtime.jsxs(jsx_runtime.Fragment, {
                children: [
                  /* @__PURE__ */ jsx_runtime.jsxs("div", {
                    className: "mt-4 flex flex-wrap items-center gap-2",
                    children: [
                      /* @__PURE__ */ jsx_runtime.jsx("button", {
                        type: "button",
                        onClick: () => setItems((current) => current.map((item) => item.suspectReason ? item : { ...item, selected: true })),
                        className: "rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-bold text-[var(--accent)]",
                        children: "Marcar todos"
                      }),
                      /* @__PURE__ */ jsx_runtime.jsx("button", {
                        type: "button",
                        onClick: () => setItems((current) => current.map((item) => ({ ...item, selected: false }))),
                        className: "rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-bold text-[var(--dim)]",
                        children: "Desmarcar todos"
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime.jsxs("div", {
                    className: "mt-2 grid grid-cols-2 gap-2",
                    children: [
                      /* @__PURE__ */ jsx_runtime.jsxs("label", {
                        className: "block",
                        children: [
                          /* @__PURE__ */ jsx_runtime.jsx("span", {
                            className: "mb-1 block text-xs font-semibold text-[var(--dim)]",
                            children: "Categoria dos marcados"
                          }),
                          /* @__PURE__ */ jsx_runtime.jsxs("span", {
                            className: "flex gap-1",
                            children: [
                              /* @__PURE__ */ jsx_runtime.jsxs("select", {
                                "aria-label": "Categoria para aplicar aos itens marcados",
                                className: smallInputCls,
                                value: bulkCategoryId,
                                onChange: (e) => setBulkCategoryId(e.target.value),
                                children: [
                                  /* @__PURE__ */ jsx_runtime.jsx("option", {
                                    value: "",
                                    children: "Sem categoria"
                                  }),
                                  categories.map((category) => /* @__PURE__ */ jsx_runtime.jsx("option", {
                                    value: category.id,
                                    children: category.name
                                  }, category.id))
                                ]
                              }),
                              /* @__PURE__ */ jsx_runtime.jsx("button", {
                                type: "button",
                                "aria-label": "Aplicar categoria aos itens marcados",
                                onClick: () => setItems((current) => current.map((item) => item.selected ? { ...item, categoryId: bulkCategoryId } : item)),
                                className: "shrink-0 rounded-lg bg-[var(--surface-2)] px-3 text-sm font-bold text-[var(--accent)]",
                                children: "Aplicar"
                              })
                            ]
                          })
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime.jsxs("label", {
                        className: "block",
                        children: [
                          /* @__PURE__ */ jsx_runtime.jsx("span", {
                            className: "mb-1 block text-xs font-semibold text-[var(--dim)]",
                            children: "Pessoa dos marcados"
                          }),
                          /* @__PURE__ */ jsx_runtime.jsxs("span", {
                            className: "flex gap-1",
                            children: [
                              /* @__PURE__ */ jsx_runtime.jsxs("select", {
                                "aria-label": "Pessoa para aplicar aos itens marcados",
                                className: smallInputCls,
                                value: bulkPersonId,
                                onChange: (e) => setBulkPersonId(e.target.value),
                                children: [
                                  /* @__PURE__ */ jsx_runtime.jsx("option", {
                                    value: "",
                                    children: "Sem pessoa"
                                  }),
                                  people.map((person) => /* @__PURE__ */ jsx_runtime.jsx("option", {
                                    value: person.id,
                                    children: person.name
                                  }, person.id))
                                ]
                              }),
                              /* @__PURE__ */ jsx_runtime.jsx("button", {
                                type: "button",
                                "aria-label": "Aplicar pessoa aos itens marcados",
                                onClick: () => setItems((current) => current.map((item) => item.selected ? { ...item, personId: bulkPersonId } : item)),
                                className: "shrink-0 rounded-lg bg-[var(--surface-2)] px-3 text-sm font-bold text-[var(--accent)]",
                                children: "Aplicar"
                              })
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime.jsx("div", {
                    className: "mt-4 space-y-2",
                    children: mainItems.map(renderPreviewItem)
                  }),
                  suspectItems.length > 0 && /* @__PURE__ */ jsx_runtime.jsxs("div", {
                    className: "mt-4 rounded-2xl bg-[var(--surface-2)] p-3",
                    children: [
                      /* @__PURE__ */ jsx_runtime.jsxs("button", {
                        type: "button",
                        "aria-expanded": showSuspects,
                        onClick: () => setShowSuspects((value) => !value),
                        className: "text-sm font-bold text-[var(--warn)]",
                        children: [
                          showSuspects ? "Ocultar" : "Ver",
                          " ",
                          suspectItems.length,
                          " ",
                          "item(ns) duvidoso(s) desmarcado(s)"
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime.jsx("p", {
                        className: "mt-1 text-xs leading-relaxed text-[var(--dim)]",
                        children: "Parecem texto informativo do PDF, não lançamento — por isso ficaram fora da lista principal e desmarcados. Abra e marque só se algum for gasto de verdade."
                      }),
                      showSuspects && /* @__PURE__ */ jsx_runtime.jsx("div", {
                        className: "mt-3 space-y-2",
                        children: suspectItems.map(renderPreviewItem)
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime.jsxs("div", {
                    className: "mt-4 rounded-2xl bg-[var(--surface-2)] p-4 text-sm",
                    children: [
                      /* @__PURE__ */ jsx_runtime.jsxs("p", {
                        className: "font-bold",
                        children: [
                          "Marcados: ",
                          selectedItems.length,
                          " de ",
                          items.length
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime.jsxs("ul", {
                        className: "mt-2 space-y-1",
                        children: [
                          /* @__PURE__ */ jsx_runtime.jsxs("li", {
                            className: "flex justify-between gap-2",
                            children: [
                              /* @__PURE__ */ jsx_runtime.jsx("span", {
                                className: "text-[var(--dim)]",
                                children: "Estornos/créditos"
                              }),
                              /* @__PURE__ */ jsx_runtime.jsxs("span", {
                                className: "money font-bold text-[var(--income)]",
                                children: [
                                  "+",
                                  formatBRL(creditTotal)
                                ]
                              })
                            ]
                          }),
                          /* @__PURE__ */ jsx_runtime.jsxs("li", {
                            className: "flex justify-between gap-2",
                            children: [
                              /* @__PURE__ */ jsx_runtime.jsx("span", {
                                className: "text-[var(--dim)]",
                                children: "Compras"
                              }),
                              /* @__PURE__ */ jsx_runtime.jsxs("span", {
                                className: "money font-bold text-[var(--expense)]",
                                children: [
                                  "−",
                                  formatBRL(debitTotal)
                                ]
                              })
                            ]
                          }),
                          /* @__PURE__ */ jsx_runtime.jsxs("li", {
                            className: "flex justify-between gap-2",
                            children: [
                              /* @__PURE__ */ jsx_runtime.jsx("span", {
                                className: "text-[var(--dim)]",
                                children: invoiceMonthValid ? `Total da fatura de ${formatMonthBR(invoiceMonth)} (compras − estornos)` : "Total da fatura (compras − estornos)"
                              }),
                              /* @__PURE__ */ jsx_runtime.jsx("span", {
                                className: "money font-bold",
                                children: formatBRL(debitTotal - creditTotal)
                              })
                            ]
                          })
                        ]
                      }),
                      futureCount > 0 && /* @__PURE__ */ jsx_runtime.jsxs("p", {
                        className: "mt-2 leading-relaxed text-[var(--dim)]",
                        children: [
                          "Parcelas futuras a gerar: ",
                          futureCount,
                          " (",
                          formatBRL(futureTotal),
                          "), nas faturas seguintes — fora do total desta fatura."
                        ]
                      }),
                      invoiceMonthsSummary.length > 0 && /* @__PURE__ */ jsx_runtime.jsxs("p", {
                        className: "mt-2 leading-relaxed text-[var(--dim)]",
                        children: [
                          "Por fatura (com as futuras):",
                          " ",
                          invoiceMonthsSummary.map(([month, total]) => `${formatMonthBR(month)} ${formatBRL(total)}`).join(" · ")
                        ]
                      }),
                      result.documentTotals.length > 0 && /* @__PURE__ */ jsx_runtime.jsxs("div", {
                        className: "mt-3 border-t border-[var(--border)] pt-3",
                        children: [
                          /* @__PURE__ */ jsx_runtime.jsx("p", {
                            className: "font-semibold",
                            children: "Para conferir contra o documento:"
                          }),
                          /* @__PURE__ */ jsx_runtime.jsx("ul", {
                            className: "mt-1 space-y-1",
                            children: result.documentTotals.map((total) => /* @__PURE__ */ jsx_runtime.jsxs("li", {
                              className: "flex justify-between gap-2",
                              children: [
                                /* @__PURE__ */ jsx_runtime.jsx("span", {
                                  className: "text-[var(--dim)]",
                                  children: total.label
                                }),
                                /* @__PURE__ */ jsx_runtime.jsx("span", {
                                  className: "money font-bold",
                                  children: formatBRL(total.cents)
                                })
                              ]
                            }, total.label))
                          }),
                          documentTotalFor("total da fatura") && /* @__PURE__ */ jsx_runtime.jsxs("p", {
                            className: "mt-1 leading-relaxed text-[var(--dim)]",
                            children: [
                              "Diferença entre o marcado e o total da fatura:",
                              " ",
                              /* @__PURE__ */ jsx_runtime.jsx("strong", {
                                className: "money text-[var(--text)]",
                                children: formatBRL(debitTotal - creditTotal - (documentTotalFor("total da fatura")?.cents ?? 0))
                              }),
                              ". Diferença diferente de zero costuma ser item desmarcado, duplicado ou pagamento da fatura anterior fora da prévia."
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime.jsxs("button", {
                    type: "button",
                    disabled: importMut.isPending || selectedItems.length === 0 || invalidSelected.length > 0 || !invoiceMonthValid || !destinationCard,
                    onClick: () => importMut.mutate(),
                    className: "mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-50",
                    children: [
                      /* @__PURE__ */ jsx_runtime.jsx(Upload, {
                        size: 17
                      }),
                      importMut.isPending ? "Importando…" : `Importar ${selectedItems.length} item(ns)${futureCount > 0 ? ` + ${futureCount} parcela(s) futura(s)` : ""} para ${destinationCard?.name ?? "o cartão"}`
                    ]
                  }),
                  invalidSelected.length > 0 && /* @__PURE__ */ jsx_runtime.jsxs("p", {
                    className: "mt-2 text-sm text-[var(--expense)]",
                    children: [
                      invalidSelected.length,
                      " item(ns) marcado(s) com descrição, data ou valor inválido — corrija ou desmarque para importar."
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime.jsx("button", {
                    type: "button",
                    onClick: resetAll,
                    className: "mt-2 w-full rounded-xl bg-[var(--surface-2)] px-4 py-2.5 text-sm font-bold text-[var(--dim)]",
                    children: "Cancelar e descartar a prévia"
                  })
                ]
              }),
              result.ignored.length > 0 && /* @__PURE__ */ jsx_runtime.jsxs("div", {
                className: "mt-4",
                children: [
                  /* @__PURE__ */ jsx_runtime.jsxs("button", {
                    type: "button",
                    "aria-expanded": showIgnored,
                    onClick: () => setShowIgnored((value) => !value),
                    className: "text-sm font-bold text-[var(--accent)]",
                    children: [
                      showIgnored ? "Ocultar" : "Ver",
                      " ",
                      result.ignored.length,
                      " ",
                      "linha(s) que não viraram lançamento"
                    ]
                  }),
                  showIgnored && /* @__PURE__ */ jsx_runtime.jsx("ul", {
                    className: "mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--dim)]",
                    children: result.ignored.map((line, index) => /* @__PURE__ */ jsx_runtime.jsxs("li", {
                      className: "rounded-xl bg-[var(--surface-2)] px-3 py-2",
                      children: [
                        line.text,
                        /* @__PURE__ */ jsx_runtime.jsxs("span", {
                          className: "block text-xs",
                          children: [
                            "Ignorado: ",
                            line.reason,
                            "."
                          ]
                        })
                      ]
                    }, `${index}-${line.text}`))
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime.jsxs("div", {
        className: "mt-4 rounded-3xl bg-[var(--surface)] p-5",
        children: [
          /* @__PURE__ */ jsx_runtime.jsx("h3", {
            className: "font-bold",
            children: "Descrições reconhecidas do importador"
          }),
          /* @__PURE__ */ jsx_runtime.jsx("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: "Nomes confirmados como gasto de verdade: não caem no grupo duvidoso da prévia só pela descrição. Duplicado continua desmarcado."
          }),
          state.learnedDescriptions.length > 0 ? /* @__PURE__ */ jsx_runtime.jsx("ul", {
            className: "mt-3 space-y-2",
            children: state.learnedDescriptions.map((entry) => /* @__PURE__ */ jsx_runtime.jsxs("li", {
              className: "flex items-center justify-between gap-2 rounded-2xl bg-[var(--surface-2)] px-4 py-2.5",
              children: [
                /* @__PURE__ */ jsx_runtime.jsx("span", {
                  className: "min-w-0 font-semibold",
                  children: entry.label
                }),
                /* @__PURE__ */ jsx_runtime.jsx("button", {
                  type: "button",
                  "aria-label": `Remover ${entry.label} das descrições reconhecidas`,
                  disabled: deleteLearnedMut.isPending,
                  onClick: () => deleteLearnedMut.mutate(entry.id),
                  className: "shrink-0 rounded-lg bg-[var(--surface)] px-3 py-1.5 text-sm font-bold text-[var(--expense)] disabled:opacity-60",
                  children: "Remover"
                })
              ]
            }, entry.id))
          }) : /* @__PURE__ */ jsx_runtime.jsx(EmptyText, {
            nested: true,
            className: "mt-3",
            text: "Nenhum nome salvo ainda. Salve um abaixo ou confirme na prévia da importação."
          }),
          /* @__PURE__ */ jsx_runtime.jsxs("form", {
            className: "mt-3 flex gap-2",
            onSubmit: (e) => {
              e.preventDefault();
              if (newLearnedLabel.trim())
                learnMut.mutate(newLearnedLabel.trim());
            },
            children: [
              /* @__PURE__ */ jsx_runtime.jsx("input", {
                "aria-label": "Nome para reconhecer sempre no importador",
                className: inputCls,
                placeholder: "Ex.: Cresci e Perdi",
                ...FIELDS.saveLearnedDescription.label,
                value: newLearnedLabel,
                onChange: (e) => setNewLearnedLabel(e.target.value)
              }),
              /* @__PURE__ */ jsx_runtime.jsx("button", {
                type: "submit",
                disabled: learnMut.isPending || !newLearnedLabel.trim(),
                className: "shrink-0 rounded-xl bg-[var(--accent)] px-4 py-2.5 font-bold text-[var(--on-accent)] disabled:opacity-50",
                children: "Salvar"
              })
            ]
          })
        ]
      })
    ]
  });
}
export {
  PdfImportScreen
};
