import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const calls = [];
const docListeners = new Set();
let loaded;

globalThis.window = {
  __ModuleLoader__: {
    load(module) {
      loaded = module;
    },
  },
  open(...args) {
    calls.push(['open', ...args]);
  },
};
globalThis.document = {
  baseURI: 'http://127.0.0.1/',
  activeElement: null,
  addEventListener(type, fn, capture) {
    docListeners.add({ type, fn, capture });
  },
  removeEventListener(type, fn) {
    for (const listener of docListeners) {
      if (listener.type === type && listener.fn === fn) docListeners.delete(listener);
    }
  },
};

let currentHooks = [];
let hookIndex = 0;
let pendingEffects = [];

function fakeDomNode(type, props) {
  const name = props.className || props.id || type;
  return {
    tag: type,
    name,
    focus(options) {
      calls.push(['focus', name, options]);
    },
    scrollIntoView(options) {
      calls.push(['scrollIntoView', name, options]);
    },
    querySelectorAll() {
      return [];
    },
    contains() {
      return false;
    },
  };
}

const React = {
  Fragment: Symbol.for('dsb.test.fragment'),
  createElement(type, props, ...children) {
    const ownProps = { ...(props || {}) };
    const node = {
      type,
      props: {
        ...ownProps,
        children:
          children.length === 0
            ? undefined
            : children.length === 1
              ? children[0]
              : children,
      },
    };
    if (
      ownProps.ref &&
      typeof ownProps.ref === 'object' &&
      typeof type === 'string'
    ) {
      ownProps.ref.current = fakeDomNode(type, ownProps);
    }
    return node;
  },
  useSyncExternalStore(_subscribe, getSnapshot) {
    return getSnapshot();
  },
  useState(initial) {
    const slot = currentHooks;
    const index = hookIndex++;
    if (!(index in slot)) {
      slot[index] = typeof initial === 'function' ? initial() : initial;
    }
    return [
      slot[index],
      (value) => {
        slot[index] =
          typeof value === 'function' ? value(slot[index]) : value;
      },
    ];
  },
  useCallback(fn) {
    const slot = currentHooks;
    const index = hookIndex++;
    if (!(index in slot)) slot[index] = fn;
    return (...args) => slot[index](...args);
  },
  useRef(initial) {
    const slot = currentHooks;
    const index = hookIndex++;
    if (!(index in slot)) slot[index] = { current: initial };
    return slot[index];
  },
  useId() {
    const slot = currentHooks;
    const index = hookIndex++;
    if (!(index in slot)) slot[index] = `dsb-test-id-${index}`;
    return slot[index];
  },
  useEffect(fn) {
    const slot = currentHooks;
    const index = hookIndex++;
    if (!(index in slot)) slot[index] = { ran: false };
    if (!slot[index].ran) pendingEffects.push({ slot: slot[index], fn });
  },
};

const ReactDOM = {
  createPortal(node, target) {
    return { type: 'PORTAL', props: { target, children: node } };
  },
};

require(path.join(ROOT, 'client.js'));
assert.ok(loaded, 'client module registers with the DSH module loader');

const mod = loaded.factory((id) => {
  if (id === 'react') return React;
  if (id === 'react-dom') return ReactDOM;
  throw new Error(`unexpected client require: ${id}`);
});
assert.deepEqual(mod.inject, ['slots', 'locale']);
assert.equal(typeof mod.apply, 'function');

const t = (key, params) =>
  params ? `${key}:${JSON.stringify(params)}` : key;

const captured = {};
const clientContext = {
  slots: {
    inject(_key, callback) {
      callback();
    },
    register(options, component) {
      captured[options.name] = { options, component };
      return () => {};
    },
  },
  locale: {
    register() {
      return () => {};
    },
    bind() {
      return t;
    },
  },
  effect() {
    return () => {};
  },
};
mod.apply(clientContext);

const TOP_UP_URL = 'https://platform.deepseek.com/top_up';
const API_KEYS_URL = 'https://platform.deepseek.com/api_keys';

