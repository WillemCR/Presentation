import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { cn } from './ui/utils';
import { Card } from './ui/card';

interface SlideWrapperProps {
    children: ReactNode;
    className?: string;
    title?: string;
    subtitle?: string;
}

export default function SlideWrapper({
    children,
    className,
    title,
    subtitle
}: SlideWrapperProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full h-full"
        >
            <Card className={cn(
                "bg-white/95 backdrop-blur-sm shadow-2xl p-8 md:p-12 min-h-[600px] border-none overflow-hidden",
                className
            )}>
                {(title || subtitle) && (
                    <div className="mb-8">
                        {title && (
                            <motion.h2
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-4xl font-bold text-slate-900 mb-2"
                            >
                                {title}
                            </motion.h2>
                        )}
                        {subtitle && (
                            <motion.p
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-xl text-slate-600"
                            >
                                {subtitle}
                            </motion.p>
                        )}
                    </div>
                )}
                {children}
            </Card>
        </motion.div>
    );
}
