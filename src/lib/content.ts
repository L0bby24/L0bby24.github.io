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
import pikoClip from './clips/piko.mp4';
import piko from './clips/piko.webp';
import pikoPhone from './shots/piko-phone.webp';
import shopClip from './clips/shop.mp4';
import shop from './clips/shop.webp';
import shopPhone from './shots/shop-phone.webp';
import storeClip from './clips/store.mp4';
import store from './clips/store.webp';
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
		about: 'A management system for an internet cafe. Staff use it to rent out PCs, sell snacks and close their shift, and the owner uses it to see how much the shop earned.',
		tools: 'SvelteKit, TypeScript, SQLite',
		site: 'https://l0bby24.github.io/web-based-computer-shop/',
		code: GITHUB + '/web-based-computer-shop',
		colour: '#ffd11a',
		video: shopClip,
		still: shop,
		phone: shopPhone,
		alt: 'Starting an hour on a free PC in the computer shop, then opening the counter and the income summary'
	},
	{
		id: 'noteasypc',
		name: 'NotEasyPc',
		about: 'An e-commerce site for PC parts, consoles and games. Customers can search for a product, add it to their cart and place an order.',
		tools: 'SvelteKit, TypeScript, Firebase',
		site: 'https://l0bby24.github.io/noteasypc/',
		code: GITHUB + '/noteasypc',
		colour: '#4fd39a',
		video: storeClip,
		still: store,
		phone: storePhone,
		alt: 'Searching NotEasyPc for a Ryzen processor and adding it to the cart'
	},
	{
		id: 'piko',
		name: 'Piko',
		about: 'A manga website for finding something new to read. It shows where to read each manga legally, and has one full volume you can read right there.',
		tools: 'React, TypeScript, Kitsu API',
		site: 'https://l0bby24.github.io/piko/',
		code: GITHUB + '/piko',
		colour: '#ff8b3d',
		video: pikoClip,
		still: piko,
		phone: pikoPhone,
		alt: 'Opening a manga chapter in Piko and turning its pages'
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
