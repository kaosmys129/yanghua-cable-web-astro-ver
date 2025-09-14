'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Link from 'next/link'
import { useTranslations } from 'next-intl'

export default function FAQs() {
    const t = useTranslations('faqs')

    const faqItemIds = ['item1', 'item2', 'item3', 'item4', 'item5'] as const
    const faqItems = faqItemIds.map((id) => ({
        id,
        question: t(`items.${id}.question`),
        answer: t(`items.${id}.answer`),
    }))

    return (
        <section className="bg-muted py-16 md:py-24">
            <div className="mx-auto max-w-5xl px-4 md:px-6">
                <div>
                    <h2 className="text-foreground text-4xl font-semibold">{t('title')}</h2>
                    <p className="text-muted-foreground mt-4 text-balance text-lg">{t('subtitle')}</p>
                </div>

                <div className="mt-12">
                    <Accordion
                        type="single"
                        collapsible
                        className="bg-card ring-foreground/5 rounded-(--radius) w-full border border-transparent px-8 py-3 shadow ring-1">
                        {faqItems.map((item) => (
                            <AccordionItem
                                key={item.id}
                                value={item.id}
                                className="border-dotted">
                                <AccordionTrigger className="cursor-pointer text-base hover:no-underline">{item.question}</AccordionTrigger>
                                <AccordionContent>
                                    <p className="text-base">{item.answer}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    <p className="text-muted-foreground mt-6">
                        {t('contactPrompt')}{' '}
                        <Link
                            href="#"
                            className="text-primary font-medium hover:underline">
                            {t('customerSupportTeam')}
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
}