function makeStore(snapshot) {
  const store = {
    snapshot,
    getSnapshot() {
      return store.snapshot;
    },
    subscribe() {
      return () => {};
    },
    refresh(force) {
      calls.push(['refresh', force]);
      return Promise.resolve();
    },
    clearKey() {
      calls.push(['clearKey']);
      return Promise.resolve();
    },
    saveKey(key) {
      calls.push(['saveKey', key]);
      return Promise.resolve();
    },
  };
  return store;
}

function makeInstance(component, props, snapshot) {
  const store = makeStore(snapshot);
  return {
    fn: component,
    props: { ...props, store, t },
    hooks: [],
    store,
  };
}

function renderComponent(fn, props, hooks) {
  currentHooks = hooks;
  hookIndex = 0;
  pendingEffects = [];
  const tree = fn(props);
  const effects = pendingEffects;
  pendingEffects = [];
  for (const effect of effects) {
    if (effect.slot.ran) continue;
    effect.slot.ran = true;
    const cleanup = effect.fn();
    if (typeof cleanup === 'function') effect.slot.cleanup = cleanup;
  }
  return tree;
}

function renderInstance(instance) {
  return renderComponent(instance.fn, instance.props, instance.hooks);
}

function readySnapshot(overrides = {}) {
  return {
    status: 'ready',
    refreshing: false,
    configured: true,
    source: 'plugin',
    keyHint: 'sk-••••1234',
    balance: {
      isAvailable: true,
      fetchedAt: 1,
      infos: [
        {
          currency: 'CNY',
          totalBalance: '12.5',
          grantedBalance: '2.5',
          toppedUpBalance: '10',
        },
      ],
    },
    error: null,
    fetchedAt: 1,
    spend: {
      accountId: 'plugin:sk-••••1234',
      currencies: {
        CNY: { hasData: true, today: 0.3, spent30d: 1.25 },
      },
    },
    ...overrides,
  };
}

function unconfiguredSnapshot(overrides = {}) {
  return {
    status: 'unconfigured',
    refreshing: false,
    configured: false,
    source: null,
    keyHint: null,
    balance: null,
    error: null,
    fetchedAt: null,
    spend: null,
    ...overrides,
  };
}

function texts(node, out = []) {
  if (node === null || node === undefined || node === false) return out;
  if (typeof node === 'string' || typeof node === 'number') {
    out.push(String(node));
    return out;
  }
  if (Array.isArray(node)) {
    for (const child of node) texts(child, out);
    return out;
  }
  if (typeof node === 'object') {
    if (typeof node.type === 'function') {
      return texts(node.type(node.props), out);
    }
    texts(node.props && node.props.children, out);
  }
  return out;
}

function findNodes(node, predicate, out = []) {
  if (!node || typeof node !== 'object') return out;
  if (Array.isArray(node)) {
    for (const child of node) findNodes(child, predicate, out);
    return out;
  }
  if (predicate(node)) out.push(node);
  if (node.props) findNodes(node.props.children, predicate, out);
  return out;
}

function buttonByText(tree, label) {
  const matches = findNodes(
    tree,
    (node) =>
      node.type === 'button' &&
      texts(node.props && node.props.children).join('').trim() === label,
  );
  assert.equal(
    matches.length,
    1,
    `expected exactly one button labelled ${label}, got ${matches.length}`,
  );
  return matches[0];
}

function modalElement(tree) {
  return findNodes(
    tree,
    (node) => typeof node.type === 'function' && node.type.name === 'BalanceModal',
  )[0];
}

const chip = captured['sidebar.footer.action'].component;
const settings = captured['settings.section'].component;
assert.equal(typeof chip, 'function');
assert.equal(typeof settings, 'function');

test('client registers the chip, settings page and settings icon', () => {
  assert.deepEqual(Object.keys(captured).sort(), [
    'settings.section',
    'settings.section.icon',
    'sidebar.footer.action',
  ]);
  assert.equal(captured['sidebar.footer.action'].options.id, 'deepseek-api-balance');
  assert.equal(captured['settings.section'].options.id, 'deepseek-api-balance');
  assert.equal(captured['settings.section.icon'].options.id, 'deepseek-api-balance');
  assert.equal(typeof captured['settings.section.icon'].component, 'function');
});

