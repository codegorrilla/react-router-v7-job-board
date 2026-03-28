import { useLoaderData } from "react-router-dom";

const JobDetails = () => {
	const jobDetailsData = useLoaderData();
	return (
		<div className='jobDetails'>
			<p>
				<b>Job Title: </b> {jobDetailsData.title}
			</p>
			<p>
				<b>Salary: </b> {jobDetailsData.Salary}
			</p>
			<p>
				<b>Job Location: </b> {jobDetailsData.location}
			</p>
			<p>
				<b>Description:</b> Lorem ipsum dolor sit amet consectetur adipisicing
				elit. Deserunt praesentium pariatur corrupti facilis? Nulla voluptas qui
				autem. Fuga eaque dicta soluta, nam deserunt esse eius magnam minus,
				laboriosam, expedita repellendus.
			</p>
			<button>Apply Now</button>
		</div>
	);
};

export default JobDetails;
