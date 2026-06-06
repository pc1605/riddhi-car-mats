import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { matDesigns, matColors } from '../../data/cars';
import './MatPreview.css';

interface MatPreviewProps {
  carImage: string;
}

export default function MatPreview({ carImage }: MatPreviewProps) {
  const [selectedDesign, setSelectedDesign] = useState(matDesigns[0].id);
  const [selectedColor, setSelectedColor] = useState(matColors[0].id);

  const activeColor = matColors.find((c) => c.id === selectedColor);

  return (
    <div>
      {/* Preview Area */}
      <div className="mat-preview">
        <div className="mat-preview-image">
          <img src={carImage} alt="Car interior" />
          {/* Mat overlay simulation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedDesign}-${selectedColor}`}
              className="mat-preview-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                background: `linear-gradient(135deg, ${activeColor?.hex || '#1a1a1a'}cc 0%, ${activeColor?.hex || '#1a1a1a'}99 100%)`,
                mixBlendMode: 'multiply' as React.CSSProperties['mixBlendMode'],
              }}
            />
          </AnimatePresence>
          <div className="mat-preview-disclaimer">
            *Preview is for illustration purposes only. Actual product may vary.
          </div>
        </div>
      </div>

      {/* Design Picker */}
      <div className="design-picker">
        <div className="design-picker-label">Mat Design</div>
        <div className="design-picker-grid">
          {matDesigns.map((design) => (
            <div
              key={design.id}
              className={`design-thumb${selectedDesign === design.id ? ' selected' : ''}`}
              onClick={() => setSelectedDesign(design.id)}
            >
              <div className="design-thumb-inner">
                <div
                  className="design-thumb-color"
                  style={{ background: design.color }}
                />
                <span className="design-thumb-name">{design.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Color Picker */}
      <div className="color-picker">
        <div className="color-picker-label">Mat Color</div>
        <div className="color-picker-row">
          {matColors.map((color) => (
            <motion.div
              key={color.id}
              className={`color-circle${selectedColor === color.id ? ' selected' : ''}`}
              style={{ background: color.hex }}
              onClick={() => setSelectedColor(color.id)}
              whileTap={{ scale: 1.2 }}
            >
              <span className="tooltip">{color.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
