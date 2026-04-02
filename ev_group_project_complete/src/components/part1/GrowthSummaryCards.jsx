import MetricCard from '../common/MetricCard.jsx'

export default function GrowthSummaryCards() {
  return (
    <section className="metric-grid">
      <MetricCard label="Absolute increase" value="85,513" note="Placeholder value" />
      <MetricCard label="Latest QoQ growth" value="2.1%" note="Placeholder value" />
      <MetricCard label="Latest 50kW+ share" value="20.4%" note="Placeholder value" />
    </section>
  )
}
