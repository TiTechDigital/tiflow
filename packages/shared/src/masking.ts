const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
// Italian Codice Fiscale (16 alphanumeric chars matching official structure)
const CF_RE = /\b[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]\b/gi;
// Italian IBAN
const IBAN_RE = /\bIT\d{2}[A-Z]\d{10}[0-9A-Z]{12}\b/gi;
// Italian Partita IVA labeled in prose/DOM
const PIVA_RE = /(P\.?\s*IVA[:\s#]*)(\d{11})/gi;
// Phone numbers (+39 ... or standard 9-11 digit mobile/landline sequences)
const PHONE_RE = /(\+39[\s.-]?\d{2,4}[\s.-]?\d{5,8})/g;

/**
 * Redacts obvious personal data and sensitive accounting identifiers from plain text.
 * Always called before sending DOM snippets or logs to an external AI model.
 */
export function maskPersonalData(input: string): string {
  return input
    .replace(EMAIL_RE, "[EMAIL_MASKED]")
    .replace(IBAN_RE, "[IBAN_MASKED]")
    .replace(CF_RE, "[CF_MASKED]")
    .replace(PIVA_RE, "$1[PIVA_MASKED]")
    .replace(PHONE_RE, "[PHONE_MASKED]");
}

/**
 * Strips scripts/styles and masks input values (especially passwords) plus PII
 * in an HTML fragment before handing it to the self-repair AI provider.
 */
export function maskHtmlForAi(html: string, maxLength = 12_000): string {
  const withoutScripts = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, "<svg></svg>")
    .replace(/<!--[\s\S]*?-->/g, "");

  // Redact any value attribute inside <input> tags so passwords/tokens never leak.
  const maskedInputs = withoutScripts.replace(
    /<input\b([^>]*?)>/gi,
    (_match, attrs: string) => {
      const cleaned = attrs
        .replace(/\bvalue\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, 'value="[MASKED]"')
        .replace(/\bplaceholder\s*=\s*(?:"[^"]*"|'[^']*')/gi, 'placeholder="[MASKED]"');
      return `<input${cleaned}>`;
    }
  );

  // Redact <textarea> contents.
  const maskedTextareas = maskedInputs.replace(
    /<textarea\b([^>]*)>[\s\S]*?<\/textarea>/gi,
    "<textarea$1>[MASKED]</textarea>"
  );

  const collapsed = maskedTextareas.replace(/\s{2,}/g, " ").trim();
  return maskPersonalData(collapsed).slice(0, maxLength);
}
