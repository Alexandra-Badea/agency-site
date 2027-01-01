import { budgets } from "./content";

/** The contact form's fields, checked the same way in the browser and on the server */
export type Enquiry = {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const limits = { name: 100, email: 200, company: 120, message: 4000, messageMin: 20 };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function checkEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!e.name.trim()) errors.name = "Please add your name.";
  else if (e.name.length > limits.name) errors.name = `Please keep your name under ${limits.name} characters.`;

  if (!e.email.trim()) errors.email = "Please add an email address so we can reply.";
  else if (e.email.length > limits.email || !emailPattern.test(e.email.trim())) errors.email = "That email address doesn't look complete.";

  if (e.company.length > limits.company) errors.company = `Please keep this under ${limits.company} characters.`;
  if (e.budget && !budgets.includes(e.budget)) errors.budget = "Please pick one of the options.";

  const message = e.message.trim();
  if (!message) errors.message = "Please tell us a little about what you need.";
  else if (message.length < limits.messageMin) errors.message = "A sentence or two more would help us reply properly.";
  else if (message.length > limits.message) errors.message = `Please keep it under ${limits.message} characters; we can talk through the rest.`;

  return errors;
}
