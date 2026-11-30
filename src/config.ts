export const site = {
	title: "Kirby",
	name: "양서린",
	role: "iOS · Android 앱 개발자",
	description: "양서린의 앱과 개발 기록",
	lang: "ko",
	github: "https://github.com/bisor0627",
	email: "bisor0627@gmail.com",
};

export type App = {
	name: string;
	summary: string;
	appStore?: string;
	playStore?: string;
	privacy?: string;
	// Landing page on this site
	page?: string;
};

// Released apps, newest first.
export const apps: App[] = [
	{
		name: "퍼스널클립",
		summary: "찍어 둔 PT·스트레칭 수업 영상을 동작별 클립으로 나눠 주는 앱",
		appStore: "https://apps.apple.com/kr/app/id6832889304",
		privacy: "https://bisor0627.github.io/apps/stretch-clips/privacy.html",
		page: "/personal-clip/",
	},
	{
		name: "푸드핏",
		summary:
			"콜레스테롤 관리 기준으로 식품을 0–100점으로 판단해 주는 장보기 앱",
		appStore: "https://apps.apple.com/kr/app/id6832881347",
		privacy: "https://bisor0627.github.io/apps/foodfit/privacy.html",
		page: "/foodfit/",
	},
];

export const expressiveCodeConfig = {
	theme: "github-dark",
};
