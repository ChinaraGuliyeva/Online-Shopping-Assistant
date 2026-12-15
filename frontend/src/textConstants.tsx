import type { JSX } from "react";

export const aboutHeading = "About me";
export const dashBoardHeading = "Online Shopping Assistant";

export const dashBoardText: JSX.Element = (
	<>
		<p>
			Once, I bought a stunning, unique orange sweater, only to discover that it hung on me like a sack. The problem was that the model was taller than I am. Now, my goal is to help others avoid falling into such traps.
		</p>

		<p>
			Upload a link to the item you’d like to buy, and you’ll receive recommendations on what to pair it with and how to style it.
		</p>

		<p>
			<a href="https://github.com/ChinaraGuliyeva/Online-Shopping-Assistant">
				Project Repository{" "}
			</a>
			. Feel free to contact me via email at{" "}
			<a href="mailto:ichinara@gmail.com">ichinara@gmail.com</a> if you have any
			questions.{" "}
		</p>
	</>
);

export const aboutText: JSX.Element = (
	<>
		<p>
			My name is Chinara Guliyeva. I am a Full-Stack Developer. You can find my
			LinkedIn{" "}
			<a
				href="https://www.linkedin.com/in/chinara-guliyeva/"
				target="_blank"
				rel="noreferrer"
			>
				here
			</a>
			.
		</p>
		<p>
			I have a deep passion for both exact sciences and the arts—specifically
			literature, painting, and music. The idea for this project was born at the
			intersection of these interests.
		</p>
		<p>
			I am inspired by the polymaths of the past, like Leonardo da Vinci, who
			seamlessly combined a mastery of engineering with profound artistic skill.
			I strive to be a versatile specialist. To me, synergy is what sparks creative imagination, drive,
			and a genuine passion for life and invention.
		</p>
	</>
);

export const inputText: JSX.Element = (<div className="mb-2">
	Enter the link to the clothing item you want to analyze
</div>);