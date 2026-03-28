export const JobsLoader = async () => {
	const res = await fetch("http://localhost:5000/jobs/");

	if (!res.ok) {
		throw new Error("Could not find the job details.");
	}

	return res.json();
};
