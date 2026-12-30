import { useEffect, useState } from "react";                       // ←
import { Link } from "react-router-dom";
import { ArrowRight, HelpCircle, MessageCircleQuestion, Loader2 } from "lucide-react";  // ← Loader2
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";                                         // ← static faqs import hata diya

type FaqItem = { id: number; question: string | null; answer: string | null };  // ←

const Faq = () => {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);                   // ←
  const [loading, setLoading] = useState(true);                      // ←

  useEffect(() => {
    window.scrollTo(0, 0);
    (async () => {                                                   // ←
      try {
        const res = await api.get("/faqs");
        setFaqs(res.data?.data || []);
      } catch (err) {
        console.error("FAQ fetch error:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
          <div
            aria-hidden="true"
            className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-primary-light/70 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -right-24 top-40 h-72 w-72 rounded-full bg-accent-light/80 blur-3xl"
          />

          <div className="section-container relative">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-primary shadow-soft">
                <HelpCircle className="h-4 w-4" />
                Help Center
              </div>
              <h1 className="mb-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Frequently Asked <span className="text-gradient">Questions</span>
              </h1>
              <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Find quick answers about getting started, booking sessions, and learning with Educator Hub.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-20 lg:pb-24">
          <div className="section-container max-w-4xl">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light">
                <MessageCircleQuestion className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Common questions</h2>
                <p className="text-sm text-muted-foreground">Everything you need to know in one place.</p>
              </div>
            </div>

            {/* ← loading / empty states */}
            {loading ? (
              <div className="flex justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : faqs.length === 0 ? (
              <p className="py-10 text-center text-muted-foreground">No FAQs available yet.</p>
            ) : (
              <Accordion type="single" collapsible className="space-y-4">   {/* ← defaultValue hataya */}
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.id}
                    value={String(faq.id)}                                   // ← number → string
                    className="overflow-hidden rounded-2xl border border-border bg-card px-5 shadow-soft transition-shadow data-[state=open]:shadow-elevated sm:px-6"
                  >
                    <AccordionTrigger className="gap-4 py-5 text-left text-base font-semibold text-foreground hover:no-underline sm:py-6 sm:text-lg">
                      <span className="flex items-start gap-3 sm:gap-4">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary-light text-xs font-bold text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{faq.question?.trim()}</span>                  {/* ← trim */}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="whitespace-pre-line pb-6 pl-10 pr-6 text-base leading-7 text-muted-foreground sm:pl-11 sm:pr-10">  {/* ← pre-line */}
                      {faq.answer?.trim()}                                   {/* ← trim */}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}

            <div className="relative mt-10 overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground shadow-elevated lg:p-10">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-primary-foreground/10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-primary-foreground/5"
              />
              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="mb-2 text-2xl font-bold">Still have questions?</h2>
                  <p className="max-w-xl text-primary-foreground/80">
                    Our support team is ready to help you with anything else you need.
                  </p>
                </div>
                <Button
                  asChild
                  size="lg"
                  className="shrink-0 bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Link to="/contact">
                    Contact Us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Faq;