test('sidebar chip opens the modal, refreshes, and modal buttons work', () => {
  calls.length = 0;
  const instance = makeInstance(chip, { wide: true }, readySnapshot());
  let tree = renderInstance(instance);
  const chipButton = findNodes(tree, (node) => node.type === 'button')[0];
  assert.ok(chipButton);
  assert.match(chipButton.props.className, /dsb-chip/);
  assert.match(chipButton.props.title, /tooltipBalance/);
  assert.equal(calls.filter(([name]) => name === 'refresh').length, 0);

  chipButton.props.onClick();
  assert.ok(calls.some(([name, force]) => name === 'refresh' && force === true));
  tree = renderInstance(instance);
  const modal = modalElement(tree);
  assert.ok(modal, 'chip click opens BalanceModal');

  const modalInstance = {
    fn: modal.type,
    props: modal.props,
    hooks: [],
  };
  const modalTree = renderInstance(modalInstance);
  assert.ok(
    calls.some(([name, className]) => name === 'focus' && className === 'dsb-modalDialog'),
    'modal focuses its dialog on open',
  );

  const modalText = texts(modalTree).join('|');
  for (const key of [
    'title',
    'accountTitle',
    'accountKey',
    'available',
    'granted',
    'modalToppedUp',
    'modalGrantedSub',
    'modalSettingsHint',
    'refresh',
    'topUp',
  ]) {
    assert.ok(modalText.includes(key), `modal contains ${key}`);
  }

  calls.length = 0;
  buttonByText(modalTree, 'topUp').props.onClick();
  assert.ok(
    calls.some(
      (call) =>
        call[0] === 'open' &&
        call[1] === TOP_UP_URL &&
        call[2] === '_blank' &&
        call[3] === 'noopener,noreferrer',
    ),
  );

  calls.length = 0;
  buttonByText(modalTree, 'refresh').props.onClick();
  assert.ok(calls.some(([name, force]) => name === 'refresh' && force === true));

  const closeButton = findNodes(
    modalTree,
    (node) => node.type === 'button' && node.props['aria-label'] === 'close',
  )[0];
  assert.ok(closeButton, 'modal has an accessible close button');
  closeButton.props.onClick();
  tree = renderInstance(instance);
  assert.equal(modalElement(tree), undefined, 'close button closes the modal');

  let closed = 0;
  calls.length = 0;
  const direct = {
    fn: modal.type,
    props: { ...modal.props, onClose: () => { closed += 1; } },
    hooks: [],
  };
  const directTree = renderInstance(direct);
  const mask = findNodes(
    directTree,
    (node) => node.props && node.props.className === 'dsb-modalMask',
  )[0];
  assert.ok(mask, 'modal has a backdrop');
  mask.props.onClick();
  assert.equal(closed, 1, 'backdrop click closes the modal');

  closed = 0;
  let prevented = 0;
  for (const listener of [...docListeners]) {
    if (listener.type === 'keydown') {
      listener.fn({
        key: 'Escape',
        preventDefault() {
          prevented += 1;
        },
        stopPropagation() {},
      });
    }
  }
  assert.ok(prevented >= 1);
  assert.ok(closed >= 1, 'Escape closes the modal');
});

