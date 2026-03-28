import React from "react";
import Codex from "../assets/codex-color.svg";
import { useNavigate, NavLink } from "react-router-dom";

const NavBar = () => {
	const navigate = useNavigate();
	return (
		<div className='navbar'>
			<img
				src={Codex}
				alt=''
				width={150}
				height={150}
			/>
			<ul>
				<NavLink to='/'>
					<li>Home</li>
				</NavLink>
				<NavLink to='/products'>
					<li>Products</li>
				</NavLink>
				<NavLink to='/about'>
					<li>About</li>
				</NavLink>
				<NavLink to='/contact'>
					<li>Contact</li>
				</NavLink>
				<NavLink to='/jobs'>
					<li>Jobs</li>
				</NavLink>
			</ul>
			<button onClick={() => navigate("contact", { replace: true })}>
				Get Started
			</button>
		</div>
	);
};

export default NavBar;
