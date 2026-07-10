import React from 'react';
import { CircularGallery, GalleryItem } from '@/components/gallery/circular-gallery';

const galleryData: GalleryItem[] = [
	{
		photo: {
			url: 'https://instagram.fpnq13-6.fna.fbcdn.net/v/t39.30808-6/621765500_894663099979617_3856087934483661337_n.jpg?stp=cp6_dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzgxODcwMjc4MTg5Mzk4NTMwNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTIxMC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=5qjgGq0QeO8Q7kNvwFBOfLr&_nc_oc=Ado9OM0S2_5WWQlDrOszXTLHt6lLyR1GeXnedkvUb18blwtlbhGNG2244wUtzL5AS9fIqE_4yDFTuIBzmDeGiUd_&_nc_ad=z-m&_nc_cid=2034&_nc_zt=23&_nc_ht=instagram.fpnq13-6.fna&_nc_gid=UTmUzu1-bYH1wppXJHNZUg&_nc_ss=7a22e&oh=00_AQBRq68_IJ0SEy5E7ITYaY2bXerCohJVQxjb_UQs5y6a2w&oe=6A552727',
			text: 'lion couple kissing on a brown rock',
			pos: '47% 35%',

		}
	},
	{
		photo: {
			url: 'https://instagram.fpnq13-1.fna.fbcdn.net/v/t39.30808-6/690914136_979451904834069_667754241705544274_n.jpg?stp=cp6_dst-jpg_e35_tt6&_nc_cat=103&ig_cache_key=Mzg5MDQ4ODA1NDA5MjU1MjY3OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTE5Ni5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=Ftu4-dI4XhMQ7kNvwFDk2IB&_nc_oc=AdoezOxVu-gCe1ubYtlopramwZiwckw7WpWT6n7YigExmqYns4ySjen6S-iz0Ccve_BRRWT19Ffs-DTP882kCl95&_nc_ad=z-m&_nc_cid=2034&_nc_zt=23&_nc_ht=instagram.fpnq13-1.fna&_nc_gid=pYl4MnH0dL8qhDEA9ypuuQ&_nc_ss=7a22e&oh=00_AQCe7FRZzFLhz3xtg9lfTif3ZhY5Z0cD24re4eAO-bACIg&oe=6A5548BC',
			text: 'herd of Sri Lankan elephants walking away from a river',
			pos: '75% 65%',

		}
	},
	{
		photo: {
			url: 'https://instagram.fpnq13-1.fna.fbcdn.net/v/t39.30808-6/572321204_819927037453224_5334458710156002127_n.jpg?stp=c1.0.1318.1440a_cp6_dst-jpg_e35_tt6&_nc_cat=109&ig_cache_key=Mzc1MDYzMjAyNjA2ODg2Njg3Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTMyMC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=Xh6sykMGJKoQ7kNvwHp6L8n&_nc_oc=Ados_R1fjmnpV1YfbGzTrGZ8LapOalk1XUjr2Yas24TW_y2GSL6VjoyGJR4GLaroEizP353tdDM7OWYrdawBZo4v&_nc_ad=z-m&_nc_cid=2034&_nc_zt=23&_nc_ht=instagram.fpnq13-1.fna&_nc_gid=BFx0cQxbt2_DRQ6KrLzU_w&_nc_ss=7a22e&oh=00_AQDabcCF-OsPIoqo8rl3QvaHdVWEYVbAyrMaWRjbIcPgCQ&oe=6A554346',
			text: 'close-up of a black cockatoo',
			pos: '53% 43%',

		}
	},
	{
		photo: {
			url: 'https://instagram.fpnq13-5.fna.fbcdn.net/v/t39.30808-6/644284419_923092253803368_7580701000645320359_n.jpg?stp=cp6_dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mzg0MjA2OTM4NzY3MTkwMTE4MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTA4MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=kXHhNAZFjW4Q7kNvwHZfzvF&_nc_oc=AdqYNZpLwbnyfRLZoYZQQe3ywLuj1L9CfKWIHOv_ECELo6E6cWtJ2uFaSFOtFyt4_6zMekWuTiJhrJeLafj02DSx&_nc_ad=z-m&_nc_cid=2034&_nc_zt=23&_nc_ht=instagram.fpnq13-5.fna&_nc_gid=pWGlAFh1Y5zb30u5ewFwpg&_nc_ss=7a22e&oh=00_AQCUn3ZgceGqBNqejbwelvQ8jC1jr5gr-XH77i75ey-c5w&oe=6A554D96',
			text: 'camel and her new born calf walking in the Sahara desert',
			pos: '65% 65%',

		}
	},
	{
		photo: {
			url: 'https://instagram.fpnq13-5.fna.fbcdn.net/v/t39.30808-6/628147052_904647362314524_8479805626975004901_n.jpg?stp=c0.0.1214.1440a_cp6_dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzgyNjg2ODEwNjE0NTcyOTgwOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTIxNS5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=myrxgHvdsecQ7kNvwEnV3Da&_nc_oc=AdqAVnXYBSlUVnHwCO0XmJAS025FO9eRTJCwVBrN6ytcnaDaWeyVTHbugYjJ7_uG7soNyTmz7kaHev5CR85ZcUra&_nc_ad=z-m&_nc_cid=2034&_nc_zt=23&_nc_ht=instagram.fpnq13-5.fna&_nc_gid=pWGlAFh1Y5zb30u5ewFwpg&_nc_ss=7a22e&oh=00_AQCo-3Msx7UImGvJJQbf5STN7_udGnNS9L4YTY6xSkYBLQ&oe=6A5540EC',
			text: 'polar bear on the snow, by the water, raised on the hind legs, front paws together',
			pos: '50% 25%',

		}
	},
	{
		photo: {
			url: 'https://instagram.fpnq13-5.fna.fbcdn.net/v/t39.30808-6/656421566_946008504845076_8380348375766443948_n.jpg?stp=cp6_dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mzg2MjIzNjgyMTk4MDI1NjIxMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTA4MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=J2m06TUWy7QQ7kNvwHpiTPw&_nc_oc=AdqE75KNQ5pmnFv2-ADdJMODWHWZyldKBpmdRr_ySZxuNKxbwz_XIPgM1flYYkN8NYW0cjWvzaawb7GbqwW8TsKt&_nc_ad=z-m&_nc_cid=2034&_nc_zt=23&_nc_ht=instagram.fpnq13-5.fna&_nc_gid=pWGlAFh1Y5zb30u5ewFwpg&_nc_ss=7a22e&oh=00_AQBOZkcTo5znPzZrOxRAJL7nP8-exfDsnJG_FV4c9Mzn_Q&oe=6A5545B0',
			text: 'giant panda hanging from a tree branch',
			pos: '47%',

		}
	},
	{
		photo: {
			url: 'https://scontent.fpnq13-5.fna.fbcdn.net/v/t39.30808-6/608230773_873168822129045_2157303642398820891_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1238x1440&ctp=s1238x1440&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=sU-yu2CjD4cQ7kNvwHaHXRO&_nc_oc=AdpEXlp8aSxys4xoZPeQNXSwXGCRpbw8I2DfioYjAacpsiyVCU_PU1UuIVMzzRv5moP7q-sXwJWVqrqOSLh8hdmN&_nc_zt=23&_nc_ht=scontent.fpnq13-5.fna&_nc_gid=gXXgwo4AQ4hLxwnAuLAIcw&_nc_ss=7b2a8&oh=00_AQCtetKI2cXvRrujTlTHfbQ1MtGw8KjNTgx3Q2NcZDwYqw&oe=6A55388E ',
			text: 'zebra standing on wheat field, looking back towards the camera',
			pos: '65% 35%',

		}
	},
	{
		photo: {
			url: 'https://scontent.fpnq13-1.fna.fbcdn.net/v/t39.30808-6/467811242_17936496389938039_847784444144496939_n.jpg?stp=dst-jpg_tt6&cstp=mx1440x1800&ctp=s1440x1800&_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=YDDupR0kqMwQ7kNvwEctyma&_nc_oc=Adr2QzVA4wkH_ZprIoAnLbQxNvP1cQGWqf8HixpgcT7qjZCnNXocHsTHUk6cykJv0GOY_lWGr0_m9LFCST34My9o&_nc_zt=23&_nc_ht=scontent.fpnq13-1.fna&_nc_gid=y2rw-VxsNBGdPIR9Rcuh3A&_nc_ss=7b2a8&oh=00_AQC5w1JUIFAMfzoPfr61uhnKddOml_azUeXkY3dct5F1jA&oe=6A554A72',
			text: 'cheetah sitting in the grass under a blue sky',

		}
	},
	{
		photo: {
			url: 'https://scontent.fpnq13-2.fna.fbcdn.net/v/t39.30808-6/578244915_831094479669813_481886442624988184_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1080x1440&ctp=s1080x1440&_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_ohc=EE_Fnb8FvjAQ7kNvwE3ySGT&_nc_oc=AdrfXqJuTMwE8fFNx8HtkO0Q61eLrE6tti07JeweVQv_UlQQ0vfuLeqUkScGPNrQ958K4Gtb6jpNaetWvbLnoWW7&_nc_zt=23&_nc_ht=scontent.fpnq13-2.fna&_nc_gid=DhylOKKfqTiML6_918H8Rg&_nc_ss=7b2a8&oh=00_AQCGbEWoOcd1rgCD6moDe40klWvimb3tQaYYDHVf3GvcmQ&oe=6A552A61',
			text: 'king penguin with a fluffy brown chick on grey rocks',
			pos: '35%',

		}
	},
	{
		photo: {
			url: 'https://instagram.fpnq13-2.fna.fbcdn.net/v/t51.75761-15/497897877_17956590041938039_6750821331981915851_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&ig_cache_key=MzYzNDEyNDcyNjAzODc2NTE3Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=-_BwwGshthEQ7kNvwFkfRVx&_nc_oc=AdriSbjKIFvIcF-2_TUvPHVV-57ItI_KJnTmLLaBlx2G6BGY01qbU1YQpVIfzYttiaaoBJnPQU3eh-8pe20pCX-P&_nc_ad=z-m&_nc_cid=2034&_nc_zt=23&_nc_ht=instagram.fpnq13-2.fna&_nc_gid=ASiQeM763-pHKBjo85AsPw&_nc_ss=7a22e&oh=00_AQCQDdzD7QxtMGHF399U9VKfe58KnWGae6VhLmBGeS6Lmg&oe=6A554868',
			text: 'a red panda in a tree',

		}
	},
];

