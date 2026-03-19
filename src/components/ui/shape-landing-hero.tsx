import { motion, Variants } from "motion/react";
import { Link } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { Button } from "@/src/components/ui/button";

function ElegantShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-black/[0.15]",
}: {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
}) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: -150,
                rotate: rotate - 15,
            }}
            animate={{
                opacity: 1,
                y: 0,
                rotate: rotate,
            }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96] as [number, number, number, number],
                opacity: { duration: 1.2 },
            }}
            className={cn("absolute", className)}
        >
            <motion.div
                animate={{
                    y: [0, 25, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                }}
                style={{
                    width,
                    height,
                }}
                className="relative"
            >
                <div
                    className={cn(
                        "absolute inset-0 rounded-full overflow-hidden",
                        "border-[2px] border-black/[0.12]",
                        "shadow-[0_4px_24px_0_rgba(0,0,0,0.06)]"
                    )}
                >
                    <div
                        className={cn(
                            "absolute inset-[-2px] bg-gradient-to-r to-transparent",
                            gradient
                        )}
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.02),transparent_70%)]" />
                </div>
            </motion.div>
        </motion.div>
    );
}

function HeroGeometric({
    title1 = "Vaš brend,",
    title2 = "na keramici i staklu.",
}: {
    title1?: string;
    title2?: string;
}) {
    const fadeUpVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                delay: 0.5 + i * 0.2,
                ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
            },
        }),
    };

    return (
        <div className="relative min-h-[100vh] sm:min-h-[95vh] md:min-h-[88vh] w-full flex items-center justify-center overflow-hidden bg-[var(--color-paper)]">
            {/* Background Glows */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF5A36]/[0.15] via-transparent to-amber-500/[0.15] blur-3xl opacity-70" />

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <ElegantShape
                    delay={0.3}
                    width={600}
                    height={140}
                    rotate={12}
                    gradient="from-[#FF5A36]/[0.45]"
                    className="left-[-25%] md:left-[-5%] top-[15%] md:top-[20%]"
                />

                <ElegantShape
                    delay={0.5}
                    width={500}
                    height={120}
                    rotate={-15}
                    gradient="from-amber-400/[0.45]"
                    className="right-[-20%] md:right-[0%] top-[65%] md:top-[75%]"
                />

                <ElegantShape
                    delay={0.4}
                    width={300}
                    height={80}
                    rotate={-8}
                    gradient="from-[#FF5A36]/[0.35]"
                    className="left-[-10%] md:left-[10%] bottom-[15%] md:bottom-[15%]"
                />

                <ElegantShape
                    delay={0.6}
                    width={250}
                    height={70}
                    rotate={20}
                    gradient="from-amber-500/[0.35]"
                    className="right-[5%] md:right-[20%] top-[10%] md:top-[12%]"
                />

                <ElegantShape
                    delay={0.7}
                    width={180}
                    height={50}
                    rotate={-25}
                    gradient="from-stone-500/[0.4]"
                    className="left-[10%] md:left-[25%] top-[5%] md:top-[8%]"
                />
            </div>

            <div className="relative z-10 container mx-auto px-4 md:px-6 py-20 md:py-24">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        custom={1}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-8 md:mb-12 tracking-tight leading-[1.2] sm:leading-[1.1]">
                            <span className="bg-clip-text text-transparent bg-gradient-to-b from-[var(--color-charcoal)] to-[var(--color-charcoal)]/80">
                                {title1}
                            </span>
                            <br />
                            <span
                                className={cn(
                                    "bg-clip-text text-transparent bg-gradient-to-r from-[#FF5A36] via-[#FF5A36] to-amber-600 drop-shadow-md"
                                )}
                            >
                                {title2}
                            </span>
                        </h1>
                    </motion.div>

                    <motion.div
                        custom={2}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <p className="text-base sm:text-xl md:text-2xl text-stone-600 mb-12 leading-relaxed font-light tracking-wide max-w-2xl mx-auto px-4">
                            Vrhunska direktna štampa na čašama, šoljama, tanjirima i keramici.
                            Termička obrada u profesionalnim pećima garantuje trajnost i otpornost.
                        </p>
                    </motion.div>

                    <motion.div
                        custom={3}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col sm:flex-row items-center justify-center gap-5"
                    >
                        <Button
                            asChild
                            size="lg"
                            className="bg-[var(--color-action)] hover:bg-[var(--color-action-hover)] text-white px-10 py-7 rounded-full font-bold text-lg sm:text-xl transition-all transform hover:scale-105 shadow-2xl flex items-center gap-2 w-full sm:w-auto justify-center cursor-pointer relative overflow-hidden before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.7)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:transition-[background-position_0s_ease] before:duration-1000 hover:before:bg-[position:-100%_0,0_0]"
                        >
                            <Link to="/kontakt">Zatražite ponudu</Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            size="lg"
                            className="border-2 border-[var(--color-charcoal)]/40 text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)]/10 px-10 py-7 rounded-full font-bold text-lg sm:text-xl transition-all w-full sm:w-auto justify-center text-center cursor-pointer backdrop-blur-md"
                        >
                            <Link to="/usluge">Naše usluge</Link>
                        </Button>
                    </motion.div>
                </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-paper)] via-transparent to-[var(--color-paper)]/40 pointer-events-none" />
        </div>
    );
}

export { HeroGeometric }
