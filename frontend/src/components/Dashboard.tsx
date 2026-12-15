import girl from "../assets/girl.jpg";
import { dashBoardHeading, dashBoardText } from "../textConstants";
import { UrlInput } from "./URlInput";

export const Dashboard = () => {
	const handleSubmit = () => {
		console.log("ok");
	}

	return (
		<>
			<div className="d-flex justify-content-between">
				<div className="description">
					<h1 className="mb-3 main-heading">{dashBoardHeading}</h1>
					{dashBoardText}
				</div>
				<div className="mt-4">
					<img
						className="dashboard-img"
						src={girl}
						alt="female stylist in front of a board with sketches"
					/>
				</div>
			</div>
			<hr className="mt-5" />
			<UrlInput onSubmit={handleSubmit} />
		</>
	);
};
