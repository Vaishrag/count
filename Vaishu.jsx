import React, { useState } from 'react';

const Hooks = () => {
    const [count, setCount] = useState(0);
    
    const styles = {
        container: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            backgroundColor: '#f0f4f8',
            fontFamily: 'Arial, sans-serif'
        },
        card: {
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '40px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            textAlign: 'center'
        },
        heading: {
            fontSize: '2rem',
            color: '#2d3748',
            marginBottom: '30px',
            fontWeight: '600'
        },
        count: {
            fontSize: '4rem',
            color: '#4299e1',
            fontWeight: 'bold',
            margin: '20px 0'
        },
        buttonContainer: {
            display: 'flex',
            gap: '15px',
            marginTop: '20px'
        },
        button: {
            padding: '12px 30px',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            color: 'white',
            minWidth: '60px'
        },
        incrementButton: {
            backgroundColor: '#48bb78'
        },
        decrementButton: {
            backgroundColor: '#f56565'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.heading}>Counter App</h2>
                <div style={styles.count}>{count}</div>
                <div style={styles.buttonContainer}>
                    <button 
                        style={{...styles.button, ...styles.decrementButton}}
                        onClick={() => setCount(count - 1)}
                        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                    >
                        -
                    </button>
                    <button 
                        style={{...styles.button, ...styles.incrementButton}}
                        onClick={() => setCount(count + 1)}
                        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                    >
                        +
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Hooks;