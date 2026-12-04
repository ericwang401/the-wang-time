// Everything the front page says lives here. Edit this file to change a
// headline, or to add the package once it is on YouTube.

export type Story = {
	/** Anchor id, used by the section nav. */
	id: string;
	/** Small label above the headline. */
	kicker: string;
	headline: string;
	/** One- or two-sentence summary under the headline. */
	dek: string;
	/**
	 * A YouTube link (youtu.be/..., youtube.com/watch?v=..., /shorts/...) or a
	 * bare video id. Leave empty and the story shows an "in production" slot.
	 */
	video: string;
	/** Running time in seconds, shown as "0:36 WATCH". Optional. */
	seconds?: number;
};

export const reporter = 'Eric Wang';
export const edition = 'Friday, December 4, 2026';
export const course = 'JAM 365S · Video Journalism';
export const school = 'Duke University · Fall 2026';

// The lead story.
export const lead: Story = {
	id: 'package',
	kicker: 'The Package',
	headline: 'Behind the G.O.P.’s Iran Fight, a CBS Analyst Sees a Race for 2028',
	dek: 'Speaking at Duke, CBS News national security analyst Aaron MacLean said Vice President JD Vance, who argued against the Iran war, is boxed in by a president who still backs it. For one student from an Iranian family, the talk offered a new way to see the conflict.',
	video: 'https://youtu.be/Q81LYUibJHs',
	seconds: 92
};

export const stories: Story[] = [
	{
		id: 'vosot',
		kicker: 'VOSOT',
		headline: '$100 Million Gift Boosts North Carolina’s Planned Children’s Hospital',
		dek: 'The Duke Endowment’s donation is the largest yet for the Apex hospital, a joint project of Duke Health and UNC Health. Construction is expected to begin next year.',
		video: 'https://youtu.be/IETjkl82Su8',
		seconds: 36
	},
	{
		id: 'vo',
		kicker: 'VO',
		headline: 'Packed C1 Buses Leave Duke Students Waiting in the Heat',
		dek: 'With temperatures in the 90s, students crossing between East and West Campus face crowded stops at peak class times. Buses are scheduled every three minutes, yet Duke still tells riders to leave early.',
		video: 'https://www.youtube.com/watch?v=YEHeExDidcY',
		seconds: 36
	},
	{
		id: 'social',
		kicker: 'Social Media Story',
		headline: 'A Taiwanese Tea House Finds a Home on Franklin Street',
		dek: 'Julia Chiu moved from Taiwan in 2018 to open a tea house. Her family-run Tea Hill in Chapel Hill pairs its signature Owl Tea with Taiwanese street food, in a cozy room made for studying.',
		video: 'https://youtu.be/79JOAd4xDTY',
		seconds: 53
	}
];

/** Pull the 11-character video id out of any YouTube link, or return the id as given. */
export function youtubeId(video: string): string | null {
	const v = video.trim();
	if (!v) return null;
	if (/^[\w-]{11}$/.test(v)) return v;
	const match = v.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
	return match ? match[1] : null;
}

/** 36 -> "0:36", 95 -> "1:35". */
export function runningTime(seconds: number): string {
	const m = Math.floor(seconds / 60);
	const s = Math.round(seconds % 60);
	return `${m}:${String(s).padStart(2, '0')}`;
}
