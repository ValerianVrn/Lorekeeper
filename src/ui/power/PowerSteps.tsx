import { Icon, type IconName } from '../../art/icons.tsx';
import { greece } from '../../content.ts';
import './power.css';

/** When to use the power of a hero, then what it does: the same words and pictures everywhere */
export function PowerSteps({ hero }: { hero: string }) {
  const found = greece.heroes[hero];
  if (!found) return null;
  const steps = [
    { part: 'when', icon: found.power.when as IconName },
    { part: 'does', icon: found.ability },
  ];
  return (
    <span class="power-steps">
      {steps.map(({ part, icon }, index) => (
        <span key={part} class={`power-step ${part}`}>
          {index > 0 && <Icon name="arrow" />}
          <span>
            <Icon name={icon} />
            {greece.text(`heroes.${hero}.power.${part}`)}
          </span>
        </span>
      ))}
    </span>
  );
}
