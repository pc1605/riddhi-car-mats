import { motion } from 'framer-motion';
import { item } from '../../utils/animations';

export default function SkeletonCard() {
  return (
    <motion.div variants={item}>
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
      }}>
        <div className="skeleton" style={{ height: 180 }} />
        <div style={{ padding: 20 }}>
          <div className="skeleton" style={{ height: 18, width: '70%', marginBottom: 12 }} />
          <div className="skeleton" style={{ height: 14, width: '50%' }} />
        </div>
      </div>
    </motion.div>
  );
}
