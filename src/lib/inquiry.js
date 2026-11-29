import { getMotionProject } from '../content/motion.js';

export const motionEnquiryTypes = [
  'Remote-job opportunity',
  'Contract opportunity',
  'Freelance Rive animation',
  'Interactive product motion',
  'Character animation',
];

const motionEnquiryPrefillMap = {
  remote: 'Remote-job opportunity',
  contract: 'Contract opportunity',
  rive: 'Freelance Rive animation',
  product: 'Interactive product motion',
  character: 'Character animation',
};

export const studioOfferMap = {
  'story-project': {
    label: 'Story Project',
    bringing: 'An existing story or IP',
    destinations: ['Interactive Experience', 'Film / Motion'],
  },
  'world-sprint': {
    label: 'World Sprint',
    bringing: 'An idea',
    destinations: ['Interactive Experience', 'Not sure — help me figure it out'],
  },
  'story-world': {
    label: 'Story World',
    bringing: 'A brand or product',
    destinations: ['Interactive Experience', 'Film / Motion', 'Story / Comic'],
  },
};

export function getInquiryContext(search) {
  const params = new URLSearchParams(search);
  const service = params.get('service');
  const type = params.get('type');
  const hasStudioType = Boolean(type && Object.hasOwn(studioOfferMap, type));
  const isMotion = service === 'motion' || (service === null && !hasStudioType);

  return {
    isMotion,
    project: isMotion ? getMotionProject(params.get('project'))?.slug ?? null : null,
  };
}

export function getMotionEnquiryPrefill(search) {
  const params = new URLSearchParams(search);
  const key = params.get('enquiry');
  return key && Object.hasOwn(motionEnquiryPrefillMap, key)
    ? motionEnquiryPrefillMap[key]
    : '';
}

export function getStudioOfferContext(search) {
  const params = new URLSearchParams(search);
  const type = params.get('type');
  return type && Object.hasOwn(studioOfferMap, type)
    ? { type, ...studioOfferMap[type] }
    : null;
}

export function validateForm(formState, isMotion = false) {
  const errors = {};
  if (isMotion) {
    if (!motionEnquiryTypes.includes(formState.enquiryType)) {
      errors.enquiryType = 'Choose an enquiry type.';
    }
  } else {
    if (!formState.around) errors.around = 'Choose what we are building around.';
    if (!formState.bringing) errors.bringing = 'Choose what you are bringing.';
    if (!formState.destinations.length) {
      errors.destinations = 'Choose at least one possible direction.';
    }
  }
  if (!formState.name.trim()) errors.name = 'Enter your name.';
  if (!formState.email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!formState.description.trim()) {
    errors.description = isMotion
      ? 'Tell us about the project or opportunity.'
      : 'Tell us a little about the project.';
  }
  return errors;
}

export function buildInquiryPayload(
  formState,
  honeypotValue,
  context = { isMotion: false, project: null },
) {
  return {
    ...(context.isMotion
      ? {
          Service: 'Motion',
          'Enquiry type': formState.enquiryType,
          'Related project': getMotionProject(context.project)?.title ?? 'General motion enquiry',
        }
      : {
          'What are we building around?': formState.around,
          'What are you bringing?': formState.bringing,
          'Where could it go?': formState.destinations.join(', '),
        }),
    'Your name': formState.name.trim(),
    'Email address': formState.email.trim(),
    'Organization / brand': formState.organization.trim() || 'Not provided',
    [context.isMotion ? 'Project or opportunity' : 'Tell us about your project']:
      formState.description.trim(),
    [context.isMotion ? 'Timeline / start date' : 'Project timeline']:
      formState.timeline || 'Not provided',
    [context.isMotion ? 'Budget / compensation context' : 'Budget context']:
      formState.budget || 'Not provided',
    email: formState.email.trim(),
    _replyto: formState.email.trim(),
    _gotcha: honeypotValue,
  };
}
