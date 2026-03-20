const TheoryPanel = ({ data }) => {

    if (!data) return null;

    return (
        <div className="panel">

            <h2>{data.title}</h2>

            <p>{data.theory}</p>

            {data.working && (
                <>
                    <h3>How It Works</h3>
                    <p>{data.working}</p>
                </>
            )}

            {data.advantages && (
                <>
                    <h3>Advantages</h3>
                    <ul>
                        {data.advantages.map((a, i) => (
                            <li key={i}>{a}</li>
                        ))}
                    </ul>
                </>
            )}

            {data.disadvantages && (
                <>
                    <h3>Disadvantages</h3>
                    <ul>
                        {data.disadvantages.map((d, i) => (
                            <li key={i}>{d}</li>
                        ))}
                    </ul>
                </>
            )}

            {data.complexity && (
                <>
                    <h3>Time Complexity</h3>
                    <p>{data.complexity}</p>
                </>
            )}

        </div>

    );
};

export default TheoryPanel;