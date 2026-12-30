export type ServiceInterest =
  | 'growth-marketing'
  | 'digital-products'
  | 'ai-automation'
  | 'not-sure';

export interface EnquiryInput {
  name: string;
  email: string;
  interest: string;
  message: string;
  company?: string;
  phone?: string;
  budget?: string;
  timeline?: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  interest?: string;
  message?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationErrors;
  sanitized: EnquiryInput;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VALID_INTERESTS: ReadonlySet<string> = new Set([
  'growth-marketing',
  'digital-products',
  'ai-automation',
  'not-sure',
]);

export function validateEnquiry(input: EnquiryInput): ValidationResult {
  const sanitized: EnquiryInput = {
    name: (input.name ?? '').trim(),
    email: (input.email ?? '').trim(),
    interest: (input.interest ?? '').trim(),
    message: (input.message ?? '').trim(),
    company: (input.company ?? '').trim(),
    phone: (input.phone ?? '').trim(),
    budget: (input.budget ?? '').trim(),
    timeline: (input.timeline ?? '').trim(),
  };

  const errors: ValidationErrors = {};

  if (sanitized.name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (sanitized.name.length > 120) {
    errors.name = 'Name must be 120 characters or fewer.';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(sanitized.email) || sanitized.email.length > 160) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).';
  }

  if (!sanitized.interest || !VALID_INTERESTS.has(sanitized.interest)) {
    errors.interest = 'Please select a service area or choose "Not sure yet".';
  }

  if (sanitized.message.length < 15) {
    errors.message = 'Please share a brief summary of your project (at least 15 characters).';
  } else if (sanitized.message.length > 2000) {
    errors.message = 'Project summary must be 2,000 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export interface FilterableCase {
  slug: string;
  categories: readonly string[];
}

export function filterCases<T extends FilterableCase>(
  cases: readonly T[],
  activeCategory: string
): T[] {
  if (!activeCategory || activeCategory === 'all') {
    return [...cases];
  }
  return cases.filter((item) => item.categories.includes(activeCategory));
}
