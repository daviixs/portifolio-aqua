import ContributionSkyline from './ContributionSkyline'
import contributions from '../data/github-contributions.json'
import type { Locale } from '../i18n/translations'

const total = contributions.reduce((sum, day) => sum + day.count, 0)

type Props = {
  locale?: Locale
}

export function GithubSkyline({ locale = 'pt-BR' }: Props) {
  const isPt = locale === 'pt-BR'
  return (
    <div className="github-skyline">
      <ContributionSkyline
        data={contributions}
        endDate={contributions.at(-1)?.date}
        defaultView="3d"
        palette="github"
        locale={locale}
        title={
          isPt
            ? `${total.toLocaleString('pt-BR')} contribs. no último ano`
            : `${total.toLocaleString('en-US')} contribs. in the last year`
        }
        unit="contrib."
        unitPlural="contribs."
        showStats
        showLegend
        showToggle
        className="skyline-embed"
      />
    </div>
  )
}
