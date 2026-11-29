// Public, approved records only. Keep confidential drafts or unpublished studies outside the client bundle.
// Note: This module is imported directly by vite.config.js and Node tests — keep binary image imports in MotionShared.jsx.

export const motionProjects = [
  {
    slug: 'sketchcart',
    index: 'M01',
    featured: true,
    accent: '#f55724',
    title: 'SketchCart — Tactile Sketchbook Shopping Experience',
    shortTitle: 'SketchCart',
    subtitle: 'Hand-Drawn Commerce, Driven by Rive & React',
    classification: 'Flagship Interactive Product Study',
    status: 'published',
    tags: ['Rive', 'View Models', 'State Machines', 'React'],
    description:
      'A sketchbook-inspired shopping experience pairing hand-drawn paper surfaces with seven reusable Rive artboards inside one shared asset, bound to accessible React controls.',
    creator: {
      name: 'Timi',
      role: 'Rive Animator, Motion Designer & Creative Technologist',
      contribution:
        'Visual direction, hand-drawn SVG/paper assets, all seven Rive artboards & State Machines, View Model data binding, and accessible React integration.',
    },
    demo: {
      mode: 'rive',
      url: 'https://sketchcart.vercel.app/',
      embeddable: false,
      riveAsset: '/rive/sketchcart.riv',
      posterKey: 'sketchcart',
      posterAlt:
        'SketchCart live app: hand-drawn Nova Headphones sticker on ruled notebook paper with Cream, Black, and Purple color swatches, quantity stepper, lime Add to cart button, and coral favorite heart.',
      posterCaption: 'SketchCart / Flagship Interactive Product Study',
      previewNote:
        'Powered directly by the production SketchCart Rive asset—zero iframe, lazy-loaded, and paired with native HTML accessibility controls.',
    },
    overview: {
      eyebrow: '01 / The Concept',
      heading: ['Turn a routine tap', 'into a tactile moment.'],
      paragraphs: [
        'Ordinary shopping interfaces feel flat and transactional. SketchCart asks what happens when every tap feels like pressing a torn-paper button, peeling a sticker, or flipping a sketchbook page.',
        'Rather than decorating a storefront with disconnected loops, seven reusable Rive artboards share one production .riv file and respond directly to real React commerce state.',
      ],
    },
    walkthroughHeading: 'Pick a shade. Dial quantity. Feel the snap.',
    walkthrough: [
      {
        title: 'Switch colorways',
        body: 'Select Cream, Black, or Purple. ColorSwatch confirms selection while ProductSticker animates cleanly across variants.',
      },
      {
        title: 'Step quantity',
        body: 'Increment or decrement with PaperQuantityStepper—minus locks at 1 while the counter rolls with tactile feedback.',
      },
      {
        title: 'Add to cart',
        body: 'Press the torn-paper lime PaperButton to add Nova Headphones and fire the cart icon’s bump animation and coral badge.',
      },
      {
        title: 'Save favorite',
        body: 'Toggle the heart PaperIconButton for instant coral fill feedback and accessible aria-pressed state.',
      },
    ],
    implementationHeading: ['One shared .riv file.', 'Seven reusable artboards.'],
    capabilities: [
      {
        title: 'Single-file multi-artboard architecture',
        body: 'One preloaded .riv binary serves seven interactive artboards through a shared React useRiveFile provider.',
      },
      {
        title: 'View Model data binding',
        body: 'Every artboard binds cleanly via autoBind and View Model inputs—variantIndex, triggers, hover/press booleans, and reducedMotion.',
      },
      {
        title: 'Native HTML accessibility parity',
        body: 'Rive canvases sit inside aria-hidden visual surfaces while real buttons, radio groups, and live regions own keyboard focus and semantics.',
      },
    ],
    components: [
      {
        title: 'ProductSticker',
        artboard: 'ProductSticker',
        stateMachine: 'StickerStateMachine',
        body: 'Hero Nova Headphones sticker animating across Cream, Black, and Purple variants via switchTrigger and a synchronized 95ms variantIndex handoff.',
      },
      {
        title: 'ColorSwatch',
        artboard: 'ColorSwatch',
        stateMachine: 'SwatchStateMachine',
        body: 'Three tactile color tiles communicating hover, press, and active selection with a crisp green ring and check badge.',
      },
      {
        title: 'PaperQuantityStepper',
        artboard: 'PaperQuantityStepper',
        stateMachine: 'QuantityStepperStateMachine',
        body: 'Dual-action paper pill with independent plus/minus hover states, step triggers, and a disabled minimum boundary at 1.',
      },
      {
        title: 'PaperButton (Primary)',
        artboard: 'PaperButton',
        stateMachine: 'ButtonStateMachine',
        body: 'Torn-paper lime primary CTA with tactile press depth, hover anticipation, and pressTrigger snap on Add to Cart and Checkout.',
      },
      {
        title: 'SecondaryPaperButton',
        artboard: 'SecondaryPaperButton',
        stateMachine: 'ButtonStateMachine',
        body: 'Neutral paper secondary CTA sharing the same ButtonStateMachine contract for supporting actions like Continue Shopping.',
      },
      {
        title: 'PaperIconButton',
        artboard: 'PaperIconButton',
        stateMachine: 'IconButtonStateMachine',
        body: 'Parameterized icon button (iconType 0/1/2) driving Back, Cart (with bumpTrigger), and Favorite (with coral isActive state).',
      },
      {
        title: 'OrderCelebration',
        artboard: 'OrderCelebration',
        stateMachine: 'OrderCelebrationStateMachine',
        body: 'Post-checkout celebratory illustration welcoming completed orders while honoring the user’s reducedMotion preference.',
      },
    ],
    responsibilities: {
      rive: {
        title: 'Rive owns tactile feel and visual state.',
        paragraphs: [
          'All seven artboards live in one production .riv file loaded once via useRiveFile. State Machines and View Models handle spring compression, sticker swaps, icon bumps, and reduced-motion stillness.',
        ],
      },
      code: {
        title: 'React owns domain state and accessibility.',
        paragraphs: [
          'Rive listeners are disabled on the canvas (shouldDisableRiveListeners: true). Native HTML buttons, radio groups, keyboard handlers, and aria-live announcements drive every View Model input deterministically.',
        ],
      },
    },
    inspectorSummary: [
      { label: 'Asset Architecture', value: '1 shared .riv · 7 artboards' },
      { label: 'Binding Layer', value: 'useRiveFile + View Models' },
      { label: 'Accessibility', value: 'Native HTML + reducedMotion VM' },
    ],
    viewModelContract: [
      {
        property: 'variantIndex · switchTrigger · reducedMotion',
        owner: 'ProductSticker (StickerStateMachine)',
        drivenBy: 'Selected colorway + 95ms sync timer',
        response: 'Swaps Nova Headphones sticker smoothly between Cream (0), Black (1), and Purple (2).',
      },
      {
        property: 'variantIndex · isSelected · isHovered · isPressed · reducedMotion',
        owner: 'ColorSwatch (SwatchStateMachine)',
        drivenBy: 'Native radiogroup selection & pointer/focus state',
        response: 'Compresses swatch tile and highlights active colorway with ring and checkmark.',
      },
      {
        property: 'isMinusDisabled · isPlusHovered · isMinusHovered · plusStepTrigger · minusStepTrigger · reducedMotion',
        owner: 'PaperQuantityStepper (QuantityStepperStateMachine)',
        drivenBy: 'Quantity state (1–9) & stepper button events',
        response: 'Animates left/right press edges, disables minus at 1, and pairs with rolling digits.',
      },
      {
        property: 'isPressed · isHovered · isDisabled · pressTrigger',
        owner: 'PaperButton (ButtonStateMachine)',
        drivenBy: 'Primary CTA button pointer & keyboard events',
        response: 'Delivers torn-paper lime compression and tactile release snap on Add to Cart.',
      },
      {
        property: 'isPressed · isHovered · isDisabled · pressTrigger',
        owner: 'SecondaryPaperButton (ButtonStateMachine)',
        drivenBy: 'Secondary CTA button pointer & keyboard events',
        response: 'Mirrors primary tactile physics in a neutral paper surface for secondary actions.',
      },
      {
        property: 'iconType · isHovered · isPressed · pressTrigger · isActive · bumpTrigger · reducedMotion',
        owner: 'PaperIconButton (IconButtonStateMachine)',
        drivenBy: 'Back (0), Cart bump (1), and Favorite toggle (2)',
        response: 'Bumps the shopping cart when items are added and toggles coral heart fill.',
      },
      {
        property: 'reducedMotion',
        owner: 'OrderCelebration (OrderCelebrationStateMachine)',
        drivenBy: 'Order confirmation mount & prefers-reduced-motion',
        response: 'Plays celebratory checkout feedback or holds a clean static confirmation pose.',
      },
    ],
    accessibility: {
      heading: ['Playful on the surface.', 'Semantic underneath.'],
      paragraphs: [
        'Every Rive canvas sits inside an aria-hidden wrapper with internal Rive listeners disabled. Real <button> and role="radio" controls own keyboard navigation, focus rings, and screen-reader announcements.',
        'All interactive artboards accept a reducedMotion View Model boolean synced to prefers-reduced-motion, ensuring calm, predictable state changes without losing visual clarity.',
      ],
    },
    limitations: [
      'A personal flagship product-interaction study built to demonstrate Rive + React craft—payments, promo codes, and order tracking in the standalone demo are simulated.',
      'The portfolio playground focuses on core product interactions using the shared production .riv asset; visit the live SketchCart app to explore the full cart and checkout celebration.',
    ],
  },
  {
    slug: 'drag-to-cart',
    index: 'M02',
    featured: false,
    accent: '#667042',
    title: 'Drag to Cart — Interactive Shopping Experience',
    shortTitle: 'Drag to Cart',
    subtitle: 'Interactive Shopping Experience',
    classification: 'Interaction Experiment',
    status: 'published',
    tags: ['Rive', 'View Models', 'State Machines', 'Vanilla JS'],
    description:
      'A playful shopping interaction built with three independent Rive components, coordinated through View Model data binding and vanilla JavaScript.',
    creator: {
      name: 'Timi',
      role: 'Rive Animator & Interactive Motion Designer',
      contribution:
        'Rive component animation, interaction design, View Model data binding, and vanilla JavaScript integration.',
    },
    demo: {
      mode: 'external',
      url: 'https://cwt-drag-to-cart.vercel.app/',
      embeddable: true,
      riveAsset: null,
      posterKey: 'drag-to-cart',
      posterAlt:
        'Drag to Cart live app: a wireless headphones product card beside a shopping bag drop zone, with Add to bag and Reset controls.',
      posterCaption: 'Drag to Cart / Live interactive shopping study',
      previewNote:
        'Activate the inline preview below to interact directly, or open the standalone experiment in a new tab.',
    },
    overview: {
      eyebrow: '01 / Overview',
      heading: ['Make the action', 'feel understood.'],
      paragraphs: [
        'This personal, educational experiment explores a familiar shopping action: moving a product into a bag. The aim is to make pickup, acceptance, and completion legible through motion.',
        'Three independent Rive components work together. Their visual responses form one experience, while JavaScript coordinates the shared application state.',
        'It is an interaction study, not a client commission or a production storefront.',
      ],
    },
    walkthroughHeading: 'Pick up. Move. Let go.',
    walkthrough: [
      {
        title: 'Pick up',
        body: 'Press and hold the headphones to begin the interaction.',
      },
      {
        title: 'Move over',
        body: 'Bring the product into the drop zone and watch its visual feedback.',
      },
      {
        title: 'Let go',
        body: 'Release over the drop zone to add the product. Success feedback appears in the product’s home slot.',
      },
      {
        title: 'Try another way',
        body: 'Use “Add to bag” for the button-based alternative, or “Reset” to return to the starting state.',
      },
    ],
    implementationHeading: ['Three components.', 'One shared interaction.'],
    capabilities: [
      {
        title: 'Interactive product motion',
        body: 'Product movement, drop feedback, and success animation turn a shopping action into a responsive experience.',
      },
      {
        title: 'View Model data binding',
        body: 'Application state is communicated to independent Rive components through their bound data.',
      },
      {
        title: 'Multi-instance coordination',
        body: 'Vanilla JavaScript coordinates the product, drop zone, and feedback as one interaction.',
      },
    ],
    components: [
      {
        title: 'Product Card',
        body: 'The draggable product and its motion. It gives the product a visual response as the visitor picks it up and moves it.',
      },
      {
        title: 'Drop Zone',
        body: 'Active, hover, acceptance, and reset feedback. It communicates where the product can go and whether the action has been accepted.',
      },
      {
        title: 'Feedback',
        body: 'The success animation lives in the stationary product home slot. It is separate from the product being dragged and the receiving drop zone.',
      },
    ],
    responsibilities: {
      rive: {
        title: 'Rive handles the visual response.',
        paragraphs: [
          'The assets contain the component animation and visual states. View Model data binding connects those responses to values controlled by the application.',
        ],
      },
      code: {
        title: 'JavaScript coordinates the experience.',
        paragraphs: [
          'Vanilla JavaScript maintains shared application state and coordinates updates across the independent Rive instances. This is the connection between the product, drop-zone feedback, and success animation—not a single shared Rive canvas.',
          'The live preview loads on demand only when activated, keeping the case study fast and readable on first paint.',
        ],
      },
    },
    inspectorSummary: [
      { label: 'Runtime Pattern', value: '3 Independent Rive Instances' },
      { label: 'Binding Layer', value: 'View Models + Vanilla JS' },
      { label: 'Fallback Controls', value: 'Add to bag / Reset buttons' },
    ],
    viewModelContract: [
      {
        property: 'Product Pickup / Drag',
        owner: 'Product Card (.riv)',
        drivenBy: 'Pointer & drag events',
        response: 'Tactile lift, tilt, and pickup feedback while moving toward the bag.',
      },
      {
        property: 'Drop-Zone Active / Hover / Accept',
        owner: 'Drop Zone (.riv)',
        drivenBy: 'Shared JS drop-target state',
        response: 'Highlights target readiness, reacts on hover, and confirms receipt.',
      },
      {
        property: 'Completion / Reset',
        owner: 'Home Slot Feedback (.riv)',
        drivenBy: 'Bag count & reset controller',
        response: 'Plays completion feedback in the stationary product slot and restores cleanly.',
      },
    ],
    accessibility: {
      heading: ['More than', 'one way in.'],
      paragraphs: [
        'The standalone experience provides “Add to bag” and “Reset” buttons alongside dragging. Use Tab to reach these controls and Enter or Space to activate them.',
        'Product and drop-zone placement adapts to the available screen space. Touch interaction, keyboard alternatives, and clear status feedback are essential considerations for a draggable interface.',
        'This case study loads a lightweight still poster first so reading requires no animation or dragging. Visitors can activate the live preview on demand or open the standalone application directly.',
      ],
    },
    limitations: [
      'A single-product educational prototype. It demonstrates interaction and visual feedback, not payment processing, inventory, or a complete commerce system. No client outcomes or commercial performance claims are attached to this work.',
      'The live application is hosted separately. If it is unavailable or blocked from inline embedding, the screenshot, technical explanation, and external link remain available here.',
    ],
  },
];

