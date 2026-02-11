import { COLORS } from '../../lib/constants';

interface ColorPickerProps {
  selectedColorIdx: number;
  onColorSelect: (idx: number) => void;
}

export function ColorPicker({ selectedColorIdx, onColorSelect }: ColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {COLORS.map((color, idx) => (
        <button
          key={idx}
          type="button"
          onClick={() => onColorSelect(idx)}
          className="w-8 h-8 rounded-full transition-all duration-200 hover:scale-110"
          style={{
            backgroundColor: color,
            border: selectedColorIdx === idx ? '3px solid var(--text)' : '3px solid transparent',
          }}
          aria-label={`Select color ${idx + 1}`}
        />
      ))}
    </div>
  );
}
