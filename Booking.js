import { useState } from "react";


export default function Booking() {
const [bookings, setBookings] = useState(() => JSON.parse(localStorage.getItem("bookings")) || []);


function handleBooking(e) {
e.preventDefault();
const data = Object.fromEntries(new FormData(e.target));
const updated = [...bookings, data];
localStorage.setItem("bookings", JSON.stringify(updated));
setBookings(updated);
alert("Booking successful");
}


function payRazorpay() {
alert("Razorpay / Google Pay integration requires backend. Demo only.");
}


return (
<section className="section">
<h2>Book Appointment</h2>
<form onSubmit={handleBooking}>
<input name="name" placeholder="Customer Name" required />
<input name="date" type="date" required />
<select name="service" required>
<option>Hair Cut</option>
<option>Facial</option>
<option>Bridal Makeup</option>
<option>Full Body Massage</option>
<option>Hair Color</option>
<option>Head Massage</option>
<option>Oil Massage</option>
<option>Hair Spa</option>
<option >Nail Cut</option>
<option>Hair Wash</option>  

</select>
<button type="submit">Confirm Booking</button>
</form>
<button className="pay" onClick={payRazorpay}>Pay with Google Pay / UPI</button>
</section>
);
}