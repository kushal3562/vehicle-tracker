import React from 'react';

const SimulationControls = ({
  isMoving,
  paused,
  startSimulation,
  pauseSimulation,
  resumeSimulation,
  resetSimulation,
}) => {
  const buttonStyle = (color) => ({
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: color,
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  });

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        marginTop: '10px',
      }}
    >
      {!isMoving ? (
        <button onClick={startSimulation} style={buttonStyle('green')}>
          ▶ Start
        </button>
      ) : (
        <>
          <button
            onClick={paused ? resumeSimulation : pauseSimulation}
            style={buttonStyle('orange')}
          >
            {paused ? '▶ Play' : '⏸ Pause'}
          </button>
          <button onClick={resetSimulation} style={buttonStyle('red')}>
            🔄 Reset
          </button>
        </>
      )}
    </div>
  );
};

export default SimulationControls;
