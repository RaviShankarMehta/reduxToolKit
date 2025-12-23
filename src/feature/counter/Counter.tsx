import React, { useState } from 'react'
import type { RootState } from '../../app/store'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, incrementByAmount } from './counterSlice'

export function Counter() {
  const count = useSelector((state: RootState) => state.counter.value)
  const dispatch = useDispatch()

  const [amount, setAmount] = useState(1)

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#f3f4f6',
    },
    card: {
      backgroundColor: '#ffffff',
      padding: '30px',
      borderRadius: '12px',
      width: '280px',
      textAlign: 'center' as const,
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    },
    title: {
      marginBottom: '20px',
      fontSize: '20px',
      fontWeight: '600',
    },
    counter: {
      fontSize: '48px',
      fontWeight: 'bold',
      marginBottom: '20px',
    },
    buttons: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '15px',
    },
    button: {
      width: '60px',
      height: '45px',
      fontSize: '22px',
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
    },
    input: {
      width: '100%',
      padding: '8px',
      marginBottom: '10px',
      fontSize: '16px',
      borderRadius: '6px',
      border: '1px solid #d1d5db',
      textAlign: 'center' as const,
    },
    addButton: {
      width: '100%',
      height: '40px',
      fontSize: '16px',
      color: '#fff',
      backgroundColor: '#3b82f6',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
    },
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Redux Counter</h2>

        <div style={styles.counter}>{count}</div>

        <div style={styles.buttons}>
          <button
            style={{ ...styles.button, backgroundColor: '#ef4444' }}
            onClick={() => dispatch(decrement())}
          >
            −
          </button>

          <button
            style={{ ...styles.button, backgroundColor: '#22c55e' }}
            onClick={() => dispatch(increment())}
          >
            +
          </button>
        </div>

        {/* Increment by Amount */}
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          style={styles.input}
          placeholder="Enter amount"
        />

        <button
          style={styles.addButton}
          onClick={() => dispatch(incrementByAmount(amount))}
        >
          Add Amount
        </button>
      </div>
    </div>
  )
}
