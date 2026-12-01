import StatisticLine from "./StatisticLine"

const Statistics = ({ coffee, tea, water, soda }) => {
    const total = coffee + tea + water + soda

    return (
        <div>
            <h2>Statistics</h2>

            <StatisticLine text="Coffee" value={coffee} />
            <StatisticLine text="Tea" value={tea} />
            <StatisticLine text="Water" value={water} />
            <StatisticLine text="Soda" value={soda} />
            <StatisticLine text="Total Votes" value={total} />
        </div>
    )
}

export default Statistics