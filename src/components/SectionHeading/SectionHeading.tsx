import { motion } from 'framer-motion';
import { item } from '../../utils/animations';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ badge, title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      style={{ textAlign: 'center', marginBottom: 60 }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={item}
    >
      {badge && <span className="badge">{badge}</span>}
      <h2>{title}</h2>
      {subtitle && (
        <p style={{
          maxWidth: 520,
          margin: '16px auto 0',
          color: 'var(--text-secondary)',
          fontSize: 15,
        }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
