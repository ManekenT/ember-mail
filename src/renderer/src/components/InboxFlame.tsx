import { EmberLogo } from '@renderer/components/EmberLogo'
import { cn } from '@renderer/lib/utils'

/** 0 for an empty inbox, close to 1 from about 30 mails on. */
function flameHeat(count: number): number {
  return count <= 0 ? 0 : 1 - Math.exp(-count / 12)
}

/**
 * Inbox weather: the flame next to the inbox title burns brighter the more mail is in
 * the inbox. Grey ash when it is empty, a flickering blaze when it is full.
 */
export function InboxFlame({ count }: { count: number }): React.JSX.Element {
  const heat = flameHeat(count)
  return (
    <span aria-hidden="true" className="relative -my-2 grid size-11 shrink-0 place-items-center">
      <span
        className="absolute inset-1 rounded-full bg-primary blur-lg transition-opacity duration-700"
        style={{ opacity: heat * 0.45 }}
      />
      <span
        className={cn('relative grid transition-[filter,opacity,transform] duration-700')}
        style={{
          opacity: heat === 0 ? 0.45 : 0.7 + 0.3 * heat,
          transform: `scale(${0.85 + 0.3 * heat})`,
          filter: `saturate(${heat === 0 ? 0 : 0.5 + 0.5 * heat}) drop-shadow(0 0 ${3 + 12 * heat}px color-mix(in oklab, var(--primary) ${Math.round(heat * 90)}%, transparent))`
        }}
      >
        <span className={cn('grid', heat > 0.85 && 'flicker')}>
          <EmberLogo size={40} />
        </span>
      </span>
    </span>
  )
}
