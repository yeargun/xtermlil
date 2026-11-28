# Porting xterm.js to LilScript: rules for this repo

Upstream: `upstream/` (xterm.js at the gitHead of @xterm/xterm 6.1.0-beta.336). Port file by file into `src/`
with the same path and name (`upstream/src/common/buffer/Buffer.ts` -> `src/common/buffer/Buffer.lil`), keeping
upstream's class, method, field and parameter names and its algorithms. Typed, LilScript-native: no `JsValue`
where a type fits; `JsValue` only for host objects (DOM, user option objects, user callbacks of unknown shape).
Tests (`*.test.ts`) are not ported; the differential tests in `test/` cover behaviour.

Compiler: `~/lilscript/target/release/lilscript` (not on PATH). Docs: `~/lilscript/docs/language-v0.1.md`
(syntax, built-ins) and `language.md` (v1 changes). Type-check a module and everything it imports:
`node scripts/check.mjs src/common/buffer/Buffer.lil` (no output = OK; ignore `warning:` lines).
Run something: write a probe under `proto/` (gitignored) and
`lilscript proto/x.lil --target js-module --profile dev --out-dir proto/xout`, then `node -e "import('./proto/xout/x.js')..."`.
The Mac is shared: run one compiler at a time, never in a loop of background jobs.

## Existing foundation (use it, do not duplicate)

- `src/common/Host.lil`: `charFromCode`, `codePointToString`, `imin/imax/iclamp/ifloor`, `now()`, `timeout/cancelTimeout`,
  `interval/cancelInterval`, `microtask`, `isArray`, `objectKeys`, `defineAccessor/defineGetter/defineValue`
  (install JS accessors), `newError(msg)` (`throw newError("...")`), `consoleError/Warn/Log/Info/Debug`.
- `src/common/Lifecycle.lil`: `sealed class IDisposable { virtual void dispose() }`, `toDisposable(fn)`,
  `noneDisposable()`, `disposeAll`, `combinedDisposable`, `DisposableStore`, `Disposable` (`_store`, `_register(d)` returns d),
  `MutableDisposable` (`getValue()/setValue()/clear()`).
- `src/common/Event.lil`: `Emitter<T>` (`event` field = subscribe function, `fire(e)`), `VoidEmitter` for
  `IEvent<void>` (`fire()`), `forwardEvent`, `forwardVoidEvent`, `mapEvent`, `anyEvent`.
  Event type spelled out: `func(func(T)->void)->IDisposable` (void: `func(func()->void)->IDisposable`).
  Upstream `public readonly onFoo = this._onFoo.event;` becomes a field assigned in `init` after the emitter:
  ```
  Emitter<int> _onFoo;
  func(func(int)->void)->IDisposable onFoo;
  init() { super(); this._onFoo = this._register(new Emitter()); this.onFoo = this._onFoo.event; }
  ```
  (if `_register(new Emitter())` does not infer, assign first then `this._register(this._onFoo);`).
- `src/common/Platform.lil`: `isNode()`, `isMac()`, `isWindows()`, `isLinux()`, `isFirefox()`, `isChrome()`,
  `isSafari()`, `isLegacyEdge()`, `isChromeOS()`, `getSafariVersion()`, `userAgent()` (functions, not consts).
- `src/common/buffer/Constants.lil`: const ints and const shapes `Content`, `Attributes`, `FgFlags`, `BgFlags`,
  `ExtFlags`, `UnderlineStyle` (use as `Content.CODEPOINT_MASK`), `DEFAULT_COLOR`, `DEFAULT_ATTR`,
  `CHAR_DATA_*`, `NULL_CELL_*`, `WHITESPACE_CELL_*`.
