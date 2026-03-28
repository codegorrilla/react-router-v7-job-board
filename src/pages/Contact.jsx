import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Contact = () => {
	const navigate = useNavigate();
	const location = useLocation();
	return (
		<div>
			<h1>Contact Page</h1>
			<div className='contact-buttons'>
				<button
					onClick={() => navigate("info")}
					className={location.pathname.includes("info") && "active"}>
					Contact Info
				</button>
				<button
					onClick={() => navigate("form")}
					className={location.pathname.includes("form") ? "active" : ""}>
					Contact Form
				</button>
			</div>
		</div>
	);
};

export default Contact;
