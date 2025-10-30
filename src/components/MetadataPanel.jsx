import React from 'react';

const MetadataPanel = ({ currentPosition, speed, timestamp }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: '90px',
        right: '20px',
        backgroundColor: 'white',
        padding: '15px',
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        width: '250px',
        zIndex: 1000,
      }}
    >
      <h3 style={{ marginBottom: '10px', textAlign: 'center' }}>
        Vehicle Metadata
      </h3>
      <p>
        <strong>Latitude:</strong>{' '}
        {currentPosition?.lat?.toFixed(5) || '--'}
      </p>
      <p>
        <strong>Longitude:</strong>{' '}
        {currentPosition?.lng?.toFixed(5) || '--'}
      </p>
      <p>
        <strong>Speed:</strong> {speed} km/h
      </p>
      <p>
        <strong>Time:</strong> {timestamp || '--'}
      </p>
    </div>
  );
};

export default MetadataPanel;