export const motionCapabilities = [
  {
    id: 'state-machines',
    number: '01',
    title: 'State Machine Orchestration',
    body: 'Designing responsive state transitions that handle interruptions, hover/drag tension, and crisp visual confirmation without jarring jumps.',
    proofSlug: 'sketchcart',
    proofLabel: 'See it in SketchCart',
    preset: { active: true, progress: 65, status: 'Hovering target' },
  },
  {
    id: 'view-models',
    number: '02',
    title: 'View Model Data Binding',
    body: 'Connecting structured View Model properties directly to application state so UI logic drives animation cleanly without fragile string hacks.',
    proofSlug: 'drag-to-cart',
    proofLabel: 'See it in Drag to Cart',
    preset: { active: true, progress: 40, status: 'Bound to app state' },
  },
  {
    id: 'character-rigging',
    number: '03',
    title: 'Character Rigging & Expression',
    body: 'Bringing mascots and original characters to life with constraints, gaze tracking, and expressive reactions that feel alive inside real products.',
    proofHref: '#motion-tutorials',
    proofLabel: 'Watch Pa Yanribo rigging breakdown',
    preset: { active: false, progress: 25, status: 'Expressive idle' },
  },
  {
    id: 'react-integration',
    number: '04',
    title: 'React & Frontend Integration',
    body: 'Shipping production-ready interactive components with accessible keyboard controls, reduced-motion safeguards, and viewport-aware performance.',
    proofSlug: 'sketchcart',
    proofLabel: 'Explore SketchCart engineering',
    preset: { active: true, progress: 100, status: 'Confirmed in cart' },
  },
];

export const publishedMotionProjects = motionProjects.filter(
  (project) => project.status === 'published',
);

export const getMotionProject = (slug) =>
  publishedMotionProjects.find((project) => project.slug === slug);

export const motionInquiryHref = (slug) =>
  `/start-a-project?service=motion${
    getMotionProject(slug) ? `&project=${encodeURIComponent(slug)}` : ''
  }`;