test('modal explains unconfigured, error, stale and insufficient states', () => {
  const modalPropsFor = (snapshot) => {
    const instance = makeInstance(chip, { wide: true }, snapshot);
    const firstRender = renderInstance(instance);
    const chipButton = findNodes(firstRender, (node) => node.type === 'button')[0];
    assert.ok(chipButton);
    chipButton.props.onClick();
    const tree = renderInstance(instance);
    const modal = modalElement(tree);
    assert.ok(modal);
    const direct = { fn: modal.type, props: modal.props, hooks: [] };
    return { props: modal.props, text: texts(renderInstance(direct)).join('|') };
  };

  const noKey = modalPropsFor(unconfiguredSnapshot());
  assert.ok(noKey.text.includes('notConfigured'));
  assert.ok(noKey.text.includes('modalNoKeyHint'));
  assert.ok(!noKey.text.includes('errorNetwork'));

  const stale = modalPropsFor(
    readySnapshot({ status: 'error', error: { code: 'network' } }),
  );
  assert.ok(stale.text.includes('errorNetwork'));
  assert.ok(stale.text.includes('staleBadge'));
  assert.ok(stale.text.includes('12.5 CNY'));

  const failedBeforeFirstLoad = modalPropsFor(
    unconfiguredSnapshot({ status: 'error', error: { code: 'network' } }),
  );
  assert.ok(failedBeforeFirstLoad.text.includes('errorNetwork'));
  assert.ok(failedBeforeFirstLoad.text.includes('accountUnavailable'));
  assert.ok(!failedBeforeFirstLoad.text.includes('modalNoKeyHint'));
  assert.ok(!failedBeforeFirstLoad.text.includes('notConfigured'));

  const insufficient = modalPropsFor(
    readySnapshot({
      balance: {
        ...readySnapshot().balance,
        isAvailable: false,
      },
    }),
  );
  assert.ok(insufficient.text.includes('insufficient'));
  assert.ok(insufficient.text.includes('|total|'));
  assert.ok(!insufficient.text.includes('|available|'));
});

test('settings stats keep the legacy balance table and key form', () => {
  const instance = makeInstance(settings, {}, readySnapshot());
  const tree = renderInstance(instance);
  const text = texts(tree).join('|');
  for (const key of [
    'balanceTitle',
    'balanceDescription',
    'available',
    'spentLabel',
    'spentToday',
    'limitLabel',
    'limitUnknown',
    'spentHint',
    'balanceTitle',
    'keyLabel',
    'save',
    'keyHelp',
  ]) {
    assert.ok(text.includes(key), `settings contains ${key}`);
  }
  assert.ok(text.includes('1.25 CNY'));
  assert.ok(text.includes('0.3 CNY'));

  const multi = readySnapshot({
    balance: {
      ...readySnapshot().balance,
      infos: [
        ...readySnapshot().balance.infos,
        { currency: 'USD', totalBalance: '3.00', grantedBalance: null, toppedUpBalance: null },
      ],
    },
    spend: {
      accountId: 'plugin:sk-••••1234',
      currencies: {
        CNY: { hasData: true, today: 0.3, spent30d: 1.25 },
        USD: { hasData: true, today: 0.05, spent30d: 0.4 },
      },
    },
  });
  const multiText = texts(
    renderInstance(makeInstance(settings, {}, multi)),
  ).join('|');
  assert.ok(multiText.includes('0.3 CNY · 0.05 USD'));
  assert.ok(multiText.includes('1.25 CNY'));
  assert.ok(multiText.includes('0.4 USD'));

  const noData = readySnapshot({
    spend: {
      accountId: 'plugin:sk-••••1234',
      currencies: { CNY: { hasData: false, today: 0, spent30d: 0 } },
    },
  });
  const noDataText = texts(
    renderInstance(makeInstance(settings, {}, noData)),
  ).join('|');
  assert.ok(noDataText.includes('spendNoData'));
  assert.ok(!noDataText.includes('spentToday'));
});

