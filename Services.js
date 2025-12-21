export default function Services() {
const services = [
{ name: "Hair Cut", price: 99 },
{ name: "Hair Spa", price: 299 },
{ name: "Women's Hair Cut", price: 149 },
{ name: "Hair Color", price: 199 },
{ name: "Facial", price: 249},
{ name: "Bridal Makeup", price: 1499 },
{ name: "Hair Wash", price: 120 },
{ name: "Nail Cut", price: 149 },
{ name: "Head Massage", price: 249 },
{ name: "Oil Massage", price: 299 },
{ name: "Full Body Massage", price: 599 },

];


return (
<section className="section">
<h2>Our Services</h2>
<div className="grid">
{services.map((s, i) => (
<div key={i} className="card">
<h4>{s.name}</h4>
<p>₹{s.price}</p>
</div>
))}
</div>
</section>
);
}