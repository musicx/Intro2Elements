import type { CSSProperties } from 'react';
import type { ElementData } from '../data/types';
import { FAMILY_MAP } from '../data/families';

interface Props {
  element: ElementData;
  dimmed: boolean;
  discovered: boolean;
  favorite: boolean;
  showStateBadge: boolean;
  onSelect: (element: ElementData) => void;
}

const STATE_EMOJI: Record<ElementData['state'], string> = {
  solid: '🧊',
  liquid: '💧',
  gas: '💨',
};

export function ElementTile({
  element,
  dimmed,
  discovered,
  favorite,
  showStateBadge,
  onSelect,
}: Props) {
  const family = FAMILY_MAP[element.family];
  const style: CSSProperties = {
    gridRow: element.row,
    gridColumn: element.col,
    ['--tile-bg' as string]: family.bg,
    ['--tile-border' as string]: family.border,
    ['--tile-accent' as string]: family.color,
    ['--tile-ink' as string]: family.ink,
  };

  return (
    <button
      type="button"
      className={`el-tile${dimmed ? ' is-dimmed' : ''}${discovered ? ' is-discovered' : ''}`}
      style={style}
      onClick={() => onSelect(element)}
      aria-label={`${element.number} ${element.name} (${element.symbol}), ${family.kidName}${discovered ? ', discovered' : ''}`}
      title={`#${element.number} ${element.name} — ${element.nickname}`}
    >
      <span className="el-tile-top">
        <span className="el-num">{element.number}</span>
        <span className="el-badges" aria-hidden="true">
          {favorite && <span className="el-badge-heart">❤️</span>}
          {discovered && <span className="el-badge-star">⭐</span>}
        </span>
      </span>

      <span className="el-symbol">{element.symbol}</span>

      <span className="el-emoji" aria-hidden="true">
        {showStateBadge ? STATE_EMOJI[element.state] : element.emoji}
      </span>

      <span className="el-name">{element.name}</span>
    </button>
  );
}
