export interface ContactSelectOption {
  value: string;
  label: string;
}

export interface ContactOfficeCard {
  id: string;
  badge: string;
  title: string;
  address: string;
  hours: string;
  coverageNote: string;
}

export interface ContactProofBadge {
  valuePrefix?: string;
  value: string;
  valueSuffix?: string;
  stars?: string;
  starsColor?: string;
  label: string;
}

export interface ContactFaqItem {
  question: string;
  answer: string;
}

export interface ContactPageData {
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
  };
  channels: {
    phoneDisplay: string;
    phoneHref: string;
    emailDisplay: string;
    emailHref: string;
    responseSla: string;
    serviceHours: string;
  };
  offices: ContactOfficeCard[];
  form: {
    title: string;
    subtitle: string;
    submitLabel: string;
    successMessage: string;
    validationErrorMessage: string;
    emailErrorMessage: string;
    serviceOptions: ContactSelectOption[];
    locationOptions: ContactSelectOption[];
  };
  proofs: ContactProofBadge[];
  faqs: {
    eyebrow: string;
    title: string;
    items: ContactFaqItem[];
  };
}
