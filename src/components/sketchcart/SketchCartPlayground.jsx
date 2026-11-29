import { useRef, useState } from 'react';
import notebookLinesSvg from '../../assets/sketchcart/notebook-lines.svg';
import logoPaperSvg from '../../assets/sketchcart/logo-paper.svg';
import logoSplashSvg from '../../assets/sketchcart/logo-splash.svg';
import heroScribbleSvg from '../../assets/sketchcart/hero-scribble.svg';
import bestPickCircleSvg from '../../assets/sketchcart/best-pick-circle.svg';
import bestPickArrowSvg from '../../assets/sketchcart/best-pick-arrow.svg';
import infoCardTapedSvg from '../../assets/sketchcart/info-card-taped.svg';
import priceTagYellowSvg from '../../assets/sketchcart/price-tag-yellow.svg';
import addToCartIconSvg from '../../assets/sketchcart/add-to-cart-icon.svg';
import orderPlacedBannerSvg from '../../assets/sketchcart/order-placed-banner.svg';
import subtitleRibbonSvg from '../../assets/sketchcart/subtitle-ribbon.svg';
import orderDetailsCardSvg from '../../assets/sketchcart/order-details-card.svg';
import {
  formatNaira,
  SKETCHCArt_PRICE,
  SKETCHCArt_VARIANTS,
  useSketchCartRive,
} from './SketchCartRiveProvider.jsx';
import {
  SketchCartColorSwatch,
  SketchCartIconButton,
  SketchCartOrderCelebration,
  SketchCartPaperButton,
  SketchCartProductSticker,
  SketchCartQuantityStepper,
} from './SketchCartControls.jsx';
import '../../styles/sketchcart.css';

