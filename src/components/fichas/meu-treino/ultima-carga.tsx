import { formatShortDate } from '@/lib/date'
import type { DatedEntry } from '@/lib/progress'
import { formatWeights } from '@/lib/series'

type UltimaCargaProps = {
  ultimo: DatedEntry
}

export const UltimaCarga = ({ ultimo }: UltimaCargaProps) => (
  <>
    <strong className="font-semibold text-foreground">{formatWeights(ultimo.entry.sets)}</strong>
    {' · '}
    {formatShortDate(ultimo.date)}
  </>
)