test('settings actions: top up, refresh, sign out, and sign in only when needed', async () => {
  calls.length = 0;
  const instance = makeInstance(settings, {}, readySnapshot());
  const tree = renderInstance(instance);
  const buttons = findNodes(tree, (node) => node.type === 'button').map(
    (node) => texts(node.props.children).join('').trim(),
  );
  assert.ok(buttons.includes('topUp'));
  assert.ok(buttons.includes('refresh'));
  assert.ok(buttons.includes('signOut'));
  assert.ok(!buttons.includes('signIn'));

  calls.length = 0;
  buttonByText(tree, 'topUp').props.onClick();
  assert.ok(
    calls.some(
      (call) =>
        call[0] === 'open' &&
        call[1] === TOP_UP_URL &&
        call[2] === '_blank' &&
        call[3] === 'noopener,noreferrer',
    ),
  );

  calls.length = 0;
  buttonByText(tree, 'refresh').props.onClick();
  assert.ok(calls.some(([name, force]) => name === 'refresh' && force === true));

  calls.length = 0;
  const signOut = buttonByText(tree, 'signOut');
  assert.equal(signOut.props.title, 'remove');
  signOut.props.onClick();
  assert.ok(calls.some(([name]) => name === 'clearKey'));
  await new Promise((resolve) => setTimeout(resolve, 0));

  const sharedTree = renderInstance(
    makeInstance(settings, {}, readySnapshot({ source: 'shared' })),
  );
  const sharedButtons = findNodes(sharedTree, (node) => node.type === 'button').map(
    (node) => texts(node.props.children).join('').trim(),
  );
  assert.ok(sharedButtons.includes('topUp'));
  assert.ok(sharedButtons.includes('refresh'));
  assert.ok(!sharedButtons.includes('signOut'));
  assert.ok(!sharedButtons.includes('signIn'));

  calls.length = 0;
  const noKeyInstance = makeInstance(settings, {}, unconfiguredSnapshot());
  const noKeyTree = renderInstance(noKeyInstance);
  const noKeyButtons = findNodes(noKeyTree, (node) => node.type === 'button').map(
    (node) => texts(node.props.children).join('').trim(),
  );
  assert.ok(noKeyButtons.includes('signIn'));
  assert.ok(noKeyButtons.includes('topUp'));
  assert.ok(noKeyButtons.includes('refresh'));
  assert.ok(!noKeyButtons.includes('signOut'));

  calls.length = 0;
  buttonByText(noKeyTree, 'signIn').props.onClick();
  assert.ok(
    calls.some(
      (call) =>
        call[0] === 'open' &&
        call[1] === API_KEYS_URL &&
        call[2] === '_blank' &&
        call[3] === 'noopener,noreferrer',
    ),
  );
  assert.ok(
    calls.some(
      ([name, className]) => name === 'focus' && className === 'dsb-input',
    ),
  );
  assert.ok(
    calls.some(
      ([name, className, options]) =>
        name === 'scrollIntoView' &&
        className === 'dsb-input' &&
        options &&
        options.block === 'center',
    ),
  );
});

test('settings form saves the trimmed key and clears the draft', async () => {
  calls.length = 0;
  const instance = makeInstance(settings, {}, readySnapshot());
  let tree = renderInstance(instance);
  const input = findNodes(
    tree,
    (node) => node.type === 'input' && node.props.type === 'password',
  )[0];
  assert.ok(input);
  input.props.onChange({ target: { value: '  test-key-123456  ' } });
  tree = renderInstance(instance);
  const refreshedInput = findNodes(
    tree,
    (node) => node.type === 'input' && node.props.type === 'password',
  )[0];
  assert.equal(refreshedInput.props.value, '  test-key-123456  ');
  const form = findNodes(tree, (node) => node.type === 'form')[0];
  assert.ok(form);
  form.props.onSubmit({ preventDefault() {} });
  assert.ok(
    calls.some(([name, key]) => name === 'saveKey' && key === 'test-key-123456'),
  );
  await new Promise((resolve) => setTimeout(resolve, 0));
  tree = renderInstance(instance);
  const afterSave = findNodes(
    tree,
    (node) => node.type === 'input' && node.props.type === 'password',
  )[0];
  assert.equal(afterSave.props.value, '');
  assert.ok(texts(tree).join('|').includes('saved'));
});