- `src/common/buffer/AttributeData.lil` (`AttributeData`, `ExtendedAttrs`, `toColorRGB`, `fromColorRGB`),
  `CellData.lil` (`CellData extends AttributeData`, `cellFromCharData`), `Types.lil` (`CharData` class:
  attr, chars, width, code: upstream's `[attr, chars, width, code]` tuple).
- `src/common/input/TextDecoder.lil`: `stringFromCodePoint`, `utf32ToString` (StringToUtf32/Utf8ToUtf32 still to port).
- `src/common/services/OptionsService.lil`: `TerminalOptions` (typed fields, upstream key names, defaults),
  `OptionsService` (`rawOptions: TerminalOptions`, `options: JsValue` public accessor object,
  `onOptionChange` (string key), `onSpecificOptionChange(key, func(JsValue)->void)`,
  `onMultipleOptionChange(keys, func()->void)`, `setOption(key, JsValue)`, `getOption(key)`).
  Object-valued options (`theme`, `windowOptions`, `windowsPty`, `quirks`, `vtExtensions`, `scrollbar`,
  `linkHandler`, `logger`, `documentOverride`) stay `JsValue`; read them as `o.quirks.allowSetCursorBlink.truthy()`.

## Translation rules

- **Interfaces** (`IBufferLine`, `IBufferService`...): no interface types. Use the concrete class
  (`BufferLine`, `BufferService`). Where upstream really has several implementations behind one interface, use
  `sealed class` + `virtual`/`override` (e.g. a sealed `IUnicodeVersionProvider` with `virtual` methods).
- **DI** (`@IBufferService` decorators, InstantiationService): dropped. Constructors take the concrete services
  in upstream's parameter order. CoreTerminal wires them by hand.
- **Getters/setters**: there are no accessors in classes. A TS `get foo()` becomes method `foo()`; `set foo(v)`
  becomes `setFoo(v)`. A plain upstream field stays a field with the same name. To know which one a member is,
  look at the implementing class upstream (not the interface).
  Exceptions are fine when a getter only mirrors a field: keep a real field and update it where upstream sets it,
  and note it in a comment.
- **Static members** do not exist: make them module-level functions/consts named `ClassName_member`
  (or plain names when unambiguous).
- **Enums**: `const enum` -> const shape (`const Foo = shape-literal`, see Constants.lil) or plain `const int`s;
  string-valued unions (`'block' | 'bar'`) -> `string`.
- **Tuples / object literals of known shape** -> small classes. `IDisposable`-returning code returns `IDisposable`.
- **Optional/nullable**: `T?`, narrow through a local: `Foo? f = this._foo; if (f != null) { f.x(); }`.
- **Callbacks**: `func(A, B)->R`; arrays of functions need parens: `(func(int)->void)[]`.
- **Unions**: `bool|Task<bool>` etc. are supported (handler return types: `bool | Task<bool>` for parser handlers
  that may return a promise; check with `is`).
- **No `switch`, no labels, no `do/while`, no ternary, no static members**: `match (x) { 1 => a, _ => c }` is an
  expression only (arms are expressions, literal patterns, final `_` required); for statement switches use
  if/else-if chains. `if (c) { a } else { b }` is an expression; `do {} while (c)` -> `while (true) { ...; if (!c) { break; } }`; labeled continue -> a flag.
- **Numbers**: `int` is int32 (wraps); `float` is double. Integer literals must fit int32 (`0x80000000` -> `1 << 31`,
  `0xFFFFFFFF` -> `-1`). `int / int` truncates. `int` widens to `float` implicitly (`float f = i;`); float to int
  with `f.toInt()` (or `ifloor(f)`). Float methods: `.floor() .ceil() .round() .abs() .sqrt() .min(x) .max(x)`.
  There is no `Math` object except intrinsics like `Math.imul`; there is no `~`: write `x ^ -1`. `>>>` exists
  (its result is an int; `(x >>> 0)` stays negative-looking as int32 - compare unsigned with care).
  Uint32 values above 2^31 read from a `Uint32Array` come back as int32 bit patterns - fine for bit masks.
- **Strings**: `length`, `charCodeAt(i) | 0` (needs `| 0` to be int), `codeUnitAt(i)` (int, in-range only),
  `charAt`, `slice(a, b?)` (no `substring`/`substr`: use slice), `indexOf`, `lastIndexOf`, `includes`,
  `startsWith`, `endsWith`, `repeat`, `toUpperCase/LowerCase`, `trim*`, `split(sep)`,
  `replace(new Regex("..", "g"), repl)`. `String.fromCharCode` -> `charFromCode`. `codePointAt`:
  `(s as JsValue).codePointAt(i) as int`. Anything else: through `JsValue`.
- **Arrays**: `push pop slice splice(start, deleteCount) indexOf includes join concat reverse fill copyWithin map filter
  forEach reduce some every findIndex length`; no `sort`, no `shift`/`unshift`, `splice` cannot insert (insert with
  `a = a.slice(0, i).concat([x]).concat(a.slice(i))` or push + move loop; write an insertion/merge sort helper). `a.get(i)` is the
  checked read returning `T?`. `for (T x of arr)`.
- **Typed arrays**: `Uint32Array`, `Int32Array`, `Uint16Array`, `Uint8Array`, `Float64Array`... with `new X(n)`,
  `set(src, offset)`, `subarray`, `slice`, `fill`, `copyWithin`, `length`.
- **Map/Set**: `Map<K, V>` (`get` returns `V?`), `Set<T>`.
- **Errors**: `throw newError("msg")`; `try { } catch (JsValue e) { }`.
- **JsValue**: member access, index, call, `typeof v == "string"`, `v == null`, `v == undefined`, `v.truthy()`,
  `v as int|float|string|bool` (trusted view). Typed values go to JsValue with `x as JsValue`.
  Object literals: `object { a: 1, b: "x" }`. Construct a host class: `JS.construct(ctor, args...)`.
- **Host globals / DOM**: declare `extern` (non-exported) in the module that needs them, or reuse `Host.lil`.
  `export extern` globals break js-module builds.
- **Public JS classes**: `export constructor Name;` publishes a real JS class (only non-generic classes).
  Internal classes do not need it.
- **Module-level mutable state**: `Foo? _x = null;` at top level is fine. `const` for deep-immutable tables.

## Ownership

Each agent owns the files its brief lists and may add small helpers to its own files only. If something in the
foundation is missing or wrong, add it at the end of the foundation file with a comment `// added by <area>`
(do not change existing signatures), and say so in the report.

## Done for a module

It type-checks (`node scripts/check.mjs <file>`), its logic is upstream's line by line, and the agent ran a probe
of the key behaviour (or the area's test in `test/`). Report: files, what was checked, anything simplified
or skipped (exact upstream functions), compiler bugs with minimal repro.
