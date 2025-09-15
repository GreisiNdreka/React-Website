import "./footer.css";

function Footer() {
  return (
    <div className="footer">
      <div className="item">
        <h3>KRYPTO</h3>
      </div>

      <div className="item">
        <p>krypto</p>
        <a href="">Home</a>
        <a href="">About</a>
        <a href="">Buy NFTs</a>
        <a href="">Sell NFTs</a>
      </div>
      <div className="item">
        <p>market</p>
        <a href="">Browse NFTs</a>
        <a href="">Buy NFTs</a>
        <a href="">Sell NFTs</a>
      </div>
      <div className="item">
        <p>contact</p>
        <a href="">Email</a>
        <a href="">Linkedin</a>
        <a href="">Instagram</a>
        <a href="">Twitter</a>
      </div>
      <div className="item">
        <p>join our newsletter</p>
        <div className="item_5">
          <input type="email" placeholder="Email Address" />
          <button>Submit</button>
        </div>
      </div>
    </div>
  );
}

export default Footer;
