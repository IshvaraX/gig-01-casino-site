import { FaShieldAlt, FaHeadset, FaAward, FaCertificate } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-links">
                <a href="https://example.com/privacy">
                    <FaShieldAlt /> Privacy Policy
                </a>
                <a href="https://example.com/support">
                    <FaHeadset /> Contact Support
                </a>
            </div>
            <div className="footer-support">
                <h4>24/7 Customer Support</h4>
                <div className="footer-security">
                    <FaShieldAlt />
                    <strong>SECURE</strong> Encrypted connection and secure transactions.
                </div>
                <div className="footer-trust-badges">
                    <FaAward /> Trusted by thousands of players worldwide.
                    <FaCertificate /> Licensed and regulated for fair play.
                </div>
            </div>
            <p>© 2026 Placeholder Casino. All rights reserved.</p>
        </footer>
    );
}

export default Footer;