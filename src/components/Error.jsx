import React from "react";
import { useNavigate, useRouteError } from "react-router-dom";

export const Error = () => {
	const error = useRouteError();
	const navigate = useNavigate();
	return (
		<div className='error'>
			<h3>An Error Occurred.</h3>
			<p>{error.message}</p>
			<button onClick={() => navigate("/")}>Go to Home page</button>
		</div>
	);
};
