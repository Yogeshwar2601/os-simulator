export default function StepsPanel({ steps }) {

    if (!steps) return null;

    return (
        <div className="info-panel">

            <h2>Algorithm Steps</h2>

            <ol className="steps-list">
                {steps.map((step, index) => (
                    <li key={index}>{step}</li>
                ))}
            </ol>

        </div>
    );
}