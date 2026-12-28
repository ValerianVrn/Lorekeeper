import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { Icon, type IconName } from '../../art/icons.tsx';
import { ui } from '../../content.ts';
import { type Settings, TEXT_SIZES } from '../../save/save.ts';
import { useGame } from '../game.tsx';
import { Layer } from '../Layer.tsx';
import { Sheet } from '../Sheet.tsx';
import './settings.css';

export function SettingsLayer({ onClose }: { onClose: () => void }) {
  const { save, update, open, erase } = useGame();
  const { settings } = save;
  const [erasing, ask] = useState(false);
  const set = (change: Partial<Settings>) =>
    update((last) => ({ ...last, settings: { ...last.settings, ...change } }));
  return (
    <Layer title={ui('settings.title')} onClose={onClose}>
      <div class="talk settings">
        <Switch name="music" note={ui('soon')} on={false} disabled />
        <Switch name="sound" on={settings.sound} onChange={(sound) => set({ sound })} />
        <Switch
          name="sensitive"
          note={ui('settings.sensitive-note')}
          on={settings.sensitive ?? false}
          onChange={(sensitive) => set({ sensitive })}
        />
        <Switch
          name="calm"
          note={ui('settings.calm-note')}
          on={settings.calm}
          onChange={(calm) => set({ calm })}
        />
        <fieldset class="sizes">
          <legend>{ui('settings.text')}</legend>
          {TEXT_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              aria-pressed={settings.text === size}
              onClick={() => set({ text: size })}
            >
              {ui(`settings.sizes.${size}`)}
            </button>
          ))}
        </fieldset>
        <Row name="guide" icon="help" onOpen={() => open('guide')} />
        <Row name="report" icon="flag" note={ui('soon')} />
        <Row name="save" icon="right" note={ui('settings.save-note')} />
        <p class="setting">
          {ui('settings.language')} <b>{ui('settings.french')}</b>
        </p>
        <button type="button" class="button danger" onClick={() => ask(true)}>
          {ui('settings.erase')}
        </button>
      </div>
      {erasing && (
        <Sheet title={ui('erase.title')} onClose={() => ask(false)}>
          {(close) => (
            <>
              <p>{ui('erase.lost')}</p>
              <button type="button" class="button main" onClick={close}>
                {ui('erase.keep')}
              </button>
              <button type="button" class="button danger" onClick={erase}>
                {ui('erase.all')}
              </button>
            </>
          )}
        </Sheet>
      )}
    </Layer>
  );
}

interface SwitchProps {
  name: string;
  note?: ComponentChildren;
  on: boolean;
  disabled?: boolean;
  onChange?: (on: boolean) => void;
}

function Switch({ name, note, on, disabled, onChange }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      class="setting"
      aria-checked={on}
      disabled={disabled}
      onClick={() => onChange?.(!on)}
    >
      <span>
        {ui(`settings.${name}`)}
        {note && <small>{note}</small>}
      </span>
      <i class="switch" />
    </button>
  );
}

/** Leads to another screen, or will */
function Row(props: { name: string; icon: IconName; note?: string; onOpen?: () => void }) {
  return (
    <button type="button" class="setting" disabled={!props.onOpen} onClick={props.onOpen}>
      <span>
        {ui(`settings.${props.name}`)}
        {props.note && <small>{props.note}</small>}
      </span>
      <Icon name={props.icon} />
    </button>
  );
}
