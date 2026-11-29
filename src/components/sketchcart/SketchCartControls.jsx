import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alignment,
  Fit,
  Layout,
  useRive,
  useViewModelInstanceBoolean,
  useViewModelInstanceNumber,
  useViewModelInstanceTrigger,
} from '@rive-app/react-canvas';
import { useSketchCartRive } from './SketchCartRiveProvider.jsx';

/**
 * Shared hook that ONLY runs inside components mounted after `riveFile` is ready
 * (`status === 'success'`), preventing premature `useRive` initialization.
 */
function useLoadedSketchCartArtboard(riveFile, artboard, stateMachine, onReady) {
  const layout = useMemo(
    () => new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
    [],
  );

  const options = useMemo(
    () => ({
      shouldUseIntersectionObserver: true,
      customDevicePixelRatio:
        typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1,
    }),
    [],
  );

  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  const params = useMemo(
    () => ({
      riveFile,
      artboard,
      stateMachines: stateMachine,
      autoBind: true,
      autoplay: true,
      layout,
      shouldDisableRiveListeners: true,
      onLoad: () => onReadyRef.current?.(),
    }),
    [riveFile, artboard, stateMachine, layout],
  );

  const { rive, RiveComponent } = useRive(params, options);
  const vmi = rive?.viewModelInstance ?? null;

  useEffect(() => {
    if (rive) {
      onReadyRef.current?.();
    }
  }, [rive]);

  return { rive, vmi, RiveComponent };
}

/* -------------------------------------------------------------------------- */
/* Artboard 1: ProductSticker (`StickerStateMachine`)                         */
/* -------------------------------------------------------------------------- */

function ProductStickerCanvas({ riveFile, variantIndex, reducedMotion, onReady }) {
  const { vmi, RiveComponent } = useLoadedSketchCartArtboard(
    riveFile,
    'ProductSticker',
    'StickerStateMachine',
    onReady,
  );

  const { setValue: setVariantIndex } = useViewModelInstanceNumber('variantIndex', vmi);
  const { trigger: fireSwitch } = useViewModelInstanceTrigger('switchTrigger', vmi);
  const { setValue: setReducedMotion } = useViewModelInstanceBoolean('reducedMotion', vmi);

  const hasMountedVariantRef = useRef(false);
  const lastAppliedVariantRef = useRef(variantIndex);
  const switchTimerRef = useRef(null);

  useEffect(() => {
    if (!vmi) return;
    setReducedMotion(reducedMotion);
  }, [vmi, reducedMotion, setReducedMotion]);

  useEffect(() => {
    if (!vmi) return undefined;

    if (!hasMountedVariantRef.current) {
      hasMountedVariantRef.current = true;
      lastAppliedVariantRef.current = variantIndex;
      setVariantIndex(variantIndex);
      return undefined;
    }

    if (lastAppliedVariantRef.current === variantIndex) {
      return undefined;
    }

    if (switchTimerRef.current) {
      window.clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }

    lastAppliedVariantRef.current = variantIndex;

    if (reducedMotion) {
      setVariantIndex(variantIndex);
      return undefined;
    }

    fireSwitch();
    switchTimerRef.current = window.setTimeout(() => {
      setVariantIndex(variantIndex);
      switchTimerRef.current = null;
    }, 95);

    return () => {
      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
        switchTimerRef.current = null;
      }
    };
  }, [vmi, variantIndex, reducedMotion, fireSwitch, setVariantIndex]);

  return <RiveComponent className="sc-rive-canvas" />;
}