test('locale keys, DeepSeek mark and critical CSS rules stay intact', () => {
  const source = fs.readFileSync(path.join(ROOT, 'client.js'), 'utf8');
  function keysBetween(startMarker, endMarker) {
    const start = source.indexOf(startMarker);
    const end = source.indexOf(endMarker, start + startMarker.length);
    assert.ok(start >= 0 && end >= 0, `dictionary markers: ${startMarker}`);
    return new Set(
      [
        ...source
          .slice(start + startMarker.length, end)
          .matchAll(/^\s{8}([A-Za-z][A-Za-z0-9_]*):/gm),
      ].map((match) => match[1]),
    );
  }
  const en = keysBetween('      en: {', '      ru: {');
  const ru = keysBetween('      ru: {', '      zh: {');
  const zh = keysBetween('      zh: {', '      de: {');
  const de = keysBetween('      de: {', '      fr: {');
  const fr = keysBetween('      fr: {', '    };');
  const used = new Set(
    [...source.matchAll(/\bt\('([A-Za-z0-9_]+)'/g)].map((match) => match[1]),
  );
  for (const key of ['saved', 'removed', 'available', 'total', 'toppedUp']) {
    used.add(key);
  }
  for (const [name, locale] of Object.entries({ en, ru, zh, de, fr })) {
    const missing = [...used].filter((key) => !locale.has(key));
    assert.deepEqual(missing, [], `${name} is missing translations`);
  }
  for (const key of ['signIn', 'signOut', 'topUp', 'spentLabel', 'spendNoData']) {
    assert.ok(
      en.has(key) && ru.has(key) && zh.has(key) && de.has(key) && fr.has(key),
      `${key} exists in every locale`,
    );
  }
  const localeMeta = {
    en: 'DeepSeek API balance',
    de: 'DeepSeek-API-Guthaben',
    fr: 'Solde de l’API DeepSeek',
  };
  for (const name of ['en', 'ru', 'zh', 'de', 'fr']) {
    const file = path.join(ROOT, 'locale', `${name}.json`);
    assert.ok(fs.existsSync(file), `locale/${name}.json exists`);
    const meta = JSON.parse(fs.readFileSync(file, 'utf8')).meta;
    assert.ok(meta.title && meta.description, `locale/${name}.json has display metadata`);
    if (localeMeta[name]) assert.equal(meta.title, localeMeta[name]);
  }

  const logo = source.match(/const DSB_LOGO_PATH = '([^']+)';/);
  assert.ok(logo && logo[1].length > 3000, 'DeepSeek whale path is embedded');
  const icon = fs.readFileSync(path.join(ROOT, 'icon.svg'), 'utf8');
  assert.ok(icon.includes(logo[1]), 'plugin icon uses the same whale geometry');
  assert.ok(icon.includes('#4D6BFE'));

  assert.match(
    source,
    /\.dsb-chipAmount\s*\{[^}]*font-weight:\s*600/s,
    'balance amount is bold',
  );
  assert.match(
    source,
    /\.dsb-chipLabel\s*\{[^}]*color:\s*var\(--dsw-alias-label-tertiary\)[^}]*font-weight:\s*400[^}]*text-align:\s*left/s,
    'label is muted and left-aligned',
  );
  assert.ok(
    source.includes(
      'div:has(> [data-slot="sidebar.footer.action"] > [data-slot-item] > .dsb-chip)',
    ),
    'footer actions are stacked via the sidebar slot structure',
  );

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  for (const relative of ['index.js', 'client.js', 'icon.svg', 'cordis.patch.yml']) {
    assert.ok(fs.existsSync(path.join(ROOT, relative)), `${relative} exists`);
  }
  for (const exportPath of Object.values(pkg.exports)) {
    if (typeof exportPath === 'string' && !exportPath.includes('*')) {
      assert.ok(fs.existsSync(path.join(ROOT, exportPath)), `${exportPath} exists`);
    }
  }

  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  for (const heading of ['## Русский', '## English', '## Deutsch']) {
    assert.ok(readme.includes(heading), `README contains ${heading}`);
  }
  assert.ok(readme.includes(`github:Generatorss/dsh-deepseek-api-balance#v${pkg.version}`));
  assert.equal(
    (readme.match(/^```/gm) || []).length % 2,
    0,
    'README code fences are balanced',
  );
  const relativeTargets = [
    ...readme.matchAll(/\]\((?!https?:\/\/|#)([^)\s]+)\)|src="(?!https?:\/\/)([^"]+)"/g),
  ].map((match) => match[1] || match[2]);
  assert.deepEqual(
    relativeTargets,
    [],
    'README has no repository-relative links or images, which break on npm',
  );
});
