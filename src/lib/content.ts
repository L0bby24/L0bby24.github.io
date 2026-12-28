import ClipboardList from '@lucide/svelte/icons/clipboard-list';
import Database from '@lucide/svelte/icons/database';
import Package from '@lucide/svelte/icons/package';
import ReceiptText from '@lucide/svelte/icons/receipt-text';
import Rocket from '@lucide/svelte/icons/rocket';
import Tag from '@lucide/svelte/icons/tag';
import Truck from '@lucide/svelte/icons/truck';
import Users from '@lucide/svelte/icons/users';
import Wrench from '@lucide/svelte/icons/wrench';
import { siCss, siDaisyui, siExpress, siFirebase, siGit, siGithub, siGithubactions, siHtml5, siJavascript, siMui, siNodedotjs, siReact, siSqlite, siSvelte, siTailwindcss, siTypescript, siVitest, siWix } from 'simple-icons';
import piko from './shots/piko.webp';
import pikoPhone from './shots/piko-phone.webp';
import shop from './shots/shop.webp';
import shopPhone from './shots/shop-phone.webp';
import store from './shots/store.webp';
import storePhone from './shots/store-phone.webp';

export const EMAIL = 'benjaminmontanez024@gmail.com';
export const GITHUB = 'https://github.com/L0bby24';

export const steps = [
	{ icon: ClipboardList, name: 'Get the request', about: 'My seniors talk with the client, then I take on the development work.' },
	{ icon: Database, name: 'Move the data', about: 'I helped move thousands of records into a new database and checked that they stayed accurate.' },
	{ icon: Wrench, name: 'Build and fix', about: 'I handle most of the bug fixing and new features on PCG Integrated System.' },
	{ icon: Rocket, name: 'Launch and support', about: 'I helped deploy the app and kept adding features and fixes after launch.' }
];

export const systems = [
	{
		name: 'PCG Integrated System',
		about: 'A management system with several user roles, used for handling data, assigning tasks and logistics. I helped build the admin dashboard, where admins assign roles, track logins and approve or decline user requests.',
		parts: [{ icon: Users, name: 'Roles and logins' }, { icon: ClipboardList, name: 'Tasks' }, { icon: Truck, name: 'Logistics' }],
		tools: 'SvelteKit, TypeScript, Tailwind CSS, Firebase'
	},
	{
		name: 'Mage-pos',
		about: 'A point of sale system for sales, inventory and custom promos. I worked on it as a developer, including user sign-in and how its data and images are stored.',
		parts: [{ icon: ReceiptText, name: 'Sales' }, { icon: Package, name: 'Inventory' }, { icon: Tag, name: 'Promos' }],
		tools: 'SvelteKit, TypeScript, Tailwind CSS, DaisyUI, Firebase'
	}
];

export const projects = [
	{
		id: 'computer-shop',
		name: 'Web-Based Computer Shop',
		about: 'Runs an internet cafe: PC timers, customer top-ups, snack sales, shift closing and the owner’s books.',
		hard: 'A top-up isn’t income yet',
		how: 'When a customer loads ₱100, the shop has the cash but still owes them PC time. It’s recorded as money owed, and becomes income only as the time is used. Every entry must balance, or it’s rejected.',
		tools: 'SvelteKit, TypeScript, SQLite',
		site: 'https://l0bby24.github.io/web-based-computer-shop/',
		code: GITHUB + '/web-based-computer-shop',
		colour: '#ffd11a',
		shot: shop,
		phone: shopPhone,
		alt: 'The computer shop’s front desk, with 14 PCs and the time left on each'
	},
	{
		id: 'noteasypc',
		name: 'NotEasyPc',
		about: 'An online store for PC parts, consoles and games, with a cart, checkout, pre-order deposits and accounts.',
		hard: 'The last item can only be sold once',
		how: 'Two people can press Buy at the same moment. An order and the stock it takes are saved together, and the database checks every price and total itself, so a changed browser can’t cheat it.',
		tools: 'SvelteKit, TypeScript, Firebase',
		site: 'https://l0bby24.github.io/noteasypc/',
		code: GITHUB + '/noteasypc',
		colour: '#4fd39a',
		shot: store,
		phone: storePhone,
		alt: 'The home page of the NotEasyPc online store'
	},
	{
		id: 'piko',
		name: 'Piko',
		about: 'Helps you find manga and takes you to a legal place to read it. One full volume opens in its own reader.',
		hard: 'Some drawings cover two pages',
		how: 'Manga reads from right to left, so the reader has to pair the right pages for a wide drawing to join up. You can also read left to right or as one long strip, and it remembers your place.',
		tools: 'React, TypeScript, Kitsu API',
		site: 'https://l0bby24.github.io/piko/',
		code: GITHUB + '/piko',
		colour: '#ff8b3d',
		shot: piko,
		phone: pikoPhone,
		alt: 'The home page of Piko, with a featured manga and popular covers'
	}
];

// Some brand colours are too dark for this page, so those logos use a lighter one.
const logo = (name: string, icon: { path: string; hex: string }, colour = '#' + icon.hex) => ({ name, path: icon.path, colour });
const INK = '#f2f1ed';

/** The ones used at work come first. */
export const skills = [
	logo('SvelteKit', siSvelte),
	logo('TypeScript', siTypescript, '#4d94dd'),
	logo('JavaScript', siJavascript),
	logo('HTML', siHtml5),
	logo('CSS', siCss, '#b08ae6'),
	logo('Tailwind CSS', siTailwindcss),
	logo('DaisyUI', siDaisyui),
	logo('Firebase', siFirebase, '#ff6b3d'),
	logo('Git', siGit),
	logo('GitHub', siGithub, INK),
	logo('React', siReact),
	logo('SQL (SQLite)', siSqlite, '#5cb8e6'),
	logo('Vitest', siVitest),
	logo('GitHub Actions', siGithubactions),
	logo('Node.js', siNodedotjs),
	logo('Express', siExpress, INK),
	logo('Material UI', siMui),
	logo('Wix', siWix, INK)
];
export const GITHUB_LOGO = siGithub.path;
