import { motion } from 'framer-motion';

interface RevealTextProps {
    text: string;
    className?: string;
    as?: 'h1' | 'h2' | 'h3' | 'p';
    delay?: number;
}

export default function RevealText({
    text,
    className = '',
    as: Tag = 'h2',
    delay = 0,
}: RevealTextProps) {
    const words = text.split(' ');

    return (
        <Tag className={`${className} flex flex-wrap`}>
            {words.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden mr-[0.3em]">
                    <motion.span
                        initial={{ y: '100%', opacity: 0 }}
                        whileInView={{ y: '0%', opacity: 1 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{
                            duration: 0.5,
                            delay: delay + i * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                        className="inline-block"
                    >
                        {word}
                    </motion.span>
                </span>
            ))}
        </Tag>
    );
}
