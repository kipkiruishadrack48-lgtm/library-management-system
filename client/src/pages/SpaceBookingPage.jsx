
import { useState } from 'react';

function SpaceBookingPage() {
  const [space, setSpace] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setMessage('');

    if (!space || !date || !startTime || !endTime) {
      setMessage('Please fill in all fields.');
      return;
    }

    if (endTime <= startTime) {
      setMessage('End time must be later than start time.');
      return;
    }

    console.log({
      space,
      date,
      startTime,
      endTime,
    });

    setMessage('Booking details submitted successfully!');
  }

  return (
    <main className="page-container">
      <h1>Book a Study Space</h1>
      <p>Choose a study space and your preferred booking time.</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="space">Study Space</label>
          <select
            id="space"
            value={space}
            onChange={(e) => setSpace(e.target.value)}
          >
            <option value="">Select a space</option>
            <option value="Study Room 1">Study Room 1</option>
            <option value="Study Room 2">Study Room 2</option>
            <option value="Computer Lab">Computer Lab</option>
            <option value="Group Study Room">Group Study Room</option>
          </select>
        </div>

        <div>
          <label htmlFor="date">Booking Date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        <div>
          <label htmlFor="startTime">Start Time</label>
          <input
            id="startTime"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="endTime">End Time</label>
          <input
            id="endTime"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        </div>

        <button type="submit">Submit Booking</button>
      </form>

      {message && <p>{message}</p>}
    </main>
  );
}

export default SpaceBookingPage;