export default function SketchCartPlayground({
  compact = false,
  showInspectorByDefault = true,
}) {
  const { status, reducedMotion } = useSketchCartRive();

  // React is the single source of truth for all SketchCart interaction state.
  const [variantIndex, setVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [cartBumpSignal, setCartBumpSignal] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const [view, setView] = useState('product'); // 'product' | 'celebration'
  const [showInspector, setShowInspector] = useState(showInspectorByDefault);
  const [liveStatus, setLiveStatus] = useState('');

  const swatchRefs = useRef([]);
  const activeVariant = SKETCHCArt_VARIANTS[variantIndex] ?? SKETCHCArt_VARIANTS[0];

  const handleSelectVariant = (nextIndex) => {
    setVariantIndex(nextIndex);
    const chosen = SKETCHCArt_VARIANTS[nextIndex];
    setLiveStatus(`Selected ${chosen.name} colorway for Nova Headphones.`);
  };

  const handleSwatchKeyDown = (event, currentIndex) => {
    const count = SKETCHCArt_VARIANTS.length;
    let nextIndex = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % count;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      handleSelectVariant(nextIndex);
      swatchRefs.current[nextIndex]?.focus();
    }
  };

  const handleDecrement = () => {
    setQuantity((current) => {
      const next = Math.max(1, current - 1);
      setLiveStatus(`Quantity set to ${next}.`);
      return next;
    });
  };

  const handleIncrement = () => {
    setQuantity((current) => {
      const next = Math.min(9, current + 1);
      setLiveStatus(`Quantity set to ${next}.`);
      return next;
    });
  };

  const handleAddToCart = () => {
    const nextTotal = cartCount + quantity;
    setCartCount(nextTotal);
    setCartBumpSignal((signal) => signal + 1);
    setLiveStatus(
      `Added ${quantity} ${activeVariant.name} Nova Headphones to cart. Cart now has ${nextTotal} ${
        nextTotal === 1 ? 'item' : 'items'
      }.`,
    );
    setQuantity(1);
  };

  const handleToggleFavorite = () => {
    setIsFavorited((current) => {
      const next = !current;
      setLiveStatus(
        next ? 'Saved Nova Headphones to favorites.' : 'Removed Nova Headphones from favorites.',
      );
      return next;
    });
  };

  const handleToggleCelebration = () => {
    setView((current) => {
      const next = current === 'celebration' ? 'product' : 'celebration';
      setLiveStatus(
        next === 'celebration'
          ? 'Previewing SketchCart Order Celebration artboard.'
          : 'Returned to Nova Headphones product interaction.',
      );
      return next;
    });
  };

  const handleReset = () => {
    setVariantIndex(0);
    setQuantity(1);
    setCartCount(0);
    setIsFavorited(false);
    setView('product');
    setLiveStatus('Reset SketchCart playground to Cream colorway and empty cart.');
  };

  return (
    <div className={`sc-playground${compact ? ' sc-playground--compact' : ''}`}>
      <div className="sc-stage-layout">
        {/* Authentic SketchCart Notebook Desk + 393px Sheet */}
        <div className="sc-desk">
          <div className="sc-sheet" aria-label="SketchCart interactive Rive playground">
            <img
              src={notebookLinesSvg}
              alt=""
              aria-hidden="true"
              className="sc-notebook-lines"
            />

            <div className="sc-sheet__content">
              {/* Header Bar */}
              <div className="sc-header-bar">
                <SketchCartIconButton
                  icon="back"
                  ariaLabel={
                    view === 'celebration'
                      ? 'Return to product view'
                      : 'Reset SketchCart preview state'
                  }
                  onClick={view === 'celebration' ? () => setView('product') : handleReset}
                />

                <div className="sc-header-logo" aria-hidden="true">
                  <img src={logoPaperSvg} alt="" className="sc-header-logo__paper" />
                  <img src={logoSplashSvg} alt="" className="sc-header-logo__splash" />
                  <span className="sc-header-logo__text">SketchCart</span>
                </div>

                <SketchCartIconButton
                  icon="cart"
                  className="sc-cart-box-btn"
                  ariaLabel={`Shopping cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
                  badgeCount={cartCount}
                  bumpSignal={cartBumpSignal}
                  onClick={handleToggleCelebration}
                />
              </div>

              {status === 'failed' ? (
                <div className="sc-load-banner" role="alert">
                  <p className="text-label">
                    Rive canvas could not load. Native interactive controls remain active below.
                  </p>
                </div>
              ) : null}

              {view === 'celebration' ? (
                <div className="sc-confirmation-main">
                  <div className="sc-confirmation-hero">
                    <SketchCartOrderCelebration />
                  </div>

                  <div className="sc-confirmation-heading-stack">
                    <div className="sc-order-placed-banner is-revealing">
                      <img
                        src={orderPlacedBannerSvg}
                        alt=""
                        aria-hidden="true"
                        className="sc-order-placed-banner__bg"
                      />
                      <p className="sc-order-placed-title">Order placed!</p>
                    </div>
                    <div className="sc-subtitle-ribbon">
                      <img
                        src={subtitleRibbonSvg}
                        alt=""
                        aria-hidden="true"
                        className="sc-subtitle-ribbon__bg"
                      />
                      <p className="sc-subtitle-ribbon__text">
                        Your headphones are being sketched &amp; packed.
                      </p>
                    </div>
                  </div>

                  <div className="sc-order-details-card">
                    <img
                      src={orderDetailsCardSvg}
                      alt=""
                      aria-hidden="true"
                      className="sc-order-details-card__bg"
                    />
                    <div className="sc-order-details-card__body">
                      <p className="sc-order-details-card__title">Order Summary</p>
                      <dl className="sc-order-meta">
                        <div>
                          <dt>Item</dt>
                          <dd>Nova Headphones ({activeVariant.name})</dd>
                        </div>
                        <div>
                          <dt>Quantity</dt>
                          <dd>{cartCount > 0 ? cartCount : 1}</dd>
                        </div>
                        <div>
                          <dt>Total</dt>
                          <dd>
                            {formatNaira((cartCount > 0 ? cartCount : 1) * SKETCHCArt_PRICE)}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="sc-confirmation-actions">
                    <SketchCartPaperButton
                      variant="secondary"
                      label="Continue shopping"
                      className="sc-continue-btn"
                      onClick={() => setView('product')}
                    />
                  </div>
                </div>
              ) : (
                <div className="sc-product-main">
                  {/* Product Hero: Sticker + Scribble + Best Pick + Torn Info Card + Price Tag */}
                  <div className="sc-product-hero">
                    <div className="sc-hero-stage">
                      <div className="sc-hero-artwork">
                        <img
                          src={heroScribbleSvg}
                          alt=""
                          aria-hidden="true"
                          className="sc-hero-scribble"
                        />
                        <SketchCartProductSticker
                          variantIndex={variantIndex}
                          variantName={activeVariant.name}
                        />
                      </div>

                      <div className="sc-best-pick-callout" aria-hidden="true">
                        <img src={bestPickCircleSvg} alt="" className="sc-best-pick-circle" />
                        <span className="sc-best-pick-text">
                          Best
                          <br />
                          pick!
                        </span>
                        <img src={bestPickArrowSvg} alt="" className="sc-best-pick-arrow" />
                      </div>
                    </div>

                    <div className="sc-hero-card-stack">
                      <div className="sc-info-card">
                        <img
                          src={infoCardTapedSvg}
                          alt=""
                          aria-hidden="true"
                          className="sc-info-card__bg"
                        />
                        <div className="sc-info-card__body">
                          <h4 className="sc-info-card__title">Nova Headphones</h4>
                          <p className="sc-info-card__description">
                            Wireless, noise-cancelling, and built for total focus.
                          </p>
                        </div>
                      </div>

                      <div className="sc-price-tag">
                        <img
                          src={priceTagYellowSvg}
                          alt=""
                          aria-hidden="true"
                          className="sc-price-tag__bg"
                        />
                        <span className="sc-price-tag__text">
                          {formatNaira(SKETCHCArt_PRICE)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Product Controls: Swatches + Quantity + Add to Cart & Heart */}
                  <div className="sc-product-controls">
                    <div className="sc-color-selector">
                      <span
                        className="sc-section-heading"
                        id={`sc-color-label-${compact ? 'c' : 'f'}`}
                      >
                        Color
                      </span>
                      <div
                        className="sc-color-options"
                        role="radiogroup"
                        aria-labelledby={`sc-color-label-${compact ? 'c' : 'f'}`}
                      >
                        {SKETCHCArt_VARIANTS.map((variant, index) => (
                          <SketchCartColorSwatch
                            key={variant.id}
                            variant={variant}
                            isSelected={variantIndex === variant.index}
                            onSelect={handleSelectVariant}
                            onKeyDown={(event) => handleSwatchKeyDown(event, index)}
                            buttonRef={(element) => {
                              swatchRefs.current[index] = element;
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="sc-quantity-row">
                      <span className="sc-section-heading">Quantity</span>
                      <SketchCartQuantityStepper
                        quantity={quantity}
                        onDecrement={handleDecrement}
                        onIncrement={handleIncrement}
                      />
                    </div>

                    <div className="sc-product-actions">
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
                        onClick={handleAddToCart}
                      />
                      <SketchCartIconButton
                        icon="favorite"
                        ariaLabel={
                          isFavorited ? 'Remove from favorites' : 'Save to favorites'
                        }
                        ariaPressed={isFavorited}
                        isActive={isFavorited}
                        onClick={handleToggleFavorite}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quiet CWT Editorial Lab Companion Panel (Supporting Rail) */}
        <aside className="sc-lab-panel" aria-label="SketchCart live Rive inspector and controls">
          <div className="sc-lab-panel__head">
            <span className="text-label">Live Rive State</span>
            <span className="lab-pill">
              <span
                className={`signal-dot${status === 'success' ? '' : ' signal-dot--warm'}`}
                aria-hidden="true"
              />
              {status}
            </span>
          </div>

          <p className="sc-lab-panel__summary">
            One shared <code>sketchcart.riv</code> asset drives all seven artboards from React
            state.
          </p>

          <div className="sc-lab-panel__cta">
            <span className="text-label section-kicker">SecondaryPaperButton + OrderCelebration</span>
            <SketchCartPaperButton
              variant="secondary"
              label={view === 'celebration' ? 'Back to product' : 'Preview celebration'}
              className="sc-lab-secondary-btn"
              onClick={handleToggleCelebration}
            />
          </div>

          <div className="sc-lab-panel__tools">
            <button
              type="button"
              className="btn-secondary"
              aria-expanded={showInspector}
              onClick={() => setShowInspector((open) => !open)}
            >
              {showInspector ? 'Hide View Models' : 'Inspect View Models'}
            </button>
            <button type="button" className="btn-secondary" onClick={handleReset}>
              Reset
            </button>
          </div>

          {showInspector ? (
            <dl className="sc-lab-panel__telemetry" aria-label="Live SketchCart View Model state">
              <div>
                <dt className="text-label">ProductSticker &amp; ColorSwatch</dt>
                <dd>
                  variantIndex: <strong>{variantIndex}</strong> ({activeVariant.name})
                </dd>
              </div>
              <div>
                <dt className="text-label">PaperQuantityStepper</dt>
                <dd>
                  quantity: <strong>{quantity}</strong> · isMinusDisabled:{' '}
                  <strong>{String(quantity <= 1)}</strong>
                </dd>
              </div>
              <div>
                <dt className="text-label">PaperIconButton (Cart &amp; Heart)</dt>
                <dd>
                  cartCount: <strong>{cartCount}</strong> · isActive:{' '}
                  <strong>{String(isFavorited)}</strong>
                </dd>
              </div>
              <div>
                <dt className="text-label">Active View &amp; Motion</dt>
                <dd>
                  view: <strong>{view}</strong> · reducedMotion:{' '}
                  <strong>{String(reducedMotion)}</strong>
                </dd>
              </div>
            </dl>
          ) : null}

          <p className="lab-telemetry sc-lab-panel__foot">
            rive: <strong>{status}</strong> · artboards: <strong>7</strong> · reducedMotion:{' '}
            <strong>{String(reducedMotion)}</strong>
          </p>
        </aside>
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {liveStatus}
      </p>
    </div>
  );
}
