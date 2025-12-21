export default function Admin() {
const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

const handleDelete = (index) => {
    const updatedBookings = bookings.filter((_, i) => i !== index);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
    window.location.reload();
};
return (
    <section className="section">
        <h2>Admin Dashboard</h2>
        {bookings.length === 0 && <p>No bookings yet</p>}
        {bookings.map((b, i) => (
            <div key={i} className="card">
                <p>Name: {b.name}</p>
                <p>Date: {b.date}</p>
                <p>Service: {b.service}</p>
                <button className="delete-button" onClick={() => handleDelete(i)}>Delete Booking</button>
                <style>{`
                    .delete-button {
                        padding: 5px 10px;
                        background: red;
                        color: white;
                        border: none;
                        cursor: pointer;
                    }
                    .delete-button:hover {
                        background: darkred;
                `}</style>
            </div>
        ))}
    </section>
);
}