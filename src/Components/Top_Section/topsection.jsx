import "./topsection.css";
import figma2 from "../../assets/figma2.png";
function Topsection() {
  return (
    <div className="top-section">
      <div className="item">
        <h4>Discover And Collect Rare NFT's</h4>
        <p>
          The most secure marketplace for buying and selling unique crypto
          assets.
        </p>
        <div className="button-section">
          <button className="buy">BUY NFTS</button>
          <button className="sell">SELL NFTS</button>
        </div>
      </div>
      <div className="item">
        <img src={figma2} alt="" className="image" />
      </div>
    </div>
  );
}

export default Topsection;
