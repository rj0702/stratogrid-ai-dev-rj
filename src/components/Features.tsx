import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LocateFixed, FileCheck2, CopyCheck, Sparkles, Zap } from 'lucide-react'
import { ReactNode } from 'react'
import { Highlighter } from "./ui/highlighter";

export default function Features() {
    return (
        <section className="py-16 md:py-32 bg-black">
            <div className="@container mx-auto max-w-6xl px-6">
                <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          What Makes Us {" "}
                              <Highlighter action="underline" iterations={4} color="#009966">
                                Different
                              </Highlighter>
        </h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          Our unique approach combines advanced AI with a deep understanding of enterprise needs. Here’s how we deliver value:
        </p>
      </div>
                <div className="flex flex-wrap justify-center gap-6 mx-auto mt-8 md:mt-16 max-w-6xl [--color-background:var(--color-muted)] [--color-card:var(--color-muted)] *:text-center md:mt-16 dark:[--color-muted:var(--color-zinc-900)]">
                    <Card className="group bg-neutral-950">
                        <CardHeader className="pb-3">
                            <CardDecorator>
                                <LocateFixed
                                    className="size-8"
                                    aria-hidden
                                />
                            </CardDecorator>
                            <CardTitle>
                            <h3 className="mt-6">Alignment Mapping</h3>
                            </CardTitle>
                        </CardHeader>

                        <CardContent>
                            <p className=" text-sm">Shows where divisions are in sync, and where they’re drifting.</p>
                        </CardContent>
                    </Card>

                    <Card className="group bg-neutral-950">
                        <CardHeader className="pb-3">
                            <CardDecorator>
                                <FileCheck2
                                    className="size-8"
                                    aria-hidden
                                />
                            </CardDecorator>
                            <CardTitle>
                            <h3 className="mt-6">Compliance at Capture</h3>
                            </CardTitle>
                        </CardHeader>

                        <CardContent>
                            <p className=" text-sm">No retroactive fixes needed.</p>
                        </CardContent>
                    </Card>

                    <Card className="group bg-neutral-950">
                        <CardHeader className="pb-3">
                            <CardDecorator>
                                <Zap
                                    className="size-8"
                                    aria-hidden
                                />
                            </CardDecorator>
                            <CardTitle>
                            <h3 className="mt-6">Self-retraining</h3>
                            </CardTitle>
                        </CardHeader>

                        <CardContent>
                            <p className=" text-sm">Adapts to your evolving Data.</p>
                        </CardContent>
                    </Card>

                    <Card className="group bg-neutral-950">
                        <CardHeader className="pb-3">
                            <CardDecorator>
                                <Sparkles
                                    className="size-8"
                                    aria-hidden
                                />
                            </CardDecorator>
                            <CardTitle>
                            <h3 className="mt-6">Agentic AI Readiness</h3>
                            </CardTitle>
                        </CardHeader>

                        <CardContent>
                            <p className=" text-sm">Unique scoring that recommends automation strategies.</p>
                        </CardContent>
                    </Card>

                    <Card className="group bg-neutral-950">
                        <CardHeader className="pb-3">
                            <CardDecorator>
                                <CopyCheck
                                    className="size-8"
                                    aria-hidden
                                />
                            </CardDecorator>
                            <CardTitle>
                            <h3 className="mt-6">Duplication Detection</h3>
                            </CardTitle>
                        </CardHeader>

                        <CardContent>
                            <p className=" text-sm">Surfaces the same strategic issue across disconnected silos, prompting unified remediation.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}

const CardDecorator = ({ children }: { children: ReactNode }) => (
    <div className="relative mx-auto size-36 duration-200 [--color-border:color-mix(in_oklab,var(--color-white)15%,transparent)] group-hover:bg-white/5 group-hover:[--color-border:color-mix(in_oklab,var(--color-white)20%,transparent)]">
        <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:24px_24px]"
        />
        <div
            aria-hidden
            className="bg-radial to-neutral-950 absolute inset-0 from-transparent to-75%"
        />
        <div className="dark:bg-neutral-950 absolute inset-0 m-auto flex size-12 items-center justify-center ">{children}</div>
    </div>
)
