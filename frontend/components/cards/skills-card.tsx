"use client";

import { motion } from "framer-motion";
import {
	SiPython, SiTensorflow, SiPytorch, SiFastapi, SiDocker, SiNumpy, SiPandas, SiScikitlearn,
	SiGooglecloud, SiAmazonwebservices, SiGit, SiLangchain, SiOpenai, SiFlask, SiPostgresql,
	SiCplusplus, SiC, SiJavascript, SiGithubactions, SiOpencv, SiHuggingface, SiStreamlit, SiReact, SiNextdotjs,
	SiArduino, SiFigma, SiWordpress, SiGnubash, SiOpennebula, SiSpacy, SiPlotly,
} from "react-icons/si";
import {
	TbBrain, TbRobot, TbCloud, TbApi, TbVectorTriangle, TbMicrophone, TbHierarchy2,
	TbBrandPowershell, TbCpu, TbEar, TbTools, TbServer2, TbPlugConnected, TbLock, TbChartDots,
} from "react-icons/tb";

const ic = "w-4 h-4";

const skills = [
	{
		category: "AI / ML",
		icon: <TbBrain className="w-5 h-5" />,
		items: [
			{ name: "LLMs", icon: <SiOpenai className={ic} />, level: 92 },
			{ name: "RAG Systems", icon: <TbVectorTriangle className={ic} />, level: 92 },
			{ name: "LangChain", icon: <SiLangchain className={ic} />, level: 92 },
			{ name: "Multi-Agent AI", icon: <TbRobot className={ic} />, level: 88 },
			{ name: "Vector Databases", icon: <TbVectorTriangle className={ic} />, level: 85 },
			{ name: "TensorFlow / Keras", icon: <SiTensorflow className={ic} />, level: 88 },
			{ name: "PyTorch", icon: <SiPytorch className={ic} />, level: 82 },
			{ name: "CNNs", icon: <TbCpu className={ic} />, level: 85 },
			{ name: "NLP", icon: <TbEar className={ic} />, level: 88 },
			{ name: "Whisper", icon: <TbMicrophone className={ic} />, level: 80 },
			{ name: "OpenAI APIs / LiveKit", icon: <TbMicrophone className={ic} />, level: 85 },
			{ name: "XGBoost", icon: <TbChartDots className={ic} />, level: 80 },
			{ name: "NLTK", icon: <TbEar className={ic} />, level: 78 },
			{ name: "Hugging Face", icon: <SiHuggingface className={ic} />, level: 82 },
			{ name: "Scikit-learn", icon: <SiScikitlearn className={ic} />, level: 88 },
			{ name: "OpenCV", icon: <SiOpencv className={ic} />, level: 78 },
			{ name: "spaCy", icon: <SiSpacy className={ic} />, level: 78 },
		],
	},
	{
		category: "Programming",
		icon: <SiPython className="w-5 h-5" />,
		items: [
			{ name: "Python", icon: <SiPython className={ic} />, level: 95 },
			{ name: "C++", icon: <SiCplusplus className={ic} />, level: 75 },
			{ name: "C", icon: <SiC className={ic} />, level: 75 },
			{ name: "JavaScript", icon: <SiJavascript className={ic} />, level: 70 },
		],
	},
	{
		category: "Backend",
		icon: <SiFastapi className="w-5 h-5" />,
		items: [
			{ name: "FastAPI", icon: <SiFastapi className={ic} />, level: 94 },
			{ name: "Flask", icon: <SiFlask className={ic} />, level: 82 },
			{ name: "REST APIs", icon: <TbApi className={ic} />, level: 92 },
			{ name: "Microservices", icon: <TbHierarchy2 className={ic} />, level: 85 },
			{ name: "PostgreSQL", icon: <SiPostgresql className={ic} />, level: 85 },
			{ name: "WebSockets", icon: <TbPlugConnected className={ic} />, level: 82 },
			{ name: "JWT / OAuth2", icon: <TbLock className={ic} />, level: 82 },
		],
	},
	{
		category: "Cloud & DevOps",
		icon: <TbCloud className="w-5 h-5" />,
		items: [
			{ name: "AWS (EC2, Lambda, S3)", icon: <SiAmazonwebservices className={ic} />, level: 82 },
			{ name: "Google Vertex AI", icon: <SiGooglecloud className={ic} />, level: 78 },
			{ name: "Docker", icon: <SiDocker className={ic} />, level: 85 },
			{ name: "GitHub Actions", icon: <SiGithubactions className={ic} />, level: 80 },
			{ name: "OpenNebula", icon: <SiOpennebula className={ic} />, level: 70 },
			{ name: "PowerShell", icon: <TbBrandPowershell className={ic} />, level: 75 },
			{ name: "Shell Scripting", icon: <SiGnubash className={ic} />, level: 78 },
		],
	},
	{
		category: "Data & Libraries",
		icon: <SiPandas className="w-5 h-5" />,
		items: [
			{ name: "Pandas", icon: <SiPandas className={ic} />, level: 90 },
			{ name: "NumPy", icon: <SiNumpy className={ic} />, level: 90 },
			{ name: "Plotly", icon: <SiPlotly className={ic} />, level: 75 },
		],
	},
	{
		category: "Frontend",
		icon: <SiReact className="w-5 h-5" />,
		items: [
			{ name: "React", icon: <SiReact className={ic} />, level: 75 },
			{ name: "Next.js", icon: <SiNextdotjs className={ic} />, level: 75 },
			{ name: "Streamlit", icon: <SiStreamlit className={ic} />, level: 85 },
		],
	},
	{
		category: "Tools",
		icon: <TbTools className="w-5 h-5" />,
		items: [
			{ name: "Git", icon: <SiGit className={ic} />, level: 90 },
			{ name: "MATLAB", icon: <TbCpu className={ic} />, level: 70 },
			{ name: "Arduino", icon: <SiArduino className={ic} />, level: 72 },
			{ name: "Vivado", icon: <TbServer2 className={ic} />, level: 65 },
			{ name: "WordPress", icon: <SiWordpress className={ic} />, level: 70 },
			{ name: "Figma", icon: <SiFigma className={ic} />, level: 70 },
		],
	},
];

