import { shouldAnimate } from './anim.js';
import { clearPreDests, setChecks, unselectMissingPiece } from './board.js';
import { inferDimensions, sfenToBoard, sfenToHands } from './sfen.js';
import type { HeadlessState } from './state.js';
import type * as sg from './types.js';

type DeepPartial<T, Atomic = never> = T extends
  | Atomic
  | ((...args: never[]) => unknown)
  | readonly unknown[]
  | ReadonlyMap<unknown, unknown>
  | ReadonlySet<unknown>
  ? T
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K], Atomic> }
    : T;

// Keep internal fields out of config, including those nested alongside options.
type ConfigurableState = Omit<
  HeadlessState,
  | 'pieces'
  | 'dimensions'
  | 'checks'
  | 'hovered'
  | 'animation'
  | 'hands'
  | 'premovable'
  | 'predroppable'
  | 'draggable'
  | 'keyboard'
  | 'promotion'
  | 'drawable'
> & {
  animation: Omit<HeadlessState['animation'], 'current'>;
  hands: Omit<HeadlessState['hands'], 'handMap'>;
  premovable: Omit<HeadlessState['premovable'], 'current' | 'dests'>;
  predroppable: Omit<HeadlessState['predroppable'], 'current' | 'dests'>;
  draggable: Omit<HeadlessState['draggable'], 'current'>;
  keyboard: Pick<HeadlessState['keyboard'], 'enabled' | 'ariaLabel'>;
  promotion: Omit<HeadlessState['promotion'], 'current' | 'prevPromotionHash'>;
  drawable: Omit<HeadlessState['drawable'], 'current' | 'prevSvgHash' | 'piece'>;
};

export interface Config extends DeepPartial<ConfigurableState, sg.Piece> {
  sfen?: {
    board?: sg.BoardSfen; // pieces on the board in Forsyth notation
    hands?: sg.HandsSfen; // pieces in hand in Forsyth notation
  };
  checks?: sg.Key[] | sg.Color | boolean; // squares currently in check ["5a"], color in check (see highlight.checkRoles) or boolean for current turn color
}

export function applyAnimation(state: HeadlessState, config: Config): void {
  if (config.animation) {
    deepMerge(state.animation, config.animation);
    if (!shouldAnimate(state.animation)) state.animation.current = undefined;
  }
}

export function configure(state: HeadlessState, config: Config): void {
  // SFEN is input only. Piece references can also be held by the board or the caller.
  const { sfen, lastPiece, selectedPiece, checks, ...options } = config;
  deepMerge(state, options);
  if ('lastPiece' in config) state.lastPiece = lastPiece;
  if ('selectedPiece' in config) state.selectedPiece = selectedPiece;

  // A selection from this update already refers to the new position.
  const prevSelected =
    state.selected && !('selected' in config) ? state.pieces.get(state.selected) : undefined;

  const { shapes, autoShapes } = config.drawable ?? {};
  if (shapes) state.drawable.shapes = shapes.slice();
  if (autoShapes) state.drawable.autoShapes = autoShapes.slice();

  if (sfen?.board) {
    state.dimensions = inferDimensions(sfen.board);
    state.pieces = sfenToBoard(sfen.board, state.dimensions, state.forsyth.fromForsyth);
    if (!shapes) state.drawable.shapes = [];
  }

  if (sfen?.hands) {
    state.hands.handMap = sfenToHands(sfen.hands, state.forsyth.fromForsyth);
  }
  if (sfen?.board || sfen?.hands || state.promotion.current)
    unselectMissingPiece(state, prevSelected);
  if ('checks' in config) setChecks(state, checks || false);

  // the board or generators may have changed
  clearPreDests(state);

  applyAnimation(state, config);
}

function deepMerge(base: any, extend: any): void {
  for (const key in extend) {
    if (Object.prototype.hasOwnProperty.call(extend, key)) {
      if (
        Object.prototype.hasOwnProperty.call(base, key) &&
        isPlainObject(base[key]) &&
        isPlainObject(extend[key])
      )
        deepMerge(base[key], extend[key]);
      else base[key] = extend[key];
    }
  }
}

function isPlainObject(o: unknown): boolean {
  if (typeof o !== 'object' || o === null) return false;
  const proto = Object.getPrototypeOf(o);
  return proto === Object.prototype || proto === null;
}