export function SketchCartProductSticker({ variantIndex, variantName }) {
  const { riveFile, reducedMotion } = useSketchCartRive();
  const [isReady, setIsReady] = useState(false);

  return (
    <div
      className={`sc-sticker${isReady ? ' is-ready' : ''}`}
      role="img"
      data-variant={variantName.toLowerCase()}
      aria-label={`Nova Headphones in ${variantName}`}
    >
      <div className="sc-sticker__surface" aria-hidden="true">
        {riveFile ? (
          <ProductStickerCanvas
            riveFile={riveFile}
            variantIndex={variantIndex}
            reducedMotion={reducedMotion}
            onReady={() => setIsReady(true)}
          />
        ) : null}
      </div>
      {!isReady ? <span className="sc-fallback-pill">{variantName}</span> : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Artboard 2: ColorSwatch (`SwatchStateMachine`)                             */
/* -------------------------------------------------------------------------- */

function ColorSwatchCanvas({
  riveFile,
  variantIndex,
  isSelected,
  hovered,
  pressed,
  reducedMotion,
  onReady,
}) {
  const { vmi, RiveComponent } = useLoadedSketchCartArtboard(
    riveFile,
    'ColorSwatch',
    'SwatchStateMachine',
    onReady,
  );

  const { setValue: setVariantIndex } = useViewModelInstanceNumber('variantIndex', vmi);
  const { setValue: setIsSelected } = useViewModelInstanceBoolean('isSelected', vmi);
  const { setValue: setIsHovered } = useViewModelInstanceBoolean('isHovered', vmi);
  const { setValue: setIsPressed } = useViewModelInstanceBoolean('isPressed', vmi);
  const { setValue: setReducedMotion } = useViewModelInstanceBoolean('reducedMotion', vmi);

  useEffect(() => {
    if (!vmi) return;
    setVariantIndex(variantIndex);
    setIsSelected(isSelected);
    setIsHovered(hovered);
    setIsPressed(pressed);
    setReducedMotion(reducedMotion);
  }, [
    vmi,
    variantIndex,
    isSelected,
    hovered,
    pressed,
    reducedMotion,
    setVariantIndex,
    setIsSelected,
    setIsHovered,
    setIsPressed,
    setReducedMotion,
  ]);

  return <RiveComponent className="sc-rive-canvas" />;
}

export function SketchCartColorSwatch({
  variant,
  isSelected,
  onSelect,
  onKeyDown,
  buttonRef,
}) {
  const { riveFile, reducedMotion } = useSketchCartRive();
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [isReady, setIsReady] = useState(false);

  return (
    <button
      ref={buttonRef}
      type="button"
      role="radio"
      aria-checked={isSelected}
      aria-label={`${variant.name} colorway`}
      tabIndex={isSelected ? 0 : -1}
      className={`sc-swatch${isSelected ? ' is-selected' : ''}${isReady ? ' is-ready' : ''}`}
      onClick={() => onSelect(variant.index)}
      onKeyDown={onKeyDown}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => {
        setHovered(false);
        setPressed(false);
      }}
    >
      <span className="sc-swatch__surface" aria-hidden="true">
        {riveFile ? (
          <ColorSwatchCanvas
            riveFile={riveFile}
            variantIndex={variant.index}
            isSelected={isSelected}
            hovered={hovered}
            pressed={pressed}
            reducedMotion={reducedMotion}
            onReady={() => setIsReady(true)}
          />
        ) : null}
      </span>
      {!isReady ? (
        <span
          className="sc-swatch__fallback"
          style={{ backgroundColor: variant.swatchHex }}
          aria-hidden="true"
        />
      ) : null}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Artboard 3: PaperQuantityStepper (`QuantityStepperStateMachine`)           */
/* -------------------------------------------------------------------------- */

function QuantityStepperCanvas({
  riveFile,
  isMin,
  isMax,
  minusHovered,
  plusHovered,
  minusSignal,
  plusSignal,
  reducedMotion,
  onReady,
}) {
  const { vmi, RiveComponent } = useLoadedSketchCartArtboard(
    riveFile,
    'PaperQuantityStepper',
    'QuantityStepperStateMachine',
    onReady,
  );

  const { setValue: setMinusDisabled } = useViewModelInstanceBoolean('isMinusDisabled', vmi);
  const { setValue: setMinusHoveredVm } = useViewModelInstanceBoolean('isMinusHovered', vmi);
  const { setValue: setPlusHoveredVm } = useViewModelInstanceBoolean('isPlusHovered', vmi);
  const { setValue: setReducedMotion } = useViewModelInstanceBoolean('reducedMotion', vmi);
  const { trigger: fireMinusStep } = useViewModelInstanceTrigger('minusStepTrigger', vmi);
  const { trigger: firePlusStep } = useViewModelInstanceTrigger('plusStepTrigger', vmi);

  const lastMinusRef = useRef(minusSignal);
  const lastPlusRef = useRef(plusSignal);

  useEffect(() => {
    if (!vmi) return;
    setMinusDisabled(isMin);
    setMinusHoveredVm(!isMin && minusHovered);
    setPlusHoveredVm(!isMax && plusHovered);
    setReducedMotion(reducedMotion);
  }, [
    vmi,
    isMin,
    isMax,
    minusHovered,
    plusHovered,
    reducedMotion,
    setMinusDisabled,
    setMinusHoveredVm,
    setPlusHoveredVm,
    setReducedMotion,
  ]);

  useEffect(() => {
    if (!vmi) return;
    if (minusSignal !== lastMinusRef.current) {
      lastMinusRef.current = minusSignal;
      if (minusSignal > 0) fireMinusStep();
    }
  }, [vmi, minusSignal, fireMinusStep]);

  useEffect(() => {
    if (!vmi) return;
    if (plusSignal !== lastPlusRef.current) {
      lastPlusRef.current = plusSignal;
      if (plusSignal > 0) firePlusStep();
    }
  }, [vmi, plusSignal, firePlusStep]);

  return <RiveComponent className="sc-rive-canvas" />;
}

export function SketchCartQuantityStepper({
  quantity,
  min = 1,
  max = 9,
  onDecrement,
  onIncrement,
  compact = false,
}) {
  const { riveFile, reducedMotion } = useSketchCartRive();
  const [minusHovered, setMinusHovered] = useState(false);
  const [plusHovered, setPlusHovered] = useState(false);
  const [minusSignal, setMinusSignal] = useState(0);
  const [plusSignal, setPlusSignal] = useState(0);
  const [rollDirection, setRollDirection] = useState('none');
  const [isReady, setIsReady] = useState(false);
  const prevQtyRef = useRef(quantity);

  const isMin = quantity <= min;
  const isMax = quantity >= max;

  useEffect(() => {
    if (quantity > prevQtyRef.current) {
      setRollDirection('up');
    } else if (quantity < prevQtyRef.current) {
      setRollDirection('down');
    }
    prevQtyRef.current = quantity;
  }, [quantity]);

  const handleDecrement = () => {
    if (isMin) return;
    setMinusSignal((s) => s + 1);
    onDecrement();
  };

  const handleIncrement = () => {
    if (isMax) return;
    setPlusSignal((s) => s + 1);
    onIncrement();
  };

  return (
    <div
      className={`sc-stepper${compact ? ' sc-stepper--compact' : ''}${isReady ? ' is-ready' : ''}`}
      role="group"
      aria-label="Product quantity"
    >
      <div className="sc-stepper__surface" aria-hidden="true">
        {riveFile ? (
          <QuantityStepperCanvas
            riveFile={riveFile}
            isMin={isMin}
            isMax={isMax}
            minusHovered={minusHovered}
            plusHovered={plusHovered}
            minusSignal={minusSignal}
            plusSignal={plusSignal}
            reducedMotion={reducedMotion}
            onReady={() => setIsReady(true)}
          />
        ) : null}
      </div>

      <button
        type="button"
        className="sc-stepper__hit"
        aria-label="Decrease quantity"
        disabled={isMin}
        onClick={handleDecrement}
        onPointerEnter={() => setMinusHovered(true)}
        onPointerLeave={() => setMinusHovered(false)}
        onFocus={() => setMinusHovered(true)}
        onBlur={() => setMinusHovered(false)}
      >
        {!isReady ? <span aria-hidden="true">−</span> : null}
      </button>

      <span className="sc-stepper__value-wrap">
        <span
          key={`${quantity}-${rollDirection}`}
          className={`sc-stepper__digit${
            !reducedMotion && rollDirection === 'up'
              ? ' is-roll-up'
              : !reducedMotion && rollDirection === 'down'
                ? ' is-roll-down'
                : ''
          }`}
          aria-live="off"
        >
          {quantity}
        </span>
      </span>

      <button
        type="button"
        className="sc-stepper__hit"
        aria-label="Increase quantity"
        disabled={isMax}
        onClick={handleIncrement}
        onPointerEnter={() => setPlusHovered(true)}
        onPointerLeave={() => setPlusHovered(false)}
        onFocus={() => setPlusHovered(true)}
        onBlur={() => setPlusHovered(false)}
      >
        {!isReady ? <span aria-hidden="true">+</span> : null}
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Artboards 4 & 5: PaperButton & SecondaryPaperButton (`ButtonStateMachine`) */
/* -------------------------------------------------------------------------- */

function PaperButtonCanvas({
  riveFile,
  artboardName,
  disabled,
  hovered,
  pressed,
  pressSignal,
  onReady,
}) {
  const { vmi, RiveComponent } = useLoadedSketchCartArtboard(
    riveFile,
    artboardName,
    'ButtonStateMachine',
    onReady,
  );

  const { setValue: setIsHovered } = useViewModelInstanceBoolean('isHovered', vmi);
  const { setValue: setIsPressed } = useViewModelInstanceBoolean('isPressed', vmi);
  const { setValue: setIsDisabled } = useViewModelInstanceBoolean('isDisabled', vmi);
  const { trigger: firePress } = useViewModelInstanceTrigger('pressTrigger', vmi);
  const lastPressRef = useRef(pressSignal);

  useEffect(() => {
    if (!vmi) return;
    setIsHovered(!disabled && hovered);
    setIsPressed(!disabled && pressed);
    setIsDisabled(disabled);
  }, [vmi, disabled, hovered, pressed, setIsHovered, setIsPressed, setIsDisabled]);

  useEffect(() => {
    if (!vmi) return;
    if (pressSignal !== lastPressRef.current) {
      lastPressRef.current = pressSignal;
      if (pressSignal > 0) firePress();
    }
  }, [vmi, pressSignal, firePress]);

  return <RiveComponent className="sc-rive-canvas" />;
}

export function SketchCartPaperButton({
  variant = 'primary',
  label,
  icon = null,
  disabled = false,
  onClick,
  className = '',
}) {
  const { riveFile } = useSketchCartRive();
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [pressSignal, setPressSignal] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const artboardName = variant === 'secondary' ? 'SecondaryPaperButton' : 'PaperButton';

  const handleClick = () => {
    if (disabled) return;
    setPressSignal((s) => s + 1);
    onClick?.();
  };

  return (
    <button
      type="button"
      disabled={disabled}
      className={`sc-paper-btn sc-paper-btn--${variant}${hovered ? ' is-hovered' : ''}${
        pressed ? ' is-pressed' : ''
      }${isReady ? ' is-ready' : ''}${className ? ` ${className}` : ''}`}
      onClick={handleClick}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => {
        setHovered(false);
        setPressed(false);
      }}
    >
      <span className="sc-paper-btn__surface" aria-hidden="true">
        {riveFile ? (
          <PaperButtonCanvas
            riveFile={riveFile}
            artboardName={artboardName}
            disabled={disabled}
            hovered={hovered}
            pressed={pressed}
            pressSignal={pressSignal}
            onReady={() => setIsReady(true)}
          />
        ) : null}
      </span>
      <span className="sc-paper-btn__content">
        {icon}
        <span>{label}</span>
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Artboard 6: PaperIconButton (`IconButtonStateMachine`)                     */
/* -------------------------------------------------------------------------- */

const ICON_TYPE_INDEX = {
  back: 0,
  cart: 1,
  favorite: 2,
};

function IconButtonCanvas({
  riveFile,
  iconType,
  hovered,
  pressed,
  isActive,
  pressSignal,
  bumpSignal,
  reducedMotion,
  onReady,
}) {
  const { vmi, RiveComponent } = useLoadedSketchCartArtboard(
    riveFile,
    'PaperIconButton',
    'IconButtonStateMachine',
    onReady,
  );

  const { setValue: setIconType } = useViewModelInstanceNumber('iconType', vmi);
  const { setValue: setIsHovered } = useViewModelInstanceBoolean('isHovered', vmi);
  const { setValue: setIsPressed } = useViewModelInstanceBoolean('isPressed', vmi);
  const { setValue: setIsActive } = useViewModelInstanceBoolean('isActive', vmi);
  const { setValue: setReducedMotion } = useViewModelInstanceBoolean('reducedMotion', vmi);
  const { trigger: firePress } = useViewModelInstanceTrigger('pressTrigger', vmi);
  const { trigger: fireBump } = useViewModelInstanceTrigger('bumpTrigger', vmi);

  const lastPressRef = useRef(pressSignal);
  const lastBumpRef = useRef(bumpSignal);

  useEffect(() => {
    if (!vmi) return;
    setIconType(iconType);
    setIsHovered(hovered);
    setIsPressed(pressed);
    setIsActive(isActive);
    setReducedMotion(reducedMotion);
  }, [
    vmi,
    iconType,
    hovered,
    pressed,
    isActive,
    reducedMotion,
    setIconType,
    setIsHovered,
    setIsPressed,
    setIsActive,
    setReducedMotion,
  ]);

  useEffect(() => {
    if (!vmi) return;
    if (pressSignal !== lastPressRef.current) {
      lastPressRef.current = pressSignal;
      if (pressSignal > 0) firePress();
    }
  }, [vmi, pressSignal, firePress]);

  useEffect(() => {
    if (!vmi) return;
    if (bumpSignal !== lastBumpRef.current) {
      lastBumpRef.current = bumpSignal;
      if (bumpSignal > 0) fireBump();
    }
  }, [vmi, bumpSignal, fireBump]);

  return <RiveComponent className="sc-rive-canvas" />;
}

export function SketchCartIconButton({
  icon = 'cart',
  ariaLabel,
  isActive = false,
  badgeCount = 0,
  bumpSignal = 0,
  onClick,
  ariaPressed,
  className = '',
}) {
  const { riveFile, reducedMotion } = useSketchCartRive();
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [pressSignal, setPressSignal] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const iconType = ICON_TYPE_INDEX[icon] ?? 1;

  const handleClick = () => {
    setPressSignal((s) => s + 1);
    onClick?.();
  };

  return (
    <button
      type="button"
      className={`sc-icon-btn sc-icon-btn--${icon}${isActive ? ' is-active' : ''}${
        isReady ? ' is-ready' : ''
      }${className ? ` ${className}` : ''}`}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      onClick={handleClick}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => {
        setHovered(false);
        setPressed(false);
      }}
    >
      <span className="sc-icon-btn__surface" aria-hidden="true">
        {riveFile ? (
          <IconButtonCanvas
            riveFile={riveFile}
            iconType={iconType}
            hovered={hovered}
            pressed={pressed}
            isActive={isActive}
            pressSignal={pressSignal}
            bumpSignal={bumpSignal}
            reducedMotion={reducedMotion}
            onReady={() => setIsReady(true)}
          />
        ) : null}
      </span>
      {!isReady ? (
        <span className="sc-icon-btn__fallback" aria-hidden="true">
          {icon === 'back' ? '←' : icon === 'favorite' ? (isActive ? '♥' : '♡') : '🛒'}
        </span>
      ) : null}
      {icon === 'cart' && badgeCount > 0 ? (
        <span
          key={bumpSignal}
          className={bumpSignal > 0 ? 'sc-cart-badge sc-cart-badge--pop' : 'sc-cart-badge'}
          aria-hidden="true"
        >
          {badgeCount}
        </span>
      ) : null}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Artboard 7: OrderCelebration (`OrderCelebrationStateMachine`)              */
/* -------------------------------------------------------------------------- */

function OrderCelebrationCanvas({ riveFile, reducedMotion, onReady }) {
  const { vmi, RiveComponent } = useLoadedSketchCartArtboard(
    riveFile,
    'OrderCelebration',
    'OrderCelebrationStateMachine',
    onReady,
  );

  const { setValue: setReducedMotion } = useViewModelInstanceBoolean('reducedMotion', vmi);

  useEffect(() => {
    if (!vmi) return;
    setReducedMotion(reducedMotion);
  }, [vmi, reducedMotion, setReducedMotion]);

  return <RiveComponent className="sc-rive-canvas" />;
}

export function SketchCartOrderCelebration() {
  const { riveFile, reducedMotion } = useSketchCartRive();
  const [isReady, setIsReady] = useState(false);

  return (
    <div
      className={`sc-celebration${isReady ? ' is-ready' : ''}`}
      role="img"
      aria-label="SketchCart order placed celebration animation"
    >
      <div className="sc-celebration__surface" aria-hidden="true">
        {riveFile ? (
          <OrderCelebrationCanvas
            riveFile={riveFile}
            reducedMotion={reducedMotion}
            onReady={() => setIsReady(true)}
          />
        ) : null}
      </div>
    </div>
  );
}
