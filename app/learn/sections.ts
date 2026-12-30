/**
 * README CONTENT
 *
 * To edit the Learn more page, change the text below.
 * To add a section, add another object to README_SECTIONS:
 * - title: the section heading
 * - blocks: paragraphs, subheadings, or lists
 *
 * Paragraph: { type: 'paragraph', text: '...' }
 * Subheading: { type: 'subheading', text: '...' }
 * List: { type: 'list', ordered: false, items: ['...', '...'] }
 */

export type ReadmeBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }

export type ReadmeSection = {
  title: string
  blocks: ReadmeBlock[]
}

export const README_SECTIONS: ReadmeSection[] = [
  {
    title: 'The whole idea',
    blocks: [
      {
        type: 'paragraph',
        text: 'Start with one specific thing you want your model to do. Maybe it sorts stuff into categories, spots patterns, or answers a very particular kind of question. Give it examples, train it, see where it messes up, then make it better.'
      },
      {
        type: 'paragraph',
        text: "You're here to learn how models actually learn by building something real. You don't need to make the next ChatGPT. Small and focused is totally the point."
      }
    ]
  },
  {
    title: 'Pick your path',
    blocks: [
      { type: 'subheading', text: 'Build from scratch' },
      {
        type: 'paragraph',
        text: 'Start with a blank slate and make a small model for your task. Choose an approach, put together some training examples, train it, and check how well it does.'
      },
      { type: 'subheading', text: 'Fine-tune an existing model' },
      {
        type: 'paragraph',
        text: "Got a model that's already close to what you need? Give it a more specific job. Prepare a focused dataset, fine-tune it, and compare what it could do before and after."
      },
      {
        type: 'paragraph',
        text: 'Either route works. Pick the one that fits your idea best.'
      }
    ]
  },
  {
    title: 'How it works',
    blocks: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Come up with an idea and start building your model.',
          'Track the time you spend working on your project.',
          'Send in your project and tracked hours for review.',
          'Get tokens for approved hours and spend them in the Prompted Store.'
        ]
      },
      {
        type: 'paragraph',
        text: 'The proposed rate is 5 tokens per approved hour. So, 10 approved hours would get you 50 tokens.'
      },
      {
        type: 'paragraph',
        text: "Hours aren't auto-approved, though. Your submission needs to show actual work and progress on your Prompted project."
      }
    ]
  },
  {
    title: 'Tracking your time',
    blocks: [
      {
        type: 'paragraph',
        text: "Kairos is our preferred time tracker, but Hackatime can also be used. We'll share the full rules for eligible work and reviews before the program kicks off."
      },
      {
        type: 'paragraph',
        text: 'That can include building your model, preparing data, training, testing, debugging, and writing down what you learned.'
      }
    ]
  },
  {
    title: "What's in the Store?",
    blocks: [
      {
        type: 'paragraph',
        text: 'Tokens are meant to help you keep building. The plan is to have things like:'
      },
      {
        type: 'list',
        items: [
          'AI subscriptions and software.',
          'Hardware, like tablets and Framework laptops.',
          'Grants for cool projects.'
        ]
      },
      {
        type: 'paragraph',
        text: "The catalogue, availability, and token prices are still being figured out. We'll post the confirmed details before the program starts."
      }
    ]
  },
  {
    title: 'Do I need a monster PC?',
    blocks: [
      {
        type: 'paragraph',
        text: "Nope. Start small and work with the hardware you've got. Depending on your model and task, plenty of experiments can run on a regular computer."
      }
    ]
  },
  {
    title: 'Quick questions',
    blocks: [
      { type: 'subheading', text: 'Do I need to know machine learning already?' },
      { type: 'paragraph', text: "Nope. Learn the basics as you build. That's the fun part." },
      { type: 'subheading', text: 'Does it have to be a language model?' },
      { type: 'paragraph', text: 'Not at all. Classifiers, small neural networks, and other specialized models are welcome too.' },
      { type: 'subheading', text: 'Can I use a model that already exists?' },
      { type: 'paragraph', text: 'Yep. Fine-tuning or specializing an existing model is one of the ways to take part.' },
      { type: 'subheading', text: 'Can I keep my first project simple?' },
      { type: 'paragraph', text: 'Please do. A small project that works is a great place to start.' }
    ]
  }
]
