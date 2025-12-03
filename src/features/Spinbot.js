import { settings, aimState } from '@/core/state.js';
import { gameManager } from '@/core/state.js';
import { hook, ref_addEventListener } from '@/core/hook.js';
import { translations } from '@/core/obfuscatedNameTranslator.js';
import { outer } from '@/core/outer.js';

const ANGULAR_ACCELERATION_MAX = 0.075;
const DAMPING_FACTOR = 0.98;
const PRIMARY_BUTTON = 0;
const TWO_PI = Math.PI * 2;

let currentAngle = 0;
let angularVelocity = 0;
let randomAngle = Math.random() * TWO_PI;
let isMouseDown = false;

function updateRotation() {
  const game = gameManager.game;
  const activePlayer = game[translations.activePlayer];
  if (!activePlayer?.bodyContainer || game[translations.uiManager].spectating) return;

  const body = activePlayer.bodyContainer;
  const mouseX = (game[translations.input].mousePos.x || game[translations.input].mousePos._x || 0) - globalThis.innerWidth / 2;
  const mouseY = (game[translations.input].mousePos.y || game[translations.input].mousePos._y || 0) - globalThis.innerHeight / 2;

  if (isMouseDown && aimState.lastAimPos_ && (settings.aimbot_.enabled_ || settings.meleeLock_.enabled_)) {
    body.rotation = Math.atan2(
      aimState.lastAimPos_.clientY - globalThis.innerHeight / 2,
      aimState.lastAimPos_.clientX - globalThis.innerWidth / 2,
    ) || 0;
    return;
  }

  body.rotation = Math.atan2(mouseY, mouseX) || 0;
}

function spinbotTicker() {
  if (!gameManager.game?.initialized) return;
  updateRotation();
}

const getCursorRadius = () => {
  const centerX = globalThis.innerWidth / 2;
  const centerY = globalThis.innerHeight / 2;
  const deltaX = gameManager.game[translations.input].mousePos._x - centerX;
  const deltaY = gameManager.game[translations.input].mousePos._y - centerY;
  return { centerX, centerY, radius: Math.hypot(deltaX, deltaY) };
};

function calculateSpinbotMousePosition(axis) {
  if (gameManager.game[translations.activePlayer].throwableState === 'cook') {
    return axis === 'x' ? gameManager.game[translations.input].mousePos._x : gameManager.game[translations.input].mousePos._y;
  }

  const { centerX, centerY, radius } = getCursorRadius();
  const angle = settings.spinbot_.realistic_ ? currentAngle : randomAngle;
  return axis === 'x' ? centerX + Math.cos(angle) * radius : centerY + Math.sin(angle) * radius;
}

const updateSpinPhysics = () => {
  if (isMouseDown || !settings.spinbot_.enabled_) return;

  if (settings.spinbot_.realistic_) {
    angularVelocity += (Math.random() * 2 - 1) * ((settings.spinbot_.speed_ / 50) * ANGULAR_ACCELERATION_MAX);
    angularVelocity *= DAMPING_FACTOR;
    currentAngle += angularVelocity;
    return;
  }

  if (Math.random() < settings.spinbot_.speed_ / 100) {
    randomAngle = Math.random() * TWO_PI;
  }
};

const createMouseAccessor = (axis, compute) => ({
  get: function () {
    return compute.call(this);
  },
  set(value) {
    this[`_${axis}`] = value;
  },
  configurable: true,
  enumerable: true,
});

const shouldBypassSpinbot = (isEmoteUpdate) => (isMouseDown && !aimState.lastAimPos_) || isEmoteUpdate;

export default function() {
  gameManager.pixi._ticker.add(spinbotTicker);
  gameManager.pixi._ticker.add(updateSpinPhysics);

  let lastX = 0;
  let lastY = 0;
  let isEmoteUpdate = false;

  hook(gameManager.game[translations.emoteBarn].__proto__, translations.update, {
    apply(original, context, args) {
      isEmoteUpdate = true;
      try {
        const result = Reflect.apply(original, context, args);
        isEmoteUpdate = false;
        return result;
      } catch (error) {
        isEmoteUpdate = false;
        throw error;
      }
    },
  });

  const mousePos = gameManager.game[translations.input].mousePos;

  Object.defineProperty(mousePos, 'y', createMouseAccessor('y', function () {
    if (shouldBypassSpinbot(isEmoteUpdate)) return this._y;
    if (isMouseDown && aimState.lastAimPos_ && settings.aimbot_.enabled_) return aimState.lastAimPos_.clientY;
    if (!isMouseDown && settings.spinbot_.enabled_) {
      lastY = calculateSpinbotMousePosition('y');
      return lastY;
    }
    return this._y;
  }));

  Object.defineProperty(mousePos, 'x', createMouseAccessor('x', function () {
    if (shouldBypassSpinbot(isEmoteUpdate)) return this._x;
    if (isMouseDown && aimState.lastAimPos_ && settings.aimbot_.enabled_) return aimState.lastAimPos_.clientX;
    if (!isMouseDown && settings.spinbot_.enabled_) {
      lastX = calculateSpinbotMousePosition('x');
      return lastX;
    }
    return this._x;
  }));

  const handleMouseDown = (event) => {
    if (event.button !== PRIMARY_BUTTON) return;
    isMouseDown = true;
  };

  const handleMouseUp = (event) => {
    if (event.button !== PRIMARY_BUTTON) return;
    isMouseDown = false;
  };

  Reflect.apply(ref_addEventListener, outer, ['mousedown', handleMouseDown]);
  Reflect.apply(ref_addEventListener, outer, ['mouseup', handleMouseUp]);
}
