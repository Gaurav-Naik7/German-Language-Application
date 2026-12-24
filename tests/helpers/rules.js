/* A small evaluator for firestore.rules, so the tests can check what the rules
   ALLOW and DENY (not only how they are written), without the Firebase emulator.

   It understands the subset of the rules language this project uses:
   nested `match` blocks with {var} and {var=**} segments, `function`s with a single
   `return`, `allow <ops>: if <expr>;`, `&&` `||` `!` `==` `!=`, `x is string`,
   `.size()`, `.keys().hasOnly([...])`, `exists(path)`, `request.auth`,
   `request.auth.token.get(key, default)`, `request.resource.data`, `request.time`.
   An expression that throws counts as "deny", as in Firestore.
   If firestore.rules starts using something else, compile() fails loudly:
   extend this file (or test with the emulator) rather than weakening the tests.

   Usage:
     const rules = compile(fs.readFileSync('firestore.rules', 'utf8'));
     rules.allowed({ op: 'get', path: 'users/u1', auth: { uid: 'u1', token: {} } })   // true/false
   op: get | list | create | update | delete.  data: the document being written.
   docs: paths of documents that exist (for exists()). */
'use strict';

const SUPPORTED = /^[\s\w.$(){}\[\]'",!=&|/<>-]*$/;
const OPS = { read: ['get', 'list'], write: ['create', 'update', 'delete'] };

function parse(src) {
  src = src.replace(/\/\/[^\n]*/g, '');
  let i = 0;
  const ws = () => { while (i < src.length && /\s/.test(src[i])) i++; };
  const until = ch => { const j = src.indexOf(ch, i); if (j < 0) throw new Error('rules: missing ' + ch); const s = src.slice(i, j); i = j + 1; return s.trim(); };
  function braceBody() { // after "{": text up to the matching "}"
    let depth = 1; const start = i;
    while (depth) { if (i >= src.length) throw new Error('rules: unbalanced {'); if (src[i] === '{') depth++; else if (src[i] === '}') depth--; i++; }
    return src.slice(start, i - 1);
  }
  function block() {
    const b = { matches: [], allows: [], functions: [] };
    for (;;) {
      ws();
      if (i >= src.length || src[i] === '}') { i++; return b; }
      if (src.startsWith('match ', i)) {
        i += 6;
        ws();
        const start = i;
        while (i < src.length && !/\s/.test(src[i])) i++;
        const pattern = src.slice(start, i);
        ws();
        if (src[i] !== '{') throw new Error('rules: match ' + pattern + ' needs {');
        i++;
        const child = block();
        child.pattern = pattern;
        b.matches.push(child);
      } else if (src.startsWith('function ', i)) {
        i += 9;
        const name = until('(');
        const args = until(')');
        ws(); if (src[i] !== '{') throw new Error('rules: function ' + name + ' needs {'); i++;
        const body = braceBody().trim();
        const m = /^return\s+([\s\S]*?);?\s*$/.exec(body);
        if (!m) throw new Error('rules: function ' + name + ' must be a single return');
        b.functions.push({ name, args, body: m[1] });
      } else if (src.startsWith('allow ', i)) {
        i += 6;
        const ops = until(':').split(',').map(s => s.trim());
        ws();
        if (!src.startsWith('if ', i)) throw new Error('rules: allow without if');
        i += 3;
        const expr = until(';');
        b.allows.push({ ops, expr });
      } else {
        throw new Error('rules: unexpected text near: ' + src.slice(i, i + 40));
      }
    }
  }
  ws();
  if (src.startsWith('rules_version', i)) until(';');
  ws();
  if (!src.startsWith('service cloud.firestore', i)) throw new Error('rules: service cloud.firestore expected');
  until('{');
  return block();
}

/* firestore rules expression -> JavaScript expression */
function toJS(expr) {
  if (!SUPPORTED.test(expr)) throw new Error('rules: unsupported characters in: ' + expr);
  return expr
    .replace(/\/databases\/\$\(database\)\/documents\/((?:[\w/]|\$\(\w+\))+)/g,
      (m, rest) => '`/databases/${database}/documents/' + rest.replace(/\$\((\w+)\)/g, '${$1}') + '`')
    .replace(/([\w.]+(?:\(\))?)\s+is\s+string/g, '(typeof $1 === "string")')
    .replace(/\.size\(\)/g, '.length')
    .replace(/(^|[^=!])==(?!=)/g, '$1===')
    .replace(/!=(?!=)/g, '!==');
}

function matchSegments(pattern, segs) {
  const parts = pattern.split('/').filter(Boolean);
  const vars = {};
  for (let k = 0; k < parts.length; k++) {
    const p = parts[k];
    const wild = /^\{(\w+)(=\*\*)?\}$/.exec(p);
    if (wild && wild[2]) { vars[wild[1]] = segs.slice(k).join('/'); return { vars, rest: [] }; }
    if (k >= segs.length) return null;
    if (wild) vars[wild[1]] = segs[k];
    else if (p !== segs[k]) return null;
  }
  return { vars, rest: segs.slice(parts.length) };
}

function compile(src) {
  const root = parse(src);
  const top = root.matches.find(m => m.pattern === '/databases/{database}/documents');
  if (!top) throw new Error('rules: match /databases/{database}/documents expected');
  (function check(b) { // translate everything now, so unsupported syntax fails at once
    b.functions.forEach(f => toJS(f.body));
    b.allows.forEach(a => toJS(a.expr));
    b.matches.forEach(check);
  })(root);

  /* every allow that applies to a path, with the functions and variables in scope */
  function rulesFor(path) {
    const found = [];
    (function walk(b, segs, vars, fns) {
      for (const m of b.matches) {
        const r = matchSegments(m.pattern, segs);
        if (!r) continue;
        const v = Object.assign({}, vars, r.vars);
        const f = fns.concat(m.functions);
        if (!r.rest.length) m.allows.forEach(a => found.push({ allow: a, vars: v, fns: f }));
        walk(m, r.rest, v, f);
      }
    })(top, path.split('/').filter(Boolean), { database: '(default)' }, top.functions);
    return found;
  }

  function evaluate(rule, ctx) {
    const names = Object.keys(rule.vars);
    const fnCode = rule.fns.map(f => `function ${f.name}(${f.args}) { return (${toJS(f.body)}); }`).join('\n');
    const run = new Function('request', 'resource', 'exists', ...names, `${fnCode}\nreturn (${toJS(rule.allow.expr)});`);
    try { return run(ctx.request, ctx.resource, ctx.exists, ...names.map(n => rule.vars[n])) === true; } catch (e) { return false; }
  }

  function allowed({ op, path, auth = null, data, docs = [] }) {
    const time = { ts: 'request.time' };
    const withMethods = obj => obj && Object.defineProperty(Object.assign({}, obj), 'keys', { value: () => keyList(Object.keys(obj)) });
    const keyList = list => Object.defineProperty(list, 'hasOnly', { value: allowedKeys => list.every(k => allowedKeys.includes(k)) });
    const request = {
      auth: auth && Object.assign({}, auth, {
        token: Object.defineProperty(Object.assign({}, auth.token || {}), 'get', { value(k, d) { return k in this ? this[k] : d; } })
      }),
      time,
      resource: data ? { data: withMethods(Object.assign({}, data, data.createdAt === 'NOW' ? { createdAt: time } : {})) } : undefined
    };
    const exists = p => docs.some(d => p === `/databases/(default)/documents/${d}`);
    return rulesFor(path).some(r => r.allow.ops.some(o => o === op || (OPS[o] || []).includes(op)) && evaluate(r, { request, resource: null, exists }));
  }

  return { allowed, rulesFor };
}

module.exports = { compile };