const Stars = () => {
	// Generate random stars
	const stars = Array.from({ length: 120 }).map((_, i) => {
		const size = Math.random() * 2.5 + 0.5; // Random size between 0.5 and 3px
		const duration = Math.random() * 3 + 2; // Random animation duration between 2 and 5s
		const delay = Math.random() * 5; // Random delay up to 5s

		return (
			<div
				key={i}
				className="absolute bg-white rounded-full"
				style={{
					width: `${size}px`,
					height: `${size}px`,
					top: `${Math.random() * 100}%`,
					left: `${Math.random() * 100}%`,
					animation: `twinkle ${duration}s infinite ease-in-out`,
					animationDelay: `${delay}s`,
					opacity: Math.random(),
				}}
			/>
		);
	});

	return (
		<div className="absolute inset-0 bg-[#050505] overflow-hidden pointer-events-none z-0">
			<style>{`
        @keyframes twinkle {
          0% { opacity: 0.1; transform: scale(0.8); box-shadow: 0 0 0 rgba(255,255,255,0); }
          50% { opacity: 1; transform: scale(1.2); box-shadow: 0 0 8px rgba(255,255,255,0.8); }
          100% { opacity: 0.1; transform: scale(0.8); box-shadow: 0 0 0 rgba(255,255,255,0); }
        }
      `}</style>
			{stars}
			{/* Subtle galactic gradient overlay */}
			<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(25,20,50,0.3)_0%,rgba(0,0,0,0)_100%)]"></div>
		</div>
	);
};

const CircularGalleryDemo = () => {
	return (
		// This outer container provides the scrollable height
		<div className="w-full bg-[#050505] text-white relative" style={{ height: '500vh' }}>
			{/* This inner container sticks to the top while scrolling */}
			<div className="w-full h-screen sticky top-0 flex flex-col items-center justify-center overflow-hidden">
				<Stars />
				
				{/* Themed Heading */}
				<div className="absolute top-4 md:top-10 left-0 w-full text-center z-20 pointer-events-none">
					<h2 className="text-2xl md:text-4xl font-serif text-white tracking-[0.2em] uppercase" style={{ textShadow: '0 0 10px rgba(255,255,255,0.3)' }}>
						Memories
					</h2>
					<div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent mx-auto mt-4 md:mt-6"></div>
				</div>

				<div className="w-full h-full relative z-10">
					<CircularGallery items={galleryData} />
				</div>
			</div>
		</div>
	);
};

export default CircularGalleryDemo;
