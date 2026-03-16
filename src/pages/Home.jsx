import { useEffect, useState } from 'react'
import HeroCarousel from '../components/home/HeroCarousel'
import HeroOption2 from '../components/home/HeroOption2'
import HeroOption3 from '../components/home/HeroOption3'
import StatsCounter from '../components/home/StatsCounter'
import StatsOption2 from '../components/home/StatsOption2'
import StatsOption3 from '../components/home/StatsOption3'
import AboutSection from '../components/home/AboutSection'
import Programs from '../components/home/Programs'
import ProgramsOption2 from '../components/home/ProgramsOption2'
import ProgramsOption3 from '../components/home/ProgramsOption3'
import Announcements from '../components/home/Announcements'
import ExamNotices from '../components/home/ExamNotices'
import NewsEvents from '../components/home/NewsEvents'
import NewsUpdatesOption2 from '../components/home/NewsUpdatesOption2'
import NewsUpdatesOption3 from '../components/home/NewsUpdatesOption3'
import Facilities from '../components/home/Facilities'
import FacilitiesOption2 from '../components/home/FacilitiesOption2'
import FacilitiesOption3 from '../components/home/FacilitiesOption3'
import AlumniSpotlight from '../components/home/AlumniSpotlight'
import AlumniOption2 from '../components/home/AlumniOption2'
import AlumniOption3 from '../components/home/AlumniOption3'
import GalleryPreview from '../components/home/GalleryPreview'
import GalleryOption2 from '../components/home/GalleryOption2'
import GalleryOption3 from '../components/home/GalleryOption3'

const heroLayoutOptions = [
	{ key: 'option1', label: 'Hero 1' },
	{ key: 'option2', label: 'Hero 2' },
	{ key: 'option3', label: 'Hero 3' },
]

const statsLayoutOptions = [
	{ key: 'option1', label: 'Stats 1' },
	{ key: 'option2', label: 'Stats 2' },
	{ key: 'option3', label: 'Stats 3' },
]

const programsLayoutOptions = [
	{ key: 'option1', label: 'Programs 1' },
	{ key: 'option2', label: 'Programs 2' },
	{ key: 'option3', label: 'Programs 3' },
]

const newsUpdatesLayoutOptions = [
	{ key: 'option1', label: 'Updates 1' },
	{ key: 'option2', label: 'Updates 2' },
	{ key: 'option3', label: 'Updates 3' },
]

const facilitiesLayoutOptions = [
	{ key: 'option1', label: 'Facilities 1' },
	{ key: 'option2', label: 'Facilities 2' },
	{ key: 'option3', label: 'Facilities 3' },
]

const alumniLayoutOptions = [
	{ key: 'option1', label: 'Alumni 1' },
	{ key: 'option2', label: 'Alumni 2' },
	{ key: 'option3', label: 'Alumni 3' },
]

const galleryLayoutOptions = [
	{ key: 'option1', label: 'Gallery 1' },
	{ key: 'option2', label: 'Gallery 2' },
	{ key: 'option3', label: 'Gallery 3' },
]

