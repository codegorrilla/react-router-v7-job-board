export const JobDetailsLoader = async ({ params }) => {
	const { id } = params;
	const res = await fetch(`http://localhost:5000/jobs/${id}`);
	if (!res.ok) {
		throw new Error("Could not find the job details.");
	}

	return res.json();
};
