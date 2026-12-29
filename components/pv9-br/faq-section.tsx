import * as Accordion from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"
import { FAQ_ITEMS } from "./data"

export function FaqSection() {
  return (
    <section className="section-padding bg-paper" id="duvidas">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <p className="section-kicker text-technical">Antes de começar</p>
          <h2 className="section-title text-forest">Ainda tem alguma dúvida?</h2>
          <p className="section-copy mt-4">Reunimos as perguntas mais comuns para ajudar na sua decisão.</p>
        </div>
        <Accordion.Root type="single" collapsible className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, index) => (
            <Accordion.Item
              key={item.question}
              value={`item-${index}`}
              className="rounded-xl border border-border bg-card px-4"
            >
              <Accordion.Header className="flex">
                <Accordion.Trigger className="flex flex-1 items-center justify-between cursor-pointer transition-all text-left [&[data-state=open]>svg]:rotate-180 gap-4 py-4 font-display text-sm font-bold leading-snug text-forest hover:no-underline">
                  {item.question}
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"
                    aria-hidden="true"
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <div className="pb-4 pt-0 font-body text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