const SectionOptions = ({ title, options, value, onChange, sectionClassName = 'py-1' }) => (
	<section className={sectionClassName}>
		<div className="container mx-auto px-4">
			<div className="mb-1 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
				<span className="px-2 text-xs font-semibold text-slate-600">{title}</span>
				{options.map((item) => (
					<button
						key={item.key}
						type="button"
						onClick={() => onChange(item.key)}
						className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
							value === item.key ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
						}`}
					>
						{item.label}
					</button>
				))}
			</div>
		</div>
	</section>
)

const Home = () => {
	const [heroLayout, setHeroLayout] = useState('option1')
	const [statsLayout, setStatsLayout] = useState('option1')
	const [programsLayout, setProgramsLayout] = useState('option1')
	const [newsUpdatesLayout, setNewsUpdatesLayout] = useState('option1')
	const [facilitiesLayout, setFacilitiesLayout] = useState('option1')
	const [alumniLayout, setAlumniLayout] = useState('option1')
	const [galleryLayout, setGalleryLayout] = useState('option1')

	useEffect(() => {
		window.scrollTo(0, 0)

		const savedHeroLayout = window.localStorage.getItem('hero-layout')
		if (savedHeroLayout && heroLayoutOptions.some((item) => item.key === savedHeroLayout)) {
			setHeroLayout(savedHeroLayout)
		}

		const savedStatsLayout = window.localStorage.getItem('stats-layout')
		if (savedStatsLayout && statsLayoutOptions.some((item) => item.key === savedStatsLayout)) {
			setStatsLayout(savedStatsLayout)
		}

		const savedProgramsLayout = window.localStorage.getItem('programs-layout')
		if (savedProgramsLayout && programsLayoutOptions.some((item) => item.key === savedProgramsLayout)) {
			setProgramsLayout(savedProgramsLayout)
		}

		const savedNewsUpdatesLayout = window.localStorage.getItem('newsupdates-layout')
		if (savedNewsUpdatesLayout && newsUpdatesLayoutOptions.some((item) => item.key === savedNewsUpdatesLayout)) {
			setNewsUpdatesLayout(savedNewsUpdatesLayout)
		}

		const savedFacilitiesLayout = window.localStorage.getItem('facilities-layout')
		if (savedFacilitiesLayout && facilitiesLayoutOptions.some((item) => item.key === savedFacilitiesLayout)) {
			setFacilitiesLayout(savedFacilitiesLayout)
		}

		const savedAlumniLayout = window.localStorage.getItem('alumni-layout')
		if (savedAlumniLayout && alumniLayoutOptions.some((item) => item.key === savedAlumniLayout)) {
			setAlumniLayout(savedAlumniLayout)
		}

		const savedGalleryLayout = window.localStorage.getItem('gallery-layout')
		if (savedGalleryLayout && galleryLayoutOptions.some((item) => item.key === savedGalleryLayout)) {
			setGalleryLayout(savedGalleryLayout)
		}
	}, [])

	const handleHeroLayoutChange = (layoutKey) => {
		setHeroLayout(layoutKey)
		window.localStorage.setItem('hero-layout', layoutKey)
	}

	const handleStatsLayoutChange = (layoutKey) => {
		setStatsLayout(layoutKey)
		window.localStorage.setItem('stats-layout', layoutKey)
	}

	const handleProgramsLayoutChange = (layoutKey) => {
		setProgramsLayout(layoutKey)
		window.localStorage.setItem('programs-layout', layoutKey)
	}

	const handleNewsUpdatesLayoutChange = (layoutKey) => {
		setNewsUpdatesLayout(layoutKey)
		window.localStorage.setItem('newsupdates-layout', layoutKey)
	}

	const handleFacilitiesLayoutChange = (layoutKey) => {
		setFacilitiesLayout(layoutKey)
		window.localStorage.setItem('facilities-layout', layoutKey)
	}

	const handleAlumniLayoutChange = (layoutKey) => {
		setAlumniLayout(layoutKey)
		window.localStorage.setItem('alumni-layout', layoutKey)
	}

	const handleGalleryLayoutChange = (layoutKey) => {
		setGalleryLayout(layoutKey)
		window.localStorage.setItem('gallery-layout', layoutKey)
	}

	return (
		<div className="site-page-home overflow-x-hidden">
			{heroLayout === 'option1' && <HeroCarousel />}
			{heroLayout === 'option2' && <HeroOption2 />}
			{heroLayout === 'option3' && <HeroOption3 />}

			<SectionOptions
				title="Hero Options"
				options={heroLayoutOptions}
				value={heroLayout}
				onChange={handleHeroLayoutChange}
				sectionClassName="py-1"
			/>

			<SectionOptions
				title="Stats Options"
				options={statsLayoutOptions}
				value={statsLayout}
				onChange={handleStatsLayoutChange}
				sectionClassName="py-1"
			/>
			{statsLayout === 'option1' && (
				<div className="home-content-block">
					<StatsCounter />
				</div>
			)}
			{statsLayout === 'option2' && (
				<div className="home-content-block">
					<StatsOption2 />
				</div>
			)}
			{statsLayout === 'option3' && (
				<div className="home-content-block">
					<StatsOption3 />
				</div>
			)}

			<div className="home-content-block">
				<AboutSection />
			</div>

			<SectionOptions
				title="Programs Options"
				options={programsLayoutOptions}
				value={programsLayout}
				onChange={handleProgramsLayoutChange}
				sectionClassName="py-1"
			/>
			{programsLayout === 'option1' && (
				<div className="home-content-block">
					<Programs />
				</div>
			)}
			{programsLayout === 'option2' && (
				<div className="home-content-block">
					<ProgramsOption2 />
				</div>
			)}
			{programsLayout === 'option3' && (
				<div className="home-content-block">
					<ProgramsOption3 />
				</div>
			)}

			<SectionOptions
				title="Announcements, News & Events Options"
				options={newsUpdatesLayoutOptions}
				value={newsUpdatesLayout}
				onChange={handleNewsUpdatesLayoutChange}
				sectionClassName="py-1"
			/>
			{newsUpdatesLayout === 'option1' && (
				<div className="home-content-block">
					<div id="announcements" className="site-section-alt site-anchor-offset">
						<div className="container mx-auto px-4">
							<div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
								<Announcements />
								<ExamNotices />
							</div>
						</div>
					</div>
					<NewsEvents />
				</div>
			)}
			{newsUpdatesLayout === 'option2' && (
				<div className="home-content-block">
					<NewsUpdatesOption2 />
				</div>
			)}
			{newsUpdatesLayout === 'option3' && (
				<div className="home-content-block">
					<NewsUpdatesOption3 />
				</div>
			)}

			<SectionOptions
				title="Facilities Options"
				options={facilitiesLayoutOptions}
				value={facilitiesLayout}
				onChange={handleFacilitiesLayoutChange}
				sectionClassName="py-1"
			/>
			{facilitiesLayout === 'option1' && (
				<div className="home-content-block">
					<Facilities />
				</div>
			)}
			{facilitiesLayout === 'option2' && (
				<div className="home-content-block">
					<FacilitiesOption2 />
				</div>
			)}
			{facilitiesLayout === 'option3' && (
				<div className="home-content-block">
					<FacilitiesOption3 />
				</div>
			)}

			<SectionOptions
				title="Alumni Options"
				options={alumniLayoutOptions}
				value={alumniLayout}
				onChange={handleAlumniLayoutChange}
				sectionClassName="py-1"
			/>
			{alumniLayout === 'option1' && (
				<div className="home-content-block">
					<AlumniSpotlight />
				</div>
			)}
			{alumniLayout === 'option2' && (
				<div className="home-content-block">
					<AlumniOption2 />
				</div>
			)}
			{alumniLayout === 'option3' && (
				<div className="home-content-block">
					<AlumniOption3 />
				</div>
			)}

			<SectionOptions
				title="Gallery Options"
				options={galleryLayoutOptions}
				value={galleryLayout}
				onChange={handleGalleryLayoutChange}
				sectionClassName="py-1"
			/>
			{galleryLayout === 'option1' && (
				<div className="home-content-block">
					<GalleryPreview />
				</div>
			)}
			{galleryLayout === 'option2' && (
				<div className="home-content-block">
					<GalleryOption2 />
				</div>
			)}
			{galleryLayout === 'option3' && (
				<div className="home-content-block">
					<GalleryOption3 />
				</div>
			)}
		</div>
	)
}

export default Home
