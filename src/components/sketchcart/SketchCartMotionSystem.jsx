import { useRef, useState } from 'react';
import addToCartIconSvg from '../../assets/sketchcart/add-to-cart-icon.svg';
import heroScribbleSvg from '../../assets/sketchcart/hero-scribble.svg';
import { SKETCHCArt_VARIANTS } from './SketchCartRiveProvider.jsx';
import {
  SketchCartColorSwatch,
  SketchCartIconButton,
  SketchCartOrderCelebration,
  SketchCartPaperButton,
  SketchCartProductSticker,
  SketchCartQuantityStepper,
} from './SketchCartControls.jsx';

export default function SketchCartMotionSystem() {
  // Beat 1: ProductSticker + ColorSwatch
  const [beatVariant, setBeatVariant] = useState(2);
  const swatchRefs = useRef([]);

  // Beat 2: PaperQuantityStepper
  const [beatQty, setBeatQty] = useState(2);

  // Beat 3: PaperButton + SecondaryPaperButton
  const [primaryTaps, setPrimaryTaps] = useState(0);
  const [secondaryTaps, setSecondaryTaps] = useState(0);

  // Beat 4: PaperIconButton + OrderCelebration
  const [iconCartCount, setIconCartCount] = useState(1);
  const [iconCartBump, setIconCartBump] = useState(0);
  const [iconFavorited, setIconFavorited] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  const activeVariant = SKETCHCArt_VARIANTS[beatVariant] ?? SKETCHCArt_VARIANTS[0];

  const handleSwatchKeyDown = (event, currentIndex) => {
    const count = SKETCHCArt_VARIANTS.length;
    let next = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (currentIndex + 1) % count;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      next = (currentIndex - 1 + count) % count;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;

    if (next !== null) {
      event.preventDefault();
      setBeatVariant(next);
      swatchRefs.current[next]?.focus();
    }
  };

  return (
    <div className="sc-motion-beats">
      {/* Beat 01: ProductSticker + ColorSwatch (Stage Left, Copy Right) */}
      <article className="sc-motion-beat" data-reveal="rise">
        <div className="sc-motion-beat__stage sc-paper-stage">
          <div className="sc-motion-beat__stage-bar">
            <span className="text-label">Artboards 01 &amp; 02</span>
            <span className="lab-telemetry">
              variantIndex: <strong>{beatVariant}</strong> ({activeVariant.name})
            </span>
          </div>
          <div className="sc-motion-beat__canvas sc-motion-beat__canvas--sticker">
            <div className="sc-mini-sticker-wrap">
              <img
                src={heroScribbleSvg}
                alt=""
                aria-hidden="true"
                className="sc-mini-scribble"
              />
              <SketchCartProductSticker
                variantIndex={beatVariant}
                variantName={activeVariant.name}
              />
            </div>
            <div
              className="sc-color-options"
              role="radiogroup"
              aria-label="Motion system colorway demonstration"
            >
              {SKETCHCArt_VARIANTS.map((variant, index) => (
                <SketchCartColorSwatch
                  key={variant.id}
                  variant={variant}
                  isSelected={beatVariant === variant.index}
                  onSelect={(next) => setBeatVariant(next)}
                  onKeyDown={(event) => handleSwatchKeyDown(event, index)}
                  buttonRef={(el) => {
                    swatchRefs.current[index] = el;
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="sc-motion-beat__copy">
          <p className="text-label section-kicker">01 / Coordinated Swap</p>
          <h3>ProductSticker &amp; ColorSwatch</h3>
          <p>
            Selecting a colorway feels like peeling off one sticker and pressing down another.
            React fires <code>switchTrigger</code> immediately, then swaps{' '}
            <code>variantIndex</code> 95ms later—canceling pending timers cleanly during rapid
            taps.
          </p>
          <details className="sc-tech-disclosure">
            <summary className="text-label">State Machines &amp; View Model inputs</summary>
            <p className="lab-telemetry">
              <strong>StickerStateMachine</strong>: variantIndex, switchTrigger, reducedMotion
              <br />
              <strong>SwatchStateMachine</strong>: variantIndex, isSelected, isHovered, isPressed,
              reducedMotion
            </p>
          </details>
        </div>
      </article>

      {/* Beat 02: PaperQuantityStepper (Copy Left, Stage Right) */}
      <article className="sc-motion-beat sc-motion-beat--reverse" data-reveal="rise">
        <div className="sc-motion-beat__copy">
          <p className="text-label section-kicker">02 / Tactile Boundaries</p>
          <h3>PaperQuantityStepper</h3>
          <p>
            Each end of the pill compresses independently under hover and press. At quantity{' '}
            <code>1</code>, <code>isMinusDisabled</code> locks the minus side cleanly while HTML
            digits roll in sync with <code>plusStepTrigger</code> and <code>minusStepTrigger</code>.
          </p>
          <details className="sc-tech-disclosure">
            <summary className="text-label">State Machine &amp; View Model inputs</summary>
            <p className="lab-telemetry">
              <strong>QuantityStepperStateMachine</strong>: isMinusDisabled, isMinusHovered,
              isPlusHovered, minusStepTrigger, plusStepTrigger, reducedMotion
            </p>
          </details>
        </div>

        <div className="sc-motion-beat__stage sc-paper-stage">
          <div className="sc-motion-beat__stage-bar">
            <span className="text-label">Artboard 03</span>
            <span className="lab-telemetry">
              qty: <strong>{beatQty}</strong> · isMinusDisabled:{' '}
              <strong>{String(beatQty <= 1)}</strong>
            </span>
          </div>
          <div className="sc-motion-beat__canvas sc-motion-beat__canvas--centered">
            <SketchCartQuantityStepper
              quantity={beatQty}
              onDecrement={() => setBeatQty((q) => Math.max(1, q - 1))}
              onIncrement={() => setBeatQty((q) => Math.min(9, q + 1))}
            />
            <p className="sc-motion-beat__prompt text-label">
              Tap minus down to 1 to see the disabled boundary state
            </p>
          </div>
        </div>
      </article>

      {/* Beat 03: PaperButton & SecondaryPaperButton (Stage Left, Copy Right) */}
      <article className="sc-motion-beat" data-reveal="rise">
        <div className="sc-motion-beat__stage sc-paper-stage">
          <div className="sc-motion-beat__stage-bar">
            <span className="text-label">Artboards 04 &amp; 05</span>
            <span className="lab-telemetry">
              primary: <strong>{primaryTaps}</strong> · secondary: <strong>{secondaryTaps}</strong>
            </span>
          </div>
          <div className="sc-motion-beat__canvas sc-motion-beat__canvas--buttons">
            <SketchCartPaperButton
              variant="primary"
              label="Add to cart"
              className="sc-add-to-cart-btn"
              icon={
                <img
                  src={addToCartIconSvg}
                  alt=""
                  aria-hidden="true"
                  className="sc-add-to-cart-icon"
                />
              }
              onClick={() => setPrimaryTaps((n) => n + 1)}
            />
            <SketchCartPaperButton
              variant="secondary"
              label="Continue shopping"
              className="sc-continue-btn"
              onClick={() => setSecondaryTaps((n) => n + 1)}
            />
          </div>
        </div>

        <div className="sc-motion-beat__copy">
          <p className="text-label section-kicker">03 / Shared Physics, Two Surfaces</p>
          <h3>PaperButton &amp; SecondaryPaperButton</h3>
          <p>
            Both primary lime and secondary paper CTAs share the exact same{' '}
            <code>ButtonStateMachine</code> contract. Hover lifts the label subtly; press sinks the
            torn paper silhouette into its cardboard shadow before snapping back on release.
          </p>
          <details className="sc-tech-disclosure">
            <summary className="text-label">State Machine &amp; View Model inputs</summary>
            <p className="lab-telemetry">
              <strong>ButtonStateMachine</strong> (shared across PaperButton &amp;
              SecondaryPaperButton): isHovered, isPressed, isDisabled, pressTrigger
            </p>
          </details>
        </div>
      </article>

      {/* Beat 04: PaperIconButton & OrderCelebration (Copy Left, Stage Right) */}
      <article className="sc-motion-beat sc-motion-beat--reverse" data-reveal="rise">
        <div className="sc-motion-beat__copy">
          <p className="text-label section-kicker">04 / Parameterized Icons &amp; Payoff</p>
          <h3>PaperIconButton &amp; OrderCelebration</h3>
          <p>
            One parameterized <code>PaperIconButton</code> artboard serves Back (<code>0</code>),
            Cart (<code>1</code>, with <code>bumpTrigger</code>), and Favorite (<code>2</code>,
            with coral <code>isActive</code> fill). Completing checkout hands off to{' '}
            <code>OrderCelebration</code>—respecting <code>reducedMotion</code> throughout.
          </p>
          <details className="sc-tech-disclosure">
            <summary className="text-label">State Machines &amp; View Model inputs</summary>
            <p className="lab-telemetry">
              <strong>IconButtonStateMachine</strong>: iconType (0|1|2), isHovered, isPressed,
              pressTrigger, isActive, bumpTrigger, reducedMotion
              <br />
              <strong>OrderCelebrationStateMachine</strong>: reducedMotion
            </p>
          </details>
        </div>

        <div className="sc-motion-beat__stage sc-paper-stage">
          <div className="sc-motion-beat__stage-bar">
            <span className="text-label">Artboards 06 &amp; 07</span>
            <span className="lab-telemetry">
              cart: <strong>{iconCartCount}</strong> · favorite:{' '}
              <strong>{String(iconFavorited)}</strong>
            </span>
          </div>
          <div className="sc-motion-beat__canvas sc-motion-beat__canvas--icons">
            {showCelebration ? (
              <div className="sc-beat-celebration">
                <div className="sc-confirmation-hero">
                  <SketchCartOrderCelebration />
                </div>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowCelebration(false)}
                >
                  Back to icon artboards
                </button>
              </div>
            ) : (
              <>
                <div className="sc-icon-trio">
                  <div className="sc-icon-trio__item">
                    <SketchCartIconButton
                      icon="back"
                      ariaLabel="Test Back PaperIconButton"
                      onClick={() => setIconCartCount(1)}
                    />
                    <span className="text-label">iconType: 0</span>
                  </div>
                  <div className="sc-icon-trio__item">
                    <SketchCartIconButton
                      icon="cart"
                      ariaLabel={`Test Cart bump, currently ${iconCartCount}`}
                      badgeCount={iconCartCount}
                      bumpSignal={iconCartBump}
                      onClick={() => {
                        setIconCartCount((c) => c + 1);
                        setIconCartBump((s) => s + 1);
                      }}
                    />
                    <span className="text-label">iconType: 1</span>
                  </div>
                  <div className="sc-icon-trio__item">
                    <SketchCartIconButton
                      icon="favorite"
                      ariaLabel={
                        iconFavorited ? 'Unfavorite test heart' : 'Favorite test heart'
                      }
                      ariaPressed={iconFavorited}
                      isActive={iconFavorited}
                      onClick={() => setIconFavorited((v) => !v)}
                    />
                    <span className="text-label">iconType: 2</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowCelebration(true)}
                >
                  Play OrderCelebration artboard →
                </button>
              </>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
