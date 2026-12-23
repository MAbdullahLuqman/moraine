import { z } from 'zod'

const useCaseSchema = z.object({
  slug: z.string(),
  name: z.string(),
  title: z.string(),
  description: z.string(),
  answer: z.string(),
  situation: z.string(),
  steps: z.array(z.string()).length(3),
  limitation: z.string(),
  question: z.string(),
  faqAnswer: z.string(),
  reviewedAt: z.string(),
  status: z.enum(['published', 'draft']),
})

export const useCases = useCaseSchema.array().parse([
  {
    slug: 'developers',
    name: 'Developers',
    title: 'Move debugging conversations between AI assistants | Moraine',
    description:
      'Carry a debugging thread, its decisions and supported files to another AI assistant. Review code and context before sending.',
    answer:
      'Moraine can prepare a development conversation in desktop Chrome for another supported assistant. Use Full chat when exact errors, code and earlier decisions matter; use Brief when a shorter summary is enough.',
    situation:
      'You have narrowed down a bug over several prompts. The final answer makes sense only alongside the stack trace, attempted fixes and code you shared earlier.',
    steps: [
      'Open the debugging conversation in desktop Chrome and select it with Moraine.',
      'Choose Full chat for exact snippets and error messages, or Brief for a shorter handoff. Select supported files if needed.',
      'Drop the prepared context into the destination assistant. Check code formatting and file selection before you send.',
    ],
    limitation:
      'Code blocks and file handling can vary by destination. Review the draft and reattach any missing files manually. Moraine does not run your code or verify the new assistant’s answer.',
    question: 'Should I use Full chat or Brief for debugging?',
    faqAnswer:
      'Use Full chat when the sequence of attempts, exact errors or code is essential. Brief is useful when the destination only needs the main issue and decisions so far.',
    reviewedAt: '2026-12-21',
    status: 'published',
  },
  {
    slug: 'researchers',
    name: 'Researchers',
    title: 'Continue research conversations across AI assistants | Moraine',
    description:
      'Keep earlier research questions, notes and supported attachments in view when you switch AI assistants.',
    answer:
      'Moraine helps move a research conversation into another supported assistant from desktop Chrome. Full chat preserves the visible sequence of questions and answers; Brief prepares a shorter handoff.',
    situation:
      'A research thread has evolved through several questions. Your next assistant needs the original question, the directions you ruled out and the sources you want to inspect further.',
    steps: [
      'Select the research conversation you want to continue.',
      'Choose Full chat if the exact wording and source discussion matters. Select supported attachments for the handoff.',
      'Review the draft in the destination assistant, then send it and verify any citations or factual claims yourself.',
    ],
    limitation:
      'Moving a conversation does not validate sources or citations. Destination assistants may handle links, formatting and attachments differently; reattach files when required.',
    question: 'Will Moraine verify my research sources?',
    faqAnswer:
      'No. Moraine prepares context for a handoff. You should open the original sources and verify quotations, dates and conclusions independently.',
    reviewedAt: '2026-12-21',
    status: 'published',
  },
  {
    slug: 'everyday-users',
    name: 'Everyday users',
    title: 'Continue an AI chat without rewriting the prompt | Moraine',
    description:
      'Take a useful planning or writing conversation to another AI assistant, with a chance to review the draft before sending.',
    answer:
      'Moraine prepares an existing chat for another supported AI assistant in desktop Chrome. You can carry the Full chat or a shorter Brief, then review what appears before pressing Send.',
    situation:
      'You are halfway through planning a trip, drafting a letter or comparing options. Starting a new assistant from a blank prompt means repeating the background and decisions.',
    steps: [
      'Open the conversation you want to continue.',
      'Choose Full chat to retain the sequence, or Brief to carry the main points. Include supported files if they matter.',
      'Drop the draft into the other assistant, read it and send only when it looks right.',
    ],
    limitation:
      'A new assistant may respond differently to the same context. Supported files and formatting vary, and you remain responsible for reviewing the draft before sending.',
    question: 'Does Moraine send the conversation automatically?',
    faqAnswer:
      'No. Moraine prepares the handoff; you inspect the draft and press Send yourself.',
    reviewedAt: '2026-12-21',
    status: 'published',
  },
  {
    slug: 'organisations',
    name: 'Organisations',
    title: 'Evaluate AI conversation handoffs for your organisation | Moraine',
    description:
      'Explore browser based conversation handoffs for teams, including review steps, attachment limits and privacy questions.',
    answer:
      'Moraine offers a browser based handoff that a person reviews before sending to another supported assistant. Organisations should evaluate approved assistant use, attachment handling and data policy before adopting it for team workflows.',
    situation:
      'Different teams use different AI assistants, while useful context sits inside individual conversations. A repeatable handoff needs clear review and usage rules.',
    steps: [
      'Identify which assistants and conversation types your organisation allows.',
      'Test a representative, non-sensitive handoff with Full chat and Brief, including supported files.',
      'Review the destination draft, document any formatting or attachment gaps and decide on an internal usage policy.',
    ],
    limitation:
      'Managed Teams and Enterprise features, service terms and pricing are pending founder confirmation. Do not assume central administration, compliance certifications or an enterprise contract is available.',
    question: 'Is there a managed Teams or Enterprise plan?',
    faqAnswer:
      'The commercial offer and managed capabilities are still being confirmed. Contact Moraine to discuss your requirements rather than relying on an unpublished plan.',
    reviewedAt: '2026-12-21',
    status: 'published',
  },
])
