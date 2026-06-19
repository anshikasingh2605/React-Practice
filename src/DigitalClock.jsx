import { useState, useEffect } from 'react';
import './App.css';

function DigitalClock() {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const timeInterval = setInterval(() => {
            setTime(new Date()); 
        }, 1000);
        return () => clearInterval(timeInterval);
    }, []);
    return (
        <div className='CARD'>
                    <div class="card">
  <div class="card-info">
    <p class="title">{time.toLocaleTimeString()}</p>
  </div>
</div>
        </div>

    );
}
export default DigitalClock;

