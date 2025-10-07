import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"

const faqs = [
  {
    question: "What makes Nano Banana different from other AI image editors?",
    answer:
      "Nano Banana uses advanced natural language processing to understand complex editing instructions. Unlike traditional tools, you can describe what you want in plain English, and our AI handles the technical details. We also excel at character consistency and scene preservation.",
  },
  {
    question: "How does the character consistency feature work?",
    answer:
      "Our proprietary AI model is trained to recognize and preserve facial features across multiple edits. This means you can create a series of images with the same character without worrying about inconsistencies - perfect for storytelling, AI influencers, and brand campaigns.",
  },
  {
    question: "Can I use Nano Banana for commercial projects?",
    answer:
      "Yes! All images generated with Nano Banana can be used for commercial purposes. Our Pro and Enterprise plans include full commercial licensing, unlimited generations, and priority support for business users.",
  },
  {
    question: "What file formats are supported?",
    answer:
      "Nano Banana supports all major image formats including JPG, PNG, WebP, and HEIC. You can upload images up to 20MB in size, and we automatically optimize output for web and print use.",
  },
  {
    question: "How fast is the image generation?",
    answer:
      "Most edits are completed in under 2 seconds. Our optimized neural engine runs on cutting-edge GPUs to deliver lightning-fast results without compromising quality. Batch processing is also available for multiple images.",
  },
  {
    question: "Is there an API available?",
    answer:
      "Yes! We offer a comprehensive REST API for developers. Integrate Nano Banana's AI editing capabilities directly into your applications, workflows, or platforms. API access is included with Pro and Enterprise plans.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "We provide email support for all users, with priority support for Pro subscribers. Enterprise customers get dedicated account management, custom training, and 24/7 technical support.",
  },
  {
    question: "Can I try Nano Banana before subscribing?",
    answer:
      "We offer a free tier with 10 generations per month. No credit card required. You can upgrade anytime to unlock unlimited generations and advanced features.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            FAQ
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Everything you need to know about Nano Banana
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border-2 border-border rounded-lg px-6 hover:border-primary/20 transition-colors"
              >
                <AccordionTrigger className="text-left font-semibold hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
