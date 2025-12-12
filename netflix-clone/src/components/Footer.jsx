import React from 'react';
import '../styles/Footer.css';

function Footer() {
    return (
        <div className="footer">
            <div className="footer__links">
                <ul>
                    <li>FAQ</li>
                    <li>Help Center</li>
                    <li>Account</li>
                    <li>Media Center</li>
                </ul>
                <ul>
                    <li>Investor Relations</li>
                    <li>Jobs</li>
                    <li>Ways to Watch</li>
                    <li>Terms of Use</li>
                </ul>
                <ul>
                    <li>Privacy</li>
                    <li>Cookie Preferences</li>
                    <li>Corporate Information</li>
                    <li>Contact Us</li>
                </ul>
                <ul>
                    <li>Speed Test</li>
                    <li>Legal Notices</li>
                    <li>Only on Netflix</li>
                </ul>
            </div>
            <div className="footer__copyright">
                © 2024 Netflix Clone
            </div>
        </div>
    );
}

export default Footer;
