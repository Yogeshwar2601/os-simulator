const ExamplePanel = ({ example }) => {
    if (!example) return <p>No example available</p>;

    return (
        <div className="example-container">
            <h2>Example</h2>

            <div className="example-block">
                <h3>Input</h3>
                <p>{example.input}</p>
            </div>

            <div className="example-block">
                <h3>Step-by-Step Execution</h3>
                <ol>
                    {example.steps.map((step, index) => (
                        <li key={index}>{step}</li>
                    ))}
                </ol>
            </div>

            <div className="example-block">
                <h3>Result</h3>
                <p>{example.result}</p>
            </div>
        </div>
    );
};

export default ExamplePanel;