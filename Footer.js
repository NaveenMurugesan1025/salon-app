
export default function Footer() {
return (
<footer className="footer">
<p> Vantha vettuvom Hair © 2025 | Chennai</p>
<span>Contact: +91 98765 43210 | Email: info@vanthavettuvomhair.com |</span>
<span> Follow us on 
<a href="https://www.facebook.com/vanthavettuvomhair" target="_blank" rel="noopener noreferrer"> Facebook </a> | 
<a href="https://www.instagram.com/vanthavettuvomhair" target="_blank" rel="noopener noreferrer"> Instagram </a> | 
<a href="https://www.twitter.com/vanthavettuvom" target="_blank" rel="noopener noreferrer"> Twitter </a>
</span> 
<style jsx>{`
.footer {
  background-color: #333;
  color: white;
  text-align: center;
  padding: 20px;
  position: relative;
  bottom: 0;
  width: 100%;
}
.footer a {
  color: #ffcc00;
  text-decoration: none;
}
.footer a:hover {
  text-decoration: underline;
}
`}</style>      
</footer>
);
}