export function SkillsCard() {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			className="space-y-8"
		>
			<div>
				<h1 className="text-5xl md:text-6xl font-medium mb-2 tracking-tight">
					Skills
				</h1>
				<p className="text-lg text-muted-foreground">
					Technologies and tools I work with daily
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
				{skills.map((skillGroup, idx) => (
					<motion.div
						key={skillGroup.category}
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: idx * 0.1 }}
						className="p-6 rounded-xl bg-foreground/[0.02] border border-border hover:border-foreground/20 transition-colors"
					>
						<div className="flex items-center gap-3 mb-5">
							<div className="w-9 h-9 rounded-xl bg-foreground/5 flex items-center justify-center text-foreground/60">
								{skillGroup.icon}
							</div>
							<h3 className="text-lg font-medium text-muted-foreground">
								{skillGroup.category}
							</h3>
						</div>
						<div className="space-y-3.5">
							{skillGroup.items.map((item, i) => (
								<motion.div
									key={item.name}
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: idx * 0.1 + i * 0.05 }}
									className="group cursor-default"
								>
									<div className="flex items-center justify-between mb-1.5">
										<div className="flex items-center gap-2.5">
											<span className="text-foreground/50 group-hover:text-foreground/70 transition-colors">
												{item.icon}
											</span>
											<span className="text-base font-medium group-hover:text-foreground/80 transition-colors">
												{item.name}
											</span>
										</div>
										<span className="text-xs text-muted-foreground/50 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
											{item.level}%
										</span>
									</div>
									<div className="h-1 w-full bg-foreground/5 rounded-full overflow-hidden">
										<motion.div
											className="h-full bg-foreground/20 rounded-full group-hover:bg-foreground/35 transition-colors"
											initial={{ width: 0 }}
											animate={{ width: `${item.level}%` }}
											transition={{ delay: idx * 0.1 + i * 0.08 + 0.2, duration: 0.8, ease: "easeOut" }}
										/>
									</div>
								</motion.div>
							))}
						</div>
					</motion.div>
				))}
			</div>
		</motion.div>
	);
}
