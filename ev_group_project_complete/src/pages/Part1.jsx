import GrowthIntro from '../components/part1/GrowthIntro.jsx'
import GrowthSummaryCards from '../components/part1/GrowthSummaryCards.jsx'
import GrowthLineChart from '../components/part1/GrowthLineChart.jsx'
import QoQBarChart from '../components/part1/QoQBarChart.jsx'
import SpeedStructureChart from '../components/part1/SpeedStructureChart.jsx'
import Part1Notes from '../components/part1/Part1Notes.jsx'

export default function Part1() {
  return (
    <>
      <GrowthIntro />
      <GrowthSummaryCards />
      <section className="chart-grid">
        <GrowthLineChart />
        <QoQBarChart />
      </section>
      <section className="chart-grid">
        <SpeedStructureChart />
      </section>
      <Part1Notes />
    </>
  )
}
