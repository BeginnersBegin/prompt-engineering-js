/**
 * Task 2: result of the FEW-SHOT prompt.
 *
 * Checks whether a string looks like a valid email address.
 * A practical format check (no network lookup). The only true test of an
 * address is sending a confirmation email to it.
 *
 * Rules:
 * - exactly one "@", no whitespace anywhere
 * - local part: non-empty, no leading/trailing dot, no ".." ("+" tags allowed)
 * - domain: at least two labels separated by dots, no empty labels
 *   (so "user@.com" fails), top-level domain of 2+ letters
 *
 * @param {string} email - The address to check.
 * @returns {boolean} true if the address is valid, otherwise false.
 *
 * @example Valid
 * validateEmail("user@example.com");        // true
 * validateEmail("john.doe@company.co.uk");  // true
 * validateEmail("test+filter@domain.org");  // true
 *
 * @example Invalid
 * validateEmail("@example.com");            // false (no local part)
 * validateEmail("user@.com");               // false (empty domain label)
 * validateEmail("username");                // false (no @)
 * validateEmail("user @example.com");       // false (contains a space)
 */
const validateEmail = (email) => {
  if (typeof email !== "string" || email.length > 254) return false;
  if (/\s/.test(email)) return false;

  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;

  // Local part
  if (!local || local.length > 64) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  if (!/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]+$/.test(local)) return false;

  // Domain: labels of letters/digits/hyphens, not starting or ending with "-"
  const labels = domain.split(".");
  if (labels.length < 2) return false;
  const labelOk = (l) => /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/.test(l);
  if (!labels.every(labelOk)) return false;
  if (!/^[A-Za-z]{2,}$/.test(labels[labels.length - 1])) return false;

  return true;
};

module.exports = { validateEmail };
