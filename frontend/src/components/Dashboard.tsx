import girl from "../assets/girl.jpg";
import { dashBoardHeading, dashBoardText } from "../textConstants";
import { UrlInput } from "./URlInput";

export const Dashboard = () => {
	const handleSubmit = () => {
		console.log("ok");
	}

	return (
		<>
			<div className="d-flex">
				<div className="col-md-6 description">
					<h1 className="mb-3 main-heading">{dashBoardHeading}</h1>
					{dashBoardText}
				</div>
				<div className="col-md-6 mt-4">
					<img
						className="dashboard-img"
						src={girl}
						alt="female stylist in front of a board with sketches"
					/>
				</div>
			</div>
			<hr/>
			<UrlInput onSubmit={handleSubmit} />
		</>
	);
};
