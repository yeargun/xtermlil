declare class Terminal extends Disposable {
  _store: DisposableStore;
  _core: BrowserTerminal;
  _addonManager: AddonManager;
  _parser: ParserApi | null | undefined;
  _buffer: BufferNamespaceApi | null | undefined;
  _publicOptions: any;
  _events: Map<string, any>;
  constructor(p0: any);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  _checkProposedApi(): void;
  _event(p0: string, p1: () => any): any;
  _getParser(): ParserApi;
  _getBuffer(): BufferNamespaceApi;
  _getModes(): any;
  _getMarkers(): any;
  _setOptions(p0: any): void;
  open(p0: any): void;
  focus(): void;
  blur(): void;
  input(p0: string, p1: any): void;
  paste(p0: string): void;
  resize(p0: any, p1: any): void;
  fit(p0: any, p1: any): any;
  setTheme(p0: any): void;
  setOption(p0: string, p1: any): void;
  getOption(p0: string): any;
  registerMarker(p0: any): MarkerApi;
  addMarker(p0: any): MarkerApi;
  scrollLines(p0: any): void;
  scrollPages(p0: any): void;
  scrollToTop(): void;
  scrollToBottom(): void;
  scrollToLine(p0: any): void;
  hasSelection(): boolean;
  getSelection(): string;
  getSelectionPosition(): any;
  clearSelection(): void;
  select(p0: any, p1: any, p2: any): void;
  selectAll(): void;
  selectLines(p0: any, p1: any): void;
  refresh(p0: any, p1: any): void;
  clear(): void;
  write(p0: any, p1: any): void;
  writeln(p0: any, p1: any): void;
  reset(): void;
  attachCustomKeyEventHandler(p0: any): void;
  attachCustomWheelEventHandler(p0: any): void;
  loadAddon(p0: any): void;
}
declare class MarkerApi {
  _marker: Marker;
  constructor(p0: Marker);
  dispose(): void;
}
declare class Marker extends IDisposable {
  isDisposed: boolean;
  _disposables: IDisposable[];
  _id: number;
  _onDispose: VoidEmitter;
  onDispose: (p0: () => void) => IDisposable;
  line: number;
  constructor(p0: number);
  dispose(): void;
  id(): number;
  register(p0: IDisposable): IDisposable;
}
declare class IDisposable {
  dispose(): void;
}
declare class VoidEmitter extends IDisposable {
  _listeners: VoidListener[];
  _disposed: boolean;
  event: (p0: () => void) => IDisposable;
  constructor();
  dispose(): void;
  _subscribe(p0: () => void): IDisposable;
  hasListeners(): boolean;
  fire(): void;
}
declare class VoidListener {
  fn: () => void;
  constructor(p0: () => void);
}
declare class BufferNamespaceApi extends Disposable {
  _store: DisposableStore;
  _normal: BufferApiView;
  _alternate: BufferApiView;
  _onBufferChange: Emitter<BufferApiView>;
  _onBufferChangeEvent: (p0: (p0: BufferApiView) => void) => IDisposable;
  _core: CoreTerminal;
  constructor(p0: CoreTerminal);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  _active(): BufferApiView;
  _getNormal(): BufferApiView;
  _getAlternate(): BufferApiView;
}
declare class BufferApiView {
  _buffer: Buffer;
  _type: string;
  constructor(p0: Buffer, p1: string);
  setBuffer(p0: Buffer): BufferApiView;
  getLine(p0: number): any;
  getNullCell(): any;
}
declare class Buffer extends Disposable {
  _store: DisposableStore;
  lines: CircularList<BufferLine>;
  ydisp: number;
  ybase: number;
  y: number;
  x: number;
  scrollBottom: number;
  scrollTop: number;
  tabs: Map<number, boolean>;
  savedY: number;
  savedX: number;
  savedCurAttrData: AttributeData;
  savedCharset: Int32Array | null | undefined;
  savedCharsets: (Int32Array | null | undefined)[];
  savedGlevel: number;
  savedOriginMode: boolean;
  savedWraparoundMode: boolean;
  markers: Marker[];
  _nullCell: CellData;
  _whitespaceCell: CellData;
  _cols: number;
  _rows: number;
  _isClearing: boolean;
  _memoryCleanupQueue: TaskQueue;
  _memoryCleanupTask: () => boolean;
  _memoryCleanupPosition: number;
  _hasScrollback: boolean;
  _optionsService: OptionsService;
  _bufferService: BufferService;
  constructor(p0: boolean, p1: OptionsService, p2: BufferService);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  _line(p0: number): BufferLine;
  getNullCell(p0?: AttributeData | null | undefined): CellData;
  getWhitespaceCell(p0?: AttributeData | null | undefined): CellData;
  getBlankLine(p0: AttributeData, p1?: boolean): BufferLine;
  hasScrollback(): boolean;
  isCursorInViewport(): boolean;
  _getCorrectBufferLength(p0: number): number;
  setWrapped(p0: number, p1: boolean): void;
  fillViewportRows(p0?: AttributeData | null | undefined): void;
  clear(): void;
  _isWindowsPtyHint(): boolean;
  resize(p0: number, p1: number): void;
  _batchedMemoryCleanup(): boolean;
  _isReflowEnabled(): boolean;
  _reflow(p0: number, p1: number): void;
  _reflowLarger(p0: number, p1: number): void;
  _reflowLargerAdjustViewport(p0: number, p1: number, p2: number): void;
  _reflowSmaller(p0: number, p1: number): void;
  translateBufferLineToString(p0: number, p1: boolean, p2?: number, p3?: number | null | undefined): string;
  getWrappedRangeForLine(p0: number): WrappedRange;
  setupTabStops(p0?: number | null | undefined): void;
  prevStop(p0?: number | null | undefined): number;
  nextStop(p0?: number | null | undefined): number;
  _clampCol(p0: number): number;
  clearMarkers(p0: number): void;
  clearAllMarkers(): void;
  addMarker(p0: number): Marker;
  _removeMarker(p0: Marker): void;
}
declare class WrappedRange {
  first: number;
  last: number;
  constructor(p0: number, p1: number);
}
declare class AttributeData {
  fg: number;
  bg: number;
  extended: ExtendedAttrs;
  clone(): AttributeData;
  isInverse(): number;
  isBold(): number;
  isUnderline(): number;
  isBlink(): number;
  isInvisible(): number;
  isItalic(): number;
  isDim(): number;
  isStrikethrough(): number;
  isProtected(): number;
  isOverline(): number;
  getFgColorMode(): number;
  getBgColorMode(): number;
  isFgRGB(): boolean;
  isBgRGB(): boolean;
  isFgPalette(): boolean;
  isBgPalette(): boolean;
  isFgDefault(): boolean;
  isBgDefault(): boolean;
  isAttributeDefault(): boolean;
  getFgColor(): number;
  getBgColor(): number;
  hasExtendedAttrs(): number;
  updateExtended(): void;
  _hasUnderlineColor(): boolean;
  getUnderlineColor(): number;
  getUnderlineColorMode(): number;
  isUnderlineColorRGB(): boolean;
  isUnderlineColorPalette(): boolean;
  isUnderlineColorDefault(): boolean;
  getUnderlineStyle(): number;
  getUnderlineVariantOffset(): number;
}
declare class ExtendedAttrs {
  _ext: number;
  _urlId: number;
  payload: any;
  constructor(p0?: number, p1?: number);
  getExt(): number;
  setExt(p0: number): void;
  getUnderlineStyle(): number;
  setUnderlineStyle(p0: number): void;
  getUnderlineColor(): number;
  setUnderlineColor(p0: number): void;
  getUrlId(): number;
  setUrlId(p0: number): void;
  getUnderlineVariantOffset(): number;
  setUnderlineVariantOffset(p0: number): void;
  clone(): ExtendedAttrs;
  isEmpty(): boolean;
}
declare class BufferLine {
  _buffer: Uint32Array;
  _data: Uint32Array;
  _combined: Map<number, string> | null | undefined;
  _extendedAttrs: Map<number, ExtendedAttrs> | null | undefined;
  length: number;
  isWrapped: boolean;
  _cacheValid: boolean;
  _cache: string;
  _cacheTrimmed: boolean;
  constructor(p0: number, p1?: CellData | null | undefined, p2?: boolean);
  get(p0: number): CharData;
  set(p0: number, p1: CharData): void;
  getWidth(p0: number): number;
  hasWidth(p0: number): number;
  getFg(p0: number): number;
  getBg(p0: number): number;
  hasContent(p0: number): number;
  getCodePoint(p0: number): number;
  isCombined(p0: number): number;
  getString(p0: number): string;
  isProtected(p0: number): number;
  loadCell(p0: number, p1: CellData): CellData;
  getCell(p0: number, p1?: CellData | null | undefined): CellData | null | undefined;
  getExtended(p0: number): ExtendedAttrs;
  setCell(p0: number, p1: CellData): void;
  setCellFromCodepoint(p0: number, p1: number, p2: number, p3: AttributeData): void;
  addCodepointToCell(p0: number, p1: number, p2: number): void;
  insertCells(p0: number, p1: number, p2: CellData): void;
  deleteCells(p0: number, p1: number, p2: CellData): void;
  replaceCells(p0: number, p1: number, p2: CellData, p3?: boolean): void;
  resize(p0: number, p1: CellData): boolean;
  cleanupMemory(): number;
  fill(p0: CellData, p1?: boolean): void;
  copyFrom(p0: BufferLine, p1?: boolean): void;
  clone(p0?: boolean): BufferLine;
  getTrimmedLength(): number;
  getNoBgTrimmedLength(): number;
  copyCellsFrom(p0: BufferLine, p1: number, p2: number, p3: number, p4: boolean): void;
  translateToString(p0?: boolean, p1?: number, p2?: number | null | undefined, p3?: number[] | null | undefined): string;
  _copyCellMapsFrom(p0: BufferLine, p1: number, p2: number): void;
  _copySparseMapsFrom(p0: BufferLine): void;
  _combinedAt(p0: number): string;
  _setCombined(p0: number, p1: string): void;
  _setExtended(p0: number, p1: ExtendedAttrs): void;
}
declare class CellData extends AttributeData {
  fg: number;
  bg: number;
  extended: ExtendedAttrs;
  content: number;
  combinedData: string;
  constructor();
  clone(): AttributeData;
  isInverse(): number;
  isBold(): number;
  isUnderline(): number;
  isBlink(): number;
  isInvisible(): number;
  isItalic(): number;
  isDim(): number;
  isStrikethrough(): number;
  isProtected(): number;
  isOverline(): number;
  getFgColorMode(): number;
  getBgColorMode(): number;
  isFgRGB(): boolean;
  isBgRGB(): boolean;
  isFgPalette(): boolean;
  isBgPalette(): boolean;
  isFgDefault(): boolean;
  isBgDefault(): boolean;
  isAttributeDefault(): boolean;
  getFgColor(): number;
  getBgColor(): number;
  hasExtendedAttrs(): number;
  updateExtended(): void;
  _hasUnderlineColor(): boolean;
  getUnderlineColor(): number;
  getUnderlineColorMode(): number;
  isUnderlineColorRGB(): boolean;
  isUnderlineColorPalette(): boolean;
  isUnderlineColorDefault(): boolean;
  getUnderlineStyle(): number;
  getUnderlineVariantOffset(): number;
  isCombined(): number;
  getWidth(): number;
  getChars(): string;
  getCode(): number;
  setFromCharData(p0: CharData): void;
  getAsCharData(): CharData;
  attributesEquals(p0: CellData): boolean;
}
declare class CharData {
  attr: number;
  chars: string;
  width: number;
  code: number;
  constructor(p0: number, p1: string, p2: number, p3: number);
}
declare class BufferService extends Disposable {
  _store: DisposableStore;
  cols: number;
  rows: number;
  buffers: BufferSet;
  isUserScrolling: boolean;
  _onResize: Emitter<IBufferResizeEvent>;
  onResize: (p0: (p0: IBufferResizeEvent) => void) => IDisposable;
  _onScroll: Emitter<number>;
  onScroll: (p0: (p0: number) => void) => IDisposable;
  _cachedBlankLine: BufferLine | null | undefined;
  constructor(p0: OptionsService);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  buffer(): Buffer;
  resize(p0: number, p1: number): void;
  reset(): void;
  scroll(p0: AttributeData, p1?: boolean): void;
  _blankLineFor(p0: Buffer, p1: AttributeData, p2: boolean): BufferLine;
  scrollLines(p0: number, p1?: boolean): void;
}
declare class OptionsService extends Disposable {
  _store: DisposableStore;
  rawOptions: TerminalOptions;
  options: any;
  _onOptionChange: Emitter<string>;
  onOptionChange: (p0: (p0: string) => void) => IDisposable;
  constructor(p0: any);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  onSpecificOptionChange(p0: string, p1: (p0: any) => void): IDisposable;
  onMultipleOptionChange(p0: string[], p1: () => void): IDisposable;
  setOption(p0: string, p1: any): void;
  getOption(p0: string): any;
  _setupOptions(): void;
}
declare class Emitter<T> extends IDisposable {
  _listeners: Listener<T>[];
  _disposed: boolean;
  event: (p0: (p0: T) => void) => IDisposable;
  constructor();
  dispose(): void;
  _subscribe(p0: (p0: T) => void): IDisposable;
  hasListeners(): boolean;
  fire(p0: T): void;
}
declare class Listener<T> {
  fn: (p0: T) => void;
  constructor(p0: (p0: T) => void);
}
declare class TerminalOptions {
  cols: number;
  rows: number;
  showCursorImmediately: boolean;
  cursorBlink: boolean;
  blinkIntervalDuration: number;
  cursorStyle: string;
  cursorWidth: number;
  cursorInactiveStyle: string;
  drawBoldTextInBrightColors: boolean;
  documentOverride: any;
  fastScrollSensitivity: number;
  fontFamily: string;
  fontSize: number;
  fontWeight: any;
  fontWeightBold: any;
  ignoreBracketedPasteMode: boolean;
  lineHeight: number;
  letterSpacing: number;
  linkHandler: any;
  logLevel: string;
  logger: any;
  scrollback: number;
  scrollbar: any;
  scrollOnEraseInDisplay: boolean;
  scrollOnUserInput: boolean;
  scrollSensitivity: number;
  screenReaderMode: boolean;
  smoothScrollDuration: number;
  macOptionIsMeta: boolean;
  macOptionClickForcesSelection: boolean;
  minimumContrastRatio: number;
  mouseEventsRequireAlt: boolean;
  disableStdin: boolean;
  allowProposedApi: boolean;
  allowTransparency: boolean;
  tabStopWidth: number;
  theme: any;
  reflowCursorLine: boolean;
  rescaleOverlappingGlyphs: boolean;
  rightClickSelectsWord: boolean;
  windowOptions: any;
  windowsPty: any;
  wordSeparator: string;
  altClickMovesCursor: boolean;
  convertEol: boolean;
  termName: string;
  quirks: any;
  vtExtensions: any;
  extra: any;
  constructor();
}
declare class DisposableStore extends IDisposable {
  _disposables: IDisposable[];
  _isDisposed: boolean;
  constructor();
  dispose(): void;
  isDisposed(): boolean;
  add(p0: IDisposable): IDisposable;
  clear(): void;
}
declare class Disposable extends IDisposable {
  _store: DisposableStore;
  constructor();
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
}
declare class IBufferResizeEvent {
  cols: number;
  rows: number;
  colsChanged: boolean;
  rowsChanged: boolean;
  constructor(p0: number, p1: number, p2: boolean, p3: boolean);
}
declare class BufferSet extends Disposable {
  _store: DisposableStore;
  _normal: Buffer;
  _alt: Buffer;
  _activeBuffer: Buffer;
  _normalBuffer: MutableDisposable;
  _altBuffer: MutableDisposable;
  _onBufferActivate: Emitter<BufferActivateEvent>;
  onBufferActivate: (p0: (p0: BufferActivateEvent) => void) => IDisposable;
  _optionsService: OptionsService;
  _bufferService: BufferService;
  constructor(p0: OptionsService, p1: BufferService);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  reset(): void;
  alt(): Buffer;
  active(): Buffer;
  normal(): Buffer;
  activateNormalBuffer(): void;
  activateAltBuffer(p0?: AttributeData | null | undefined): void;
  resize(p0: number, p1: number): void;
  setupTabStops(p0?: number | null | undefined): void;
}
declare class BufferActivateEvent {
  activeBuffer: Buffer;
  inactiveBuffer: Buffer;
  constructor(p0: Buffer, p1: Buffer);
}
declare class MutableDisposable extends IDisposable {
  _value: IDisposable | null | undefined;
  _isDisposed: boolean;
  constructor();
  dispose(): void;
  getValue(): IDisposable | null | undefined;
  setValue(p0: IDisposable | null | undefined): void;
  clear(): void;
}
declare class TaskQueue {
  _tasks: (() => boolean)[];
  _idleCallback: any;
  _i: number;
  constructor();
  _requestCallback(): any;
  _cancelCallback(p0: any): void;
  _timeRemaining(): number;
  enqueue(p0: () => boolean): void;
  flush(): void;
  clear(): void;
  _start(): void;
  _process(): void;
}
declare class CircularList<T> extends Disposable {
  _store: DisposableStore;
  _array: (T | null | undefined)[];
  _startIndex: number;
  length: number;
  _maxLength: number;
  onDeleteEmitter: Emitter<IDeleteEvent>;
  onDelete: (p0: (p0: IDeleteEvent) => void) => IDisposable;
  onInsertEmitter: Emitter<IInsertEvent>;
  onInsert: (p0: (p0: IInsertEvent) => void) => IDisposable;
  onTrimEmitter: Emitter<number>;
  onTrim: (p0: (p0: number) => void) => IDisposable;
  constructor(p0: number);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  maxLength(): number;
  setMaxLength(p0: number): void;
  setLength(p0: number): void;
  get(p0: number): T | null | undefined;
  set(p0: number, p1: T | null | undefined): void;
  push(p0: T): void;
  recycle(): T;
  isFull(): boolean;
  pop(): T | null | undefined;
  splice(p0: number, p1: number, ...p2: T[]): void;
  trimStart(p0: number): void;
  shiftElements(p0: number, p1: number, p2: number): void;
  _getCyclicIndex(p0: number): number;
  _read(p0: number): T | null | undefined;
  _write(p0: number, p1: T | null | undefined): void;
}
declare class IInsertEvent {
  index: number;
  amount: number;
  constructor(p0: number, p1: number);
}
declare class IDeleteEvent {
  index: number;
  amount: number;
  constructor(p0: number, p1: number);
}
declare class CoreTerminal extends Disposable {
  _store: DisposableStore;
  _bufferService: BufferService;
  _logService: LogService;
  _charsetService: CharsetService;
  _oscLinkService: OscLinkService;
  mouseStateService: MouseStateService;
  coreService: CoreService;
  unicodeService: UnicodeService;
  optionsService: OptionsService;
  _inputHandler: InputHandler;
  _writeBuffer: WriteBuffer;
  _windowsWrappingHeuristics: MutableDisposable;
  _onBinary: Emitter<string>;
  onBinary: (p0: (p0: string) => void) => IDisposable;
  _onData: Emitter<string>;
  onData: (p0: (p0: string) => void) => IDisposable;
  _onLineFeed: VoidEmitter;
  onLineFeed: (p0: () => void) => IDisposable;
  _onRender: Emitter<IRenderEvent>;
  onRender: (p0: (p0: IRenderEvent) => void) => IDisposable;
  _onResize: Emitter<IBufferResizeEvent>;
  onResize: (p0: (p0: IBufferResizeEvent) => void) => IDisposable;
  _onWriteParsed: VoidEmitter;
  onWriteParsed: (p0: () => void) => IDisposable;
  _onScrollApi: Emitter<number> | null | undefined;
  _onScroll: Emitter<IScrollEvent>;
  constructor(p0: any);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  onScroll(): (p0: (p0: number) => void) => IDisposable;
  cols(): number;
  rows(): number;
  buffers(): BufferSet;
  options(): any;
  setOptions(p0: any): void;
  write(p0: string | Uint8Array, p1?: () => void | null | undefined): void;
  writeSync(p0: string | Uint8Array, p1?: number | null | undefined): void;
  input(p0: string, p1?: boolean): void;
  resize(p0: number, p1: number): void;
  _coreResize(p0: number, p1: number): void;
  scroll(p0: AttributeData, p1?: boolean): void;
  scrollLines(p0: number, p1?: boolean): void;
  scrollPages(p0: number): void;
  scrollToTop(): void;
  scrollToBottom(p0?: boolean): void;
  scrollToLine(p0: number): void;
  registerEscHandler(p0: IFunctionIdentifier, p1: () => boolean | Promise<boolean>): IDisposable;
  registerDcsHandler(p0: IFunctionIdentifier, p1: (p0: string, p1: Params) => boolean | Promise<boolean>): IDisposable;
  registerCsiHandler(p0: IFunctionIdentifier, p1: (p0: Params) => boolean | Promise<boolean>): IDisposable;
  registerOscHandler(p0: number, p1: (p0: string) => boolean | Promise<boolean>): IDisposable;
  registerApcHandler(p0: IFunctionIdentifier, p1: (p0: string) => boolean | Promise<boolean>): IDisposable;
  _setup(): void;
  reset(): void;
  _coreReset(): void;
  _handleWindowsPtyOptionChange(): void;
  _enableWindowsWrappingHeuristics(): void;
}
declare class IFunctionIdentifier {
  prefix: string | null | undefined;
  intermediates: string | null | undefined;
  final: string;
  constructor(p0: string, p1?: string | null | undefined, p2?: string | null | undefined);
}
declare class Params {
  maxLength: number;
  maxSubParamsLength: number;
  params: Int32Array;
  length: number;
  _subParams: Int32Array;
  _subParamsLength: number;
  _subParamsIdx: Uint16Array;
  _rejectDigits: boolean;
  _rejectSubDigits: boolean;
  _digitIsSub: boolean;
  constructor(p0?: number, p1?: number);
  clone(): Params;
  toArray(): any;
  reset(): void;
  resetZdm(): void;
  addParam(p0: number): void;
  addSubParam(p0: number): void;
  hasSubParams(p0: number): boolean;
  getSubParams(p0: number): Int32Array | null | undefined;
  getSubParamsAll(): Map<number, Int32Array>;
  addDigit(p0: number): void;
}
declare class IScrollEvent {
  position: number;
  constructor(p0: number);
}
declare class IRenderEvent {
  start: number;
  end: number;
  constructor(p0: number, p1: number);
}
declare class WriteBuffer extends Disposable {
  _store: DisposableStore;
  _writeBuffer: (string | Uint8Array)[];
  _callbacks: (() => void | null | undefined)[];
  _pendingData: number;
  _bufferOffset: number;
  _isSyncWriting: boolean;
  _syncCalls: number;
  _didUserInput: boolean;
  _innerWriteTimer: TimeoutTimer;
  _onWriteParsed: VoidEmitter;
  onWriteParsed: (p0: () => void) => IDisposable;
  _action: (p0: string | Uint8Array, p1: boolean | null | undefined) => any;
  _nextLastTime: number;
  _nextPromiseResult: boolean;
  _runInnerWrite: () => void;
  constructor(p0: (p0: string | Uint8Array, p1: boolean | null | undefined) => any);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  handleUserInput(): void;
  flushSync(): void;
  writeSync(p0: string | Uint8Array, p1?: number | null | undefined): void;
  write(p0: string | Uint8Array, p1?: () => void | null | undefined): void;
  _scheduleInnerWrite(p0?: number, p1?: boolean): void;
  _innerWrite(p0?: number, p1?: boolean): void;
}
declare class TimeoutTimer extends IDisposable {
  _token: any | null | undefined;
  _isDisposed: boolean;
  constructor();
  dispose(): void;
  cancel(): void;
  cancelAndSet(p0: () => void, p1: number): void;
  setIfNotSet(p0: () => void, p1: number): void;
}
declare class InputHandler extends Disposable {
  _store: DisposableStore;
  _parseBuffer: Uint32Array;
  _stringDecoder: StringToUtf32;
  _utf8Decoder: Utf8ToUtf32;
  _windowTitle: string;
  _iconName: string;
  _dirtyRowTracker: DirtyRowTracker;
  _windowTitleStack: string[];
  _iconNameStack: string[];
  _curAttrData: AttributeData;
  _eraseAttrDataInternal: AttributeData;
  _activeBuffer: Buffer;
  _bufferService: BufferService;
  _charsetService: CharsetService;
  _coreService: CoreService;
  _logService: LogService;
  _optionsService: OptionsService;
  _oscLinkService: OscLinkService;
  _mouseStateService: MouseStateService;
  _unicodeService: UnicodeService;
  _parser: EscapeSequenceParser;
  _onRequestBell: VoidEmitter;
  onRequestBell: (p0: () => void) => IDisposable;
  _onRequestRefreshRows: Emitter<IRefreshRowsEvent | null | undefined>;
  onRequestRefreshRows: (p0: (p0: IRefreshRowsEvent | null | undefined) => void) => IDisposable;
  _onRequestReset: VoidEmitter;
  onRequestReset: (p0: () => void) => IDisposable;
  _onRequestSendFocus: VoidEmitter;
  onRequestSendFocus: (p0: () => void) => IDisposable;
  _onRequestSyncScrollBar: VoidEmitter;
  onRequestSyncScrollBar: (p0: () => void) => IDisposable;
  _onRequestWindowsOptionsReport: Emitter<number>;
  onRequestWindowsOptionsReport: (p0: (p0: number) => void) => IDisposable;
  _onA11yChar: Emitter<string>;
  onA11yChar: (p0: (p0: string) => void) => IDisposable;
  _onA11yTab: Emitter<number>;
  onA11yTab: (p0: (p0: number) => void) => IDisposable;
  _onCursorMove: VoidEmitter;
  onCursorMove: (p0: () => void) => IDisposable;
  _onLineFeed: VoidEmitter;
  onLineFeed: (p0: () => void) => IDisposable;
  _onScroll: Emitter<number>;
  onScroll: (p0: (p0: number) => void) => IDisposable;
  _onTitleChange: Emitter<string>;
  onTitleChange: (p0: (p0: string) => void) => IDisposable;
  _onColor: Emitter<IColorRequest[]>;
  onColor: (p0: (p0: IColorRequest[]) => void) => IDisposable;
  _onRequestColorSchemeQuery: VoidEmitter;
  onRequestColorSchemeQuery: (p0: () => void) => IDisposable;
  _parseStack: IParseStack;
  _specialColors: number[];
  constructor(p0: BufferService, p1: CharsetService, p2: CoreService, p3: LogService, p4: OptionsService, p5: OscLinkService, p6: MouseStateService, p7: UnicodeService, p8?: EscapeSequenceParser | null | undefined);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  getAttrData(): AttributeData;
  _preserveStack(p0: number, p1: number, p2: number, p3: number): void;
  _logSlowResolvingAsync(p0: any): void;
  _getCurrentLinkId(): number;
  parse(p0: string | Uint8Array, p1?: boolean | null | undefined): any;
  print(p0: Uint32Array, p1: number, p2: number): void;
  registerCsiHandler(p0: IFunctionIdentifier, p1: (p0: Params) => boolean | Promise<boolean>): IDisposable;
  registerDcsHandler(p0: IFunctionIdentifier, p1: (p0: string, p1: Params) => boolean | Promise<boolean>): IDisposable;
  registerEscHandler(p0: IFunctionIdentifier, p1: () => boolean | Promise<boolean>): IDisposable;
  registerOscHandler(p0: number, p1: (p0: string) => boolean | Promise<boolean>): IDisposable;
  registerApcHandler(p0: IFunctionIdentifier, p1: (p0: string) => boolean | Promise<boolean>): IDisposable;
  bell(): boolean;
  lineFeed(): boolean;
  carriageReturn(): boolean;
  backspace(): boolean;
  _isWrappedAt(p0: number): boolean;
  tab(): boolean;
  shiftOut(): boolean;
  shiftIn(): boolean;
  _restrictCursor(p0?: number | null | undefined): void;
  _setCursor(p0: number, p1: number): void;
  _moveCursor(p0: number, p1: number): void;
  _p1(p0: Params, p1: number): number;
  cursorUp(p0: Params): boolean;
  cursorDown(p0: Params): boolean;
  cursorForward(p0: Params): boolean;
  cursorBackward(p0: Params): boolean;
  cursorNextLine(p0: Params): boolean;
  cursorPrecedingLine(p0: Params): boolean;
  cursorCharAbsolute(p0: Params): boolean;
  cursorPosition(p0: Params): boolean;
  charPosAbsolute(p0: Params): boolean;
  hPositionRelative(p0: Params): boolean;
  linePosAbsolute(p0: Params): boolean;
  vPositionRelative(p0: Params): boolean;
  hVPosition(p0: Params): boolean;
  tabClear(p0: Params): boolean;
  cursorForwardTab(p0: Params): boolean;
  cursorBackwardTab(p0: Params): boolean;
  selectProtected(p0: Params): boolean;
  _eraseInBufferLine(p0: number, p1: number, p2: number, p3?: boolean, p4?: boolean): void;
  _resetBufferLine(p0: number, p1?: boolean): void;
  eraseInDisplay(p0: Params, p1?: boolean): boolean;
  eraseInLine(p0: Params, p1?: boolean): boolean;
  insertLines(p0: Params): boolean;
  deleteLines(p0: Params): boolean;
  insertChars(p0: Params): boolean;
  deleteChars(p0: Params): boolean;
  scrollUp(p0: Params): boolean;
  scrollDown(p0: Params): boolean;
  scrollLeft(p0: Params): boolean;
  scrollRight(p0: Params): boolean;
  insertColumns(p0: Params): boolean;
  deleteColumns(p0: Params): boolean;
  eraseChars(p0: Params): boolean;
  repeatPrecedingCharacter(p0: Params): boolean;
  sendDeviceAttributesPrimary(p0: Params): boolean;
  sendDeviceAttributesSecondary(p0: Params): boolean;
  sendXtVersion(p0: Params): boolean;
  _is(p0: string): boolean;
  setMode(p0: Params): boolean;
  _activateAlt(): void;
  setModePrivate(p0: Params): boolean;
  resetMode(p0: Params): boolean;
  resetModePrivate(p0: Params): boolean;
  requestMode(p0: Params, p1: boolean): boolean;
  _updateAttrColor(p0: number, p1: number, p2: number, p3: number, p4: number): number;
  _extractColor(p0: Params, p1: number, p2: AttributeData): number;
  _processUnderline(p0: number, p1: AttributeData): void;
  _processSGR0(p0: AttributeData): void;
  charAttributes(p0: Params): boolean;
  deviceStatus(p0: Params): boolean;
  deviceStatusPrivate(p0: Params): boolean;
  softReset(p0: Params): boolean;
  setCursorStyle(p0: Params): boolean;
  setScrollRegion(p0: Params): boolean;
  windowOptions(p0: Params): boolean;
  saveCursor(p0?: Params | null | undefined): boolean;
  restoreCursor(p0?: Params | null | undefined): boolean;
  setTitle(p0: string): boolean;
  setIconName(p0: string): boolean;
  setOrReportIndexedColor(p0: string): boolean;
  setHyperlink(p0: string): boolean;
  _createHyperlink(p0: string, p1: string): boolean;
  _finishHyperlink(): boolean;
  _setOrReportSpecialColor(p0: string, p1: number): boolean;
  setOrReportFgColor(p0: string): boolean;
  setOrReportBgColor(p0: string): boolean;
  setOrReportCursorColor(p0: string): boolean;
  restoreIndexedColor(p0: string): boolean;
  restoreFgColor(p0: string): boolean;
  restoreBgColor(p0: string): boolean;
  restoreCursorColor(p0: string): boolean;
  nextLine(): boolean;
  keypadApplicationMode(): boolean;
  keypadNumericMode(): boolean;
  selectDefaultCharset(): boolean;
  selectCharset(p0: string): boolean;
  index(): boolean;
  tabSet(): boolean;
  reverseIndex(): boolean;
  fullReset(): boolean;
  reset(): void;
  _eraseAttrData(): AttributeData;
  setgLevel(p0: number): boolean;
  screenAlignmentPattern(): boolean;
  requestStatusString(p0: string, p1: Params): boolean;
  markRangeDirty(p0: number, p1: number): void;
  kittyKeyboardSet(p0: Params): boolean;
  kittyKeyboardQuery(p0: Params): boolean;
  kittyKeyboardPush(p0: Params): boolean;
  kittyKeyboardPop(p0: Params): boolean;
}
declare class EscapeSequenceParser extends Disposable {
  _store: DisposableStore;
  initialState: number;
  currentState: number;
  precedingJoinState: number;
  _params: Params;
  _collect: number;
  _printHandler: (p0: Uint32Array, p1: number, p2: number) => void;
  _executeHandlers: Map<number, () => boolean>;
  _executeHandlersArr: (() => boolean | null | undefined)[];
  _csiHandlers: Map<number, ((p0: Params) => boolean | Promise<boolean>)[]>;
  _escHandlers: Map<number, (() => boolean | Promise<boolean>)[]>;
  _oscParser: OscParser;
  _dcsParser: DcsParser;
  _apcParser: ApcParser;
  _errorHandler: (p0: IParsingState) => IParsingState;
  _printHandlerFb: (p0: Uint32Array, p1: number, p2: number) => void;
  _executeHandlerFb: (p0: number) => void;
  _csiHandlerFb: (p0: number, p1: Params) => void;
  _escHandlerFb: (p0: number) => void;
  _errorHandlerFb: (p0: IParsingState) => IParsingState;
  _parseStack: IParserStackState;
  _transitions: TransitionTable;
  constructor(p0?: TransitionTable);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  _identifier(p0: IFunctionIdentifier, p1?: number, p2?: number): number;
  identifier(p0: IFunctionIdentifier): number;
  identToString(p0: number): string;
  setPrintHandler(p0: (p0: Uint32Array, p1: number, p2: number) => void): void;
  clearPrintHandler(): void;
  registerEscHandler(p0: IFunctionIdentifier, p1: () => boolean | Promise<boolean>): IDisposable;
  clearEscHandler(p0: IFunctionIdentifier): void;
  setEscHandlerFallback(p0: (p0: number) => void): void;
  setExecuteHandler(p0: string, p1: () => boolean): void;
  clearExecuteHandler(p0: string): void;
  setExecuteHandlerFallback(p0: (p0: number) => void): void;
  registerCsiHandler(p0: IFunctionIdentifier, p1: (p0: Params) => boolean | Promise<boolean>): IDisposable;
  clearCsiHandler(p0: IFunctionIdentifier): void;
  setCsiHandlerFallback(p0: (p0: number, p1: Params) => void): void;
  registerDcsHandler(p0: IFunctionIdentifier, p1: IDcsHandler): IDisposable;
  clearDcsHandler(p0: IFunctionIdentifier): void;
  setDcsHandlerFallback(p0: (p0: number, p1: string, p2: Params | string | boolean | null) => void): void;
  registerOscHandler(p0: number, p1: IOscHandler): IDisposable;
  clearOscHandler(p0: number): void;
  setOscHandlerFallback(p0: (p0: number, p1: string, p2: string | boolean | null) => void): void;
  registerApcHandler(p0: IFunctionIdentifier, p1: IApcHandler): IDisposable;
  clearApcHandler(p0: IFunctionIdentifier): void;
  setApcHandlerFallback(p0: (p0: number, p1: string, p2: string | boolean | null) => void): void;
  setErrorHandler(p0: (p0: IParsingState) => IParsingState): void;
  clearErrorHandler(): void;
  reset(): void;
  _preserveStack(p0: number, p1: ((p0: Params) => boolean | Promise<boolean>)[], p2: (() => boolean | Promise<boolean>)[], p3: number, p4: number, p5: number): void;
  parse(p0: Uint32Array, p1: number, p2?: boolean | null | undefined): Promise<boolean> | null | undefined;
}
declare class IParsingState {
  position: number;
  code: number;
  currentState: number;
  collect: number;
  params: Params;
  abort: boolean;
  constructor(p0: number, p1: number, p2: number, p3: number, p4: Params, p5: boolean);
}
declare class IApcHandler {
  start(): void;
  put(p0: Uint32Array, p1: number, p2: number): void;
  end(p0: boolean): boolean | Promise<boolean>;
}
declare class IOscHandler {
  start(): void;
  put(p0: Uint32Array, p1: number, p2: number): void;
  end(p0: boolean): boolean | Promise<boolean>;
}
declare class IDcsHandler {
  hook(p0: Params): void;
  put(p0: Uint32Array, p1: number, p2: number): void;
  unhook(p0: boolean): boolean | Promise<boolean>;
}
declare class TransitionTable {
  table: Uint16Array;
  constructor(p0: number);
  setDefault(p0: number, p1: number): void;
  add(p0: number, p1: number, p2: number, p3: number): void;
  addMany(p0: number[], p1: number, p2: number, p3: number): void;
}
declare class IParserStackState {
  state: number;
  csiHandlers: ((p0: Params) => boolean | Promise<boolean>)[];
  escHandlers: (() => boolean | Promise<boolean>)[];
  handlerPos: number;
  transition: number;
  chunkPos: number;
  constructor();
}
declare class ApcParser extends IDisposable {
  _handlers: Map<number, IApcHandler[]>;
  _active: IApcHandler[];
  _ident: number;
  _handlerFb: (p0: number, p1: string, p2: string | boolean | null) => void;
  _stack: ISubParserStackState;
  constructor();
  dispose(): void;
  registerHandler(p0: number, p1: IApcHandler): IDisposable;
  clearHandler(p0: number): void;
  setHandlerFallback(p0: (p0: number, p1: string, p2: string | boolean | null) => void): void;
  reset(): void;
  start(p0: number): void;
  put(p0: Uint32Array, p1: number, p2: number): void;
  end(p0: boolean, p1?: boolean): Promise<boolean> | null | undefined;
}
declare class ISubParserStackState {
  paused: boolean;
  loopPosition: number;
  fallThrough: boolean;
  constructor();
}
declare class DcsParser extends IDisposable {
  _handlers: Map<number, IDcsHandler[]>;
  _active: IDcsHandler[];
  _ident: number;
  _handlerFb: (p0: number, p1: string, p2: Params | string | boolean | null) => void;
  _stack: ISubParserStackState;
  constructor();
  dispose(): void;
  registerHandler(p0: number, p1: IDcsHandler): IDisposable;
  clearHandler(p0: number): void;
  setHandlerFallback(p0: (p0: number, p1: string, p2: Params | string | boolean | null) => void): void;
  reset(): void;
  hook(p0: number, p1: Params): void;
  put(p0: Uint32Array, p1: number, p2: number): void;
  unhook(p0: boolean, p1?: boolean): Promise<boolean> | null | undefined;
}
declare class OscParser extends IDisposable {
  _state: number;
  _active: IOscHandler[];
  _id: number;
  _handlers: Map<number, IOscHandler[]>;
  _handlerFb: (p0: number, p1: string, p2: string | boolean | null) => void;
  _stack: ISubParserStackState;
  constructor();
  dispose(): void;
  registerHandler(p0: number, p1: IOscHandler): IDisposable;
  clearHandler(p0: number): void;
  setHandlerFallback(p0: (p0: number, p1: string, p2: string | boolean | null) => void): void;
  reset(): void;
  _start(): void;
  _put(p0: Uint32Array, p1: number, p2: number): void;
  start(): void;
  put(p0: Uint32Array, p1: number, p2: number): void;
  end(p0: boolean, p1?: boolean): Promise<boolean> | null | undefined;
}
declare class UnicodeService extends IDisposable {
  _providers: Map<string, IUnicodeVersionProvider>;
  _versions: string[];
  _active: string;
  _activeProvider: IUnicodeVersionProvider | null | undefined;
  _activeBmpWidths: Uint8Array | null | undefined;
  _onChange: Emitter<string>;
  onChange: (p0: (p0: string) => void) => IDisposable;
  constructor();
  dispose(): void;
  versions(): string[];
  activeVersion(): string;
  setActiveVersion(p0: string): void;
  register(p0: IUnicodeVersionProvider): void;
  wcwidth(p0: number): number;
  getStringCellWidth(p0: string): number;
  charProperties(p0: number, p1: number): number;
}
declare class IUnicodeVersionProvider {
  bmpWidths: Uint8Array | null | undefined;
  version(): string;
  wcwidth(p0: number): number;
  charProperties(p0: number, p1: number): number;
}
declare class MouseStateService extends Disposable {
  _store: DisposableStore;
  _protocols: Map<string, ICoreMouseProtocol>;
  _encodings: Map<string, (p0: ICoreMouseEvent) => string>;
  _activeProtocol: string;
  _activeEncoding: string;
  _activeProtocolObj: ICoreMouseProtocol | null | undefined;
  _activeEncodingFn: (p0: ICoreMouseEvent) => string | null | undefined;
  _encodingKind: MouseEncodingKind;
  _customWheelEventHandler: (p0: any) => boolean | null | undefined;
  _onProtocolChange: Emitter<number>;
  onProtocolChange: (p0: (p0: number) => void) => IDisposable;
  constructor();
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  addProtocol(p0: string, p1: ICoreMouseProtocol): void;
  addEncoding(p0: string, p1: (p0: ICoreMouseEvent) => string): void;
  activeProtocol(): string;
  areMouseEventsActive(): boolean;
  setActiveProtocol(p0: string): void;
  activeEncoding(): string;
  setActiveEncoding(p0: string): void;
  reset(): void;
  setCustomWheelEventHandler(p0: (p0: any) => boolean | null | undefined): void;
  allowCustomWheelEvent(p0: any): boolean;
  restrictMouseEvent(p0: ICoreMouseEvent): boolean;
  encodeMouseEvent(p0: ICoreMouseEvent): string;
  isDefaultEncoding(): boolean;
  isPixelEncoding(): boolean;
  _protocol(): ICoreMouseProtocol;
}
declare class ICoreMouseProtocol {
  events: number;
  restrict: (p0: ICoreMouseEvent) => boolean;
  constructor(p0: number, p1: (p0: ICoreMouseEvent) => boolean);
}
declare class ICoreMouseEvent {
  col: number;
  row: number;
  x: number;
  y: number;
  button: number;
  action: number;
  ctrl: boolean;
  alt: boolean;
  shift: boolean;
  constructor(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6?: boolean, p7?: boolean, p8?: boolean);
}
declare enum MouseEncodingKind {
  Default = 0,
  Sgr = 1,
  SgrPixels = 2,
  Custom = 3,
}
declare class OscLinkService {
  _nextId: number;
  _entriesWithId: Map<string, OscLinkEntry>;
  _dataByLinkId: Map<number, OscLinkEntry>;
  _bufferService: BufferService;
  constructor(p0: BufferService);
  registerLink(p0: IOscLinkData): number;
  addLineToLink(p0: number, p1: number): void;
  getLinkData(p0: number): IOscLinkData | null | undefined;
  _getEntryIdKey(p0: IOscLinkData): string;
  _removeMarkerFromLink(p0: OscLinkEntry, p1: Marker): void;
}
declare class OscLinkEntry {
  data: IOscLinkData;
  id: number;
  lines: Marker[];
  key: string;
  constructor(p0: IOscLinkData, p1: number, p2: Marker[], p3: string);
}
declare class IOscLinkData {
  id: string | null | undefined;
  uri: string;
  constructor(p0: string | null | undefined, p1: string);
}
declare class LogService extends Disposable {
  _store: DisposableStore;
  _optionsService: OptionsService;
  _logLevel: number;
  constructor(p0: OptionsService);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  logLevel(): number;
  _updateLogLevel(): void;
  _evalLazyOptionalParams(p0: any[]): void;
  _log(p0: string, p1: string, p2: string, p3: any[]): void;
  trace(p0: string, ...p1: any[]): void;
  debug(p0: string, ...p1: any[]): void;
  info(p0: string, ...p1: any[]): void;
  warn(p0: string, ...p1: any[]): void;
  error(p0: string, ...p1: any[]): void;
}
declare class CoreService extends Disposable {
  _store: DisposableStore;
  isCursorInitialized: boolean;
  isCursorHidden: boolean;
  modes: IModes;
  decPrivateModes: IDecPrivateModes;
  kittyKeyboard: IKittyKeyboardState;
  _onData: Emitter<string>;
  onData: (p0: (p0: string) => void) => IDisposable;
  _onUserInput: VoidEmitter;
  onUserInput: (p0: () => void) => IDisposable;
  _onBinary: Emitter<string>;
  onBinary: (p0: (p0: string) => void) => IDisposable;
  _onRequestScrollToBottom: VoidEmitter;
  onRequestScrollToBottom: (p0: () => void) => IDisposable;
  _bufferService: BufferService;
  _logService: LogService;
  _optionsService: OptionsService;
  constructor(p0: BufferService, p1: LogService, p2: OptionsService);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  reset(): void;
  triggerDataEvent(p0: string, p1?: boolean): void;
  triggerBinaryEvent(p0: string): void;
}
declare class IKittyKeyboardState {
  flags: number;
  mainFlags: number;
  altFlags: number;
  mainStack: number[];
  altStack: number[];
}
declare class IDecPrivateModes {
  applicationCursorKeys: boolean;
  applicationKeypad: boolean;
  bracketedPasteMode: boolean;
  colorSchemeUpdates: boolean;
  cursorBlink: boolean | null | undefined;
  cursorStyle: string | null | undefined;
  origin: boolean;
  reverseWraparound: boolean;
  sendFocus: boolean;
  synchronizedOutput: boolean;
  win32InputMode: boolean;
  wraparound: boolean;
}
declare class IModes {
  insertMode: boolean;
}
declare class CharsetService {
  charset: Int32Array | null | undefined;
  glevel: number;
  _charsets: (Int32Array | null | undefined)[];
  charsets(): (Int32Array | null | undefined)[];
  reset(): void;
  setgLevel(p0: number): void;
  setgCharset(p0: number, p1: Int32Array | null | undefined): void;
  _get(p0: number): Int32Array | null | undefined;
}
declare class IParseStack {
  paused: boolean;
  cursorStartX: number;
  cursorStartY: number;
  decodedLength: number;
  position: number;
}
declare class IColorRequest {
  type: number;
  index: number | null | undefined;
  color: number[] | null | undefined;
  constructor(p0: number, p1?: number | null | undefined, p2?: number[] | null | undefined);
}
declare class IRefreshRowsEvent {
  start: number;
  end: number;
  constructor(p0: number, p1: number);
}
declare class DirtyRowTracker {
  start: number;
  end: number;
  _bufferService: BufferService;
  constructor(p0: BufferService);
  clearRange(): void;
  markDirty(p0: number): void;
  markRangeDirty(p0: number, p1: number): void;
  markAllDirty(): void;
}
declare class Utf8ToUtf32 {
  interim: Uint8Array;
  constructor();
  clear(): void;
  decode(p0: Uint8Array, p1: Uint32Array): number;
}
declare class StringToUtf32 {
  _interim: number;
  constructor();
  clear(): void;
  decode(p0: string, p1: Uint32Array): number;
}
declare class ParserApi {
  _core: CoreTerminal;
  constructor(p0: CoreTerminal);
  registerCsiHandler(p0: any, p1: any): any;
  addCsiHandler(p0: any, p1: any): any;
  registerDcsHandler(p0: any, p1: any): any;
  addDcsHandler(p0: any, p1: any): any;
  registerEscHandler(p0: any, p1: any): any;
  addEscHandler(p0: any, p1: any): any;
  registerOscHandler(p0: number, p1: any): any;
  addOscHandler(p0: number, p1: any): any;
  registerApcHandler(p0: any, p1: any): any;
}
declare class AddonManager extends IDisposable {
  _addons: ILoadedAddon[];
  constructor();
  dispose(): void;
  loadAddon(p0: any, p1: any): void;
  _wrappedAddonDispose(p0: ILoadedAddon): void;
}
declare class ILoadedAddon {
  instance: any;
  dispose: any;
  isDisposed: boolean;
  constructor(p0: any, p1: any);
}
declare class BrowserTerminal extends CoreTerminal {
  _store: DisposableStore;
  _bufferService: BufferService;
  _logService: LogService;
  _charsetService: CharsetService;
  _oscLinkService: OscLinkService;
  mouseStateService: MouseStateService;
  coreService: CoreService;
  unicodeService: UnicodeService;
  optionsService: OptionsService;
  _inputHandler: InputHandler;
  _writeBuffer: WriteBuffer;
  _windowsWrappingHeuristics: MutableDisposable;
  _onBinary: Emitter<string>;
  onBinary: (p0: (p0: string) => void) => IDisposable;
  _onData: Emitter<string>;
  onData: (p0: (p0: string) => void) => IDisposable;
  _onLineFeed: VoidEmitter;
  onLineFeed: (p0: () => void) => IDisposable;
  _onRender: Emitter<IRenderEvent>;
  onRender: (p0: (p0: IRenderEvent) => void) => IDisposable;
  _onResize: Emitter<IBufferResizeEvent>;
  onResize: (p0: (p0: IBufferResizeEvent) => void) => IDisposable;
  _onWriteParsed: VoidEmitter;
  onWriteParsed: (p0: () => void) => IDisposable;
  _onScrollApi: Emitter<number> | null | undefined;
  _onScroll: Emitter<IScrollEvent>;
  _onBell: VoidEmitter;
  onBell: (p0: () => void) => IDisposable;
  _onCursorMove: VoidEmitter;
  onCursorMove: (p0: () => void) => IDisposable;
  _onTitleChange: Emitter<string>;
  onTitleChange: (p0: (p0: string) => void) => IDisposable;
  _onKey: Emitter<IKeyEvent>;
  onKey: (p0: (p0: IKeyEvent) => void) => IDisposable;
  _onSelectionChange: VoidEmitter;
  onSelectionChange: (p0: () => void) => IDisposable;
  _onA11yCharEmitter: Emitter<string>;
  onA11yChar: (p0: (p0: string) => void) => IDisposable;
  _onA11yTabEmitter: Emitter<number>;
  onA11yTab: (p0: (p0: number) => void) => IDisposable;
  _palette: TerminalPalette;
  _selection: SelectionModel;
  _renderer: CanvasRenderer | null | undefined;
  element: DomElement | null | undefined;
  _viewportEl: DomElement | null | undefined;
  _scrollableEl: DomElement | null | undefined;
  _screenEl: DomElement | null | undefined;
  _helpersEl: DomElement | null | undefined;
  textarea: DomTextArea | null | undefined;
  _compositionView: DomElement | null | undefined;
  _scrollbarEl: DomElement | null | undefined;
  _sliderEl: DomElement | null | undefined;
  _focused: boolean;
  _isComposing: boolean;
  _draggingSelection: boolean;
  _mouseDownInTerm: boolean;
  _draggingScrollbar: boolean;
  _wheelAccumY: number;
  _customKeyEventHandler: any | null | undefined;
  constructor(p0: any);
  dispose(): void;
  _register(p0: IDisposable): IDisposable;
  onScroll(): (p0: (p0: number) => void) => IDisposable;
  cols(): number;
  rows(): number;
  buffers(): BufferSet;
  options(): any;
  setOptions(p0: any): void;
  write(p0: string | Uint8Array, p1?: () => void | null | undefined): void;
  writeSync(p0: string | Uint8Array, p1?: number | null | undefined): void;
  input(p0: string, p1?: boolean): void;
  resize(p0: number, p1: number): void;
  _coreResize(p0: number, p1: number): void;
  scroll(p0: AttributeData, p1?: boolean): void;
  scrollLines(p0: number, p1?: boolean): void;
  scrollPages(p0: number): void;
  scrollToTop(): void;
  scrollToBottom(p0?: boolean): void;
  scrollToLine(p0: number): void;
  registerEscHandler(p0: IFunctionIdentifier, p1: () => boolean | Promise<boolean>): IDisposable;
  registerDcsHandler(p0: IFunctionIdentifier, p1: (p0: string, p1: Params) => boolean | Promise<boolean>): IDisposable;
  registerCsiHandler(p0: IFunctionIdentifier, p1: (p0: Params) => boolean | Promise<boolean>): IDisposable;
  registerOscHandler(p0: number, p1: (p0: string) => boolean | Promise<boolean>): IDisposable;
  registerApcHandler(p0: IFunctionIdentifier, p1: (p0: string) => boolean | Promise<boolean>): IDisposable;
  _setup(): void;
  reset(): void;
  _coreReset(): void;
  _handleWindowsPtyOptionChange(): void;
  _enableWindowsWrappingHeuristics(): void;
  buffer(): Buffer;
  markers(): Marker[];
  registerMarker(p0: number): Marker;
  bell(): void;
  paste(p0: string): void;
  open(p0: DomElement): void;
  _applyThemeToDom(): void;
  _syncHelperTextareaGeometry(): void;
  _attachDomEvents(p0: DomElement, p1: DomTextArea, p2: DomElement): void;
  _renderFrame(): void;
  _markRowsDirty(p0: number, p1: number): void;
  _markAllDirty(): void;
  _markCursorDirty(): void;
  _isBlinkEnabled(): boolean;
  _handleFocus(): void;
  _handleBlur(): void;
  focus(): void;
  blur(): void;
  _handleKeyDown(p0: DomKeyboardEvent): void;
  _handleInput(p0: DomEvent): void;
  _handleCompositionStart(p0: DomEvent): void;
  _handleCompositionUpdate(p0: DomEvent): void;
  _handleCompositionEnd(p0: DomEvent): void;
  _handlePaste(p0: DomEvent): void;
  _handleCopy(p0: DomEvent): void;
  _colFromClientX(p0: number): number;
  _rowFromClientY(p0: number): number;
  _shouldReportMouse(p0: DomMouseEvent): boolean;
  _mouseButton(p0: number): number;
  _sendMouseEvent(p0: DomMouseEvent, p1: number, p2: number): boolean;
  _handleMouseDown(p0: DomMouseEvent): void;
  _handleWindowMouseMove(p0: DomMouseEvent): void;
  _handleWindowMouseUp(p0: DomMouseEvent): void;
  _handleScrollbarMouseDown(p0: DomMouseEvent): void;
  _scrollToScrollbarClientY(p0: number): void;
  _handleWheel(p0: DomWheelEvent): void;
  hasSelection(): boolean;
  getSelection(): string;
  getSelectionPosition(): any;
  clearSelection(): void;
  select(p0: number, p1: number, p2: number): void;
  selectAll(): void;
  selectLines(p0: number, p1: number): void;
  setTheme(p0: any): void;
  setOption(p0: string, p1: any): void;
  getOption(p0: string): any;
  _onOptionChanged(p0: string): void;
  _handleColorRequests(p0: IColorRequest[]): void;
  fit(p0: number, p1: number): any;
  refresh(p0: number, p1: number): void;
  clear(): void;
  attachCustomKeyEventHandler(p0: any): void;
  attachCustomWheelEventHandler(p0: any): void;
}
declare class DomWheelEvent extends DomMouseEvent {
  type: string;
  target: any;
  defaultPrevented: boolean;
  clientX: number;
  clientY: number;
  button: number;
  buttons: number;
  detail: number;
  shiftKey: boolean;
  altKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  deltaX: number;
  deltaY: number;
  deltaMode: number;
  preventDefault(): void;
  stopPropagation(): void;
}
declare class DomMouseEvent extends DomEvent {
  type: string;
  target: any;
  defaultPrevented: boolean;
  clientX: number;
  clientY: number;
  button: number;
  buttons: number;
  detail: number;
  shiftKey: boolean;
  altKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  preventDefault(): void;
  stopPropagation(): void;
}
declare class DomEvent {
  type: string;
  target: any;
  defaultPrevented: boolean;
  preventDefault(): void;
  stopPropagation(): void;
}
declare class DomKeyboardEvent extends DomEvent {
  type: string;
  target: any;
  defaultPrevented: boolean;
  key: string;
  code: string;
  keyCode: number;
  shiftKey: boolean;
  altKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  repeat: boolean;
  isComposing: boolean;
  preventDefault(): void;
  stopPropagation(): void;
}
declare class DomElement {
  className: string;
  textContent: string;
  innerHTML: string;
  tabIndex: number;
  clientWidth: number;
  clientHeight: number;
  offsetWidth: number;
  offsetHeight: number;
  isConnected: boolean;
  style: DomStyle;
  classList: DomClassList;
  parentElement: DomElement | null | undefined;
  appendChild(p0: DomElement): DomElement;
  remove(): void;
  setAttribute(p0: string, p1: string): void;
  removeAttribute(p0: string): void;
  focus(p0: any): void;
  blur(): void;
  getBoundingClientRect(): DomRect;
  addEventListener(p0: string, p1: (p0: DomEvent) => void, p2?: boolean): void;
  removeEventListener(p0: string, p1: (p0: DomEvent) => void, p2?: boolean): void;
}
declare class DomRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}
declare class DomClassList {
  add(p0: string): void;
  remove(p0: string): void;
  toggle(p0: string, p1: boolean): boolean;
  contains(p0: string): boolean;
}
declare class DomStyle {
  cssText: string;
  width: string;
  height: string;
  left: string;
  top: string;
  right: string;
  bottom: string;
  position: string;
  display: string;
  backgroundColor: string;
  color: string;
  fontFamily: string;
  fontSize: string;
  lineHeight: string;
  transform: string;
  opacity: string;
  zIndex: string;
  setProperty(p0: string, p1: string): void;
  getPropertyValue(p0: string): string;
}
declare class DomTextArea extends DomElement {
  className: string;
  textContent: string;
  innerHTML: string;
  tabIndex: number;
  clientWidth: number;
  clientHeight: number;
  offsetWidth: number;
  offsetHeight: number;
  isConnected: boolean;
  style: DomStyle;
  classList: DomClassList;
  parentElement: DomElement | null | undefined;
  value: string;
  appendChild(p0: DomElement): DomElement;
  remove(): void;
  setAttribute(p0: string, p1: string): void;
  removeAttribute(p0: string): void;
  focus(p0: any): void;
  blur(): void;
  getBoundingClientRect(): DomRect;
  addEventListener(p0: string, p1: (p0: DomEvent) => void, p2?: boolean): void;
  removeEventListener(p0: string, p1: (p0: DomEvent) => void, p2?: boolean): void;
  select(): void;
}
declare class CanvasRenderer {
  canvas: DomCanvas;
  linkCanvas: DomCanvas;
  ctx: DomCtx2D;
  screenEl: DomElement;
  scrollbarEl: DomElement;
  sliderEl: DomElement;
  cellWidth: number;
  cellHeight: number;
  baselineOffset: number;
  dpr: number;
  cssWidth: number;
  cssHeight: number;
  cols: number;
  rows: number;
  _fontNormal: string;
  _fontBold: string;
  _fontItalic: string;
  _fontBoldItalic: string;
  _dirtyRows: Uint8Array;
  _allDirty: boolean;
  _rafId: number;
  _disposed: boolean;
  focused: boolean;
  _cursorBlinkVisible: boolean;
  _blinkTimer: any | null | undefined;
  _lastCursorRow: number;
  _lastCursorCol: number;
  _cell: CellData;
  _flushCallback: () => void;
  constructor(p0: DomCanvas, p1: DomCanvas, p2: DomElement, p3: DomElement, p4: DomElement);
  setFlushCallback(p0: () => void): void;
  dispose(): void;
  updateFont(p0: TerminalOptions): void;
  resize(p0: number, p1: number): void;
  markRowsDirty(p0: number, p1: number): void;
  markAllDirty(): void;
  scheduleRender(): void;
  setFocused(p0: boolean, p1: boolean, p2: number): void;
  resetBlink(p0: boolean, p1: number): void;
  _stopBlinkTimer(): void;
  _updateBlinkTimer(p0: boolean, p1: number): void;
  updateScrollbar(p0: Buffer, p1: TerminalPalette): void;
  render(p0: Buffer, p1: CoreService, p2: TerminalOptions, p3: TerminalPalette, p4: SelectionModel): void;
  _resolveFg(p0: CellData, p1: TerminalPalette, p2: boolean): string;
  _resolveBg(p0: CellData, p1: TerminalPalette): string;
  _resolveUnderlineColor(p0: CellData, p1: string, p2: TerminalPalette): string;
  _renderRow(p0: number, p1: Buffer, p2: TerminalOptions, p3: TerminalPalette, p4: SelectionModel, p5: boolean, p6: number, p7: CursorStyleKind, p8: CursorInactiveKind): void;
  _drawUnderline(p0: DomCtx2D, p1: number, p2: string, p3: number, p4: number, p5: number, p6: number): void;
  _renderCursor(p0: BufferLine | null | undefined, p1: number, p2: number, p3: TerminalOptions, p4: TerminalPalette, p5: CursorStyleKind, p6: CursorInactiveKind): void;
  _drawCursorGlyph(p0: DomCtx2D, p1: string, p2: boolean, p3: boolean, p4: number, p5: number, p6: string): void;
}
declare class DomCtx2D {
  fillStyle: string;
  strokeStyle: string;
  font: string;
  textBaseline: string;
  textAlign: string;
  globalAlpha: number;
  lineWidth: number;
  setTransform(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
  save(): void;
  restore(): void;
  clearRect(p0: number, p1: number, p2: number, p3: number): void;
  fillRect(p0: number, p1: number, p2: number, p3: number): void;
  strokeRect(p0: number, p1: number, p2: number, p3: number): void;
  fillText(p0: string, p1: number, p2: number): void;
  beginPath(): void;
  moveTo(p0: number, p1: number): void;
  lineTo(p0: number, p1: number): void;
  bezierCurveTo(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
  stroke(): void;
  setLineDash(p0: any): void;
  rect(p0: number, p1: number, p2: number, p3: number): void;
  clip(): void;
  measureText(p0: string): DomTextMetrics;
}
declare class DomTextMetrics {
  width: number;
  fontBoundingBoxAscent: any;
  fontBoundingBoxDescent: any;
  actualBoundingBoxAscent: any;
  actualBoundingBoxDescent: any;
}
declare enum CursorInactiveKind {
  Outline = 0,
  Block = 1,
  Bar = 2,
  Underline = 3,
  None = 4,
}
declare enum CursorStyleKind {
  Block = 0,
  Underline = 1,
  Bar = 2,
}
declare class TerminalPalette {
  background: string;
  foreground: string;
  cursor: string;
  cursorAccent: string;
  selectionBackground: string;
  selectionInactiveBackground: string;
  selectionForeground: string;
  scrollbarSliderBackground: string;
  ansi: string[];
  _baseAnsi: string[];
  _baseBackground: string;
  _baseForeground: string;
  _baseCursor: string;
  constructor(p0: any);
  _initDefaultPalette(): void;
  applyTheme(p0: any): void;
  colorAt(p0: number): string;
  setDynamicColor(p0: number, p1: number, p2: number, p3: number): void;
  restoreDynamicColor(p0: number | null | undefined): void;
}
declare class SelectionModel {
  active: boolean;
  mode: SelectionMode;
  anchor: SelPos;
  extent: SelPos;
  startCol: number;
  startRow: number;
  endCol: number;
  endRow: number;
  _onSelectionChange: VoidEmitter;
  onSelectionChange: (p0: () => void) => IDisposable;
  constructor();
  dispose(): void;
  hasSelection(): boolean;
  _normalize(): void;
  clearSelection(): boolean;
  startChar(p0: number, p1: number): void;
  updateDrag(p0: number, p1: number, p2: Buffer, p3: number, p4: string): void;
  selectWordAt(p0: number, p1: number, p2: Buffer, p3: number, p4: string): void;
  selectLineAt(p0: number, p1: Buffer, p2: number): void;
  select(p0: number, p1: number, p2: number, p3: number): void;
  selectLines(p0: number, p1: number, p2: Buffer, p3: number): void;
  selectAll(p0: Buffer, p1: number): void;
  hasSelectionOnRow(p0: number): boolean;
  isCellSelected(p0: number, p1: number): boolean;
  getSelection(p0: Buffer, p1: number): string;
  getSelectionPosition(): any;
  _wordStart(p0: number, p1: number, p2: Buffer, p3: string): SelPos;
  _wordEnd(p0: number, p1: number, p2: Buffer, p3: number, p4: string): SelPos;
}
interface SelPos {
  col: number;
  row: number;
}
declare enum SelectionMode {
  None = 0,
  Char = 1,
  Word = 2,
  Line = 3,
}
declare class DomCanvas extends DomElement {
  className: string;
  textContent: string;
  innerHTML: string;
  tabIndex: number;
  clientWidth: number;
  clientHeight: number;
  offsetWidth: number;
  offsetHeight: number;
  isConnected: boolean;
  style: DomStyle;
  classList: DomClassList;
  parentElement: DomElement | null | undefined;
  width: number;
  height: number;
  appendChild(p0: DomElement): DomElement;
  remove(): void;
  setAttribute(p0: string, p1: string): void;
  removeAttribute(p0: string): void;
  focus(p0: any): void;
  blur(): void;
  getBoundingClientRect(): DomRect;
  addEventListener(p0: string, p1: (p0: DomEvent) => void, p2?: boolean): void;
  removeEventListener(p0: string, p1: (p0: DomEvent) => void, p2?: boolean): void;
  getContext(p0: string, p1: any): any;
}
declare class IKeyEvent {
  key: string;
  domEvent: any;
  constructor(p0: string, p1: any);
}
export declare function Terminal(p0: any): Terminal;
