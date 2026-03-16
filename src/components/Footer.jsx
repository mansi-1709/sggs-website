import { Link } from 'react-router-dom'
import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaYoutube } from 'react-icons/fa'
import { useSiteChromeQuery } from '../hooks/useSiteChromeQuery'

const socialLinks = [
	{ icon: FaFacebookF, href: '#' },
	{ icon: FaInstagram, href: '#' },
	{ icon: FaLinkedinIn, href: '#' },
	{ icon: FaYoutube, href: '#' },
]

const Footer = () => {
	const currentYear = new Date().getFullYear()
	const { data } = useSiteChromeQuery()

	return (
		<footer className="mt-auto bg-slate-950 text-white">
			<div className="container mx-auto px-4 py-14">
				<div className="grid gap-10 border-t border-white/20 pt-8 lg:grid-cols-[1.45fr,1fr,1fr]">
					<div>
						<span className="site-eyebrow !bg-white/20 !text-white">SGGS Institute</span>
						<h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">Stay connected with SGGS.</h2>
						<p className="mt-3 max-w-md text-sm leading-7 text-white">
							Quick access to admissions, academics, departments, and campus support in one simple footer.
						</p>

						<div className="mt-6 space-y-3 text-sm text-white">
							<div className="flex items-center gap-3">
								<FaMapMarkerAlt className="text-secondary" />
								<span>Vishnupuri, Nanded, Maharashtra 431606</span>
							</div>
							<div className="flex items-center gap-3">
								<FaPhoneAlt className="text-secondary" />
								<a href="tel:02462269234" className="text-white hover:underline">02462-269234</a>
							</div>
							<div className="flex items-center gap-3">
								<FaEnvelope className="text-secondary" />
								<a href="mailto:info@sggs.ac.in" className="text-white hover:underline">info@sggs.ac.in</a>
							</div>
						</div>

						<div className="mt-5 flex flex-wrap gap-3">
							{socialLinks.map((item, index) => (
								<a
									key={index}
									href={item.href}
									target="_blank"
									rel="noreferrer"
									className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
								>
									<item.icon />
								</a>
							))}
						</div>
					</div>

					<div>
						<h3 className="text-lg font-semibold text-white">Explore</h3>
						<div className="mt-4 flex flex-col gap-3 text-sm text-white">
							{data.footerLinks.explore.map((link) => (
								<Link key={link.path} to={link.path} className="text-white hover:underline">
									{link.name}
								</Link>
							))}
						</div>

						<h3 className="mt-8 text-lg font-semibold text-white">Student Services</h3>
						<div className="mt-4 flex flex-col gap-3 text-sm text-white">
							{data.footerLinks.studentServices.map((link) => (
								<Link key={link.path} to={link.path} className="text-white hover:underline">
									{link.name}
								</Link>
							))}
						</div>
					</div>

					<div>
						<h3 className="text-lg font-semibold text-white">Quick Connect</h3>
						<div className="mt-4 flex flex-col gap-3 text-sm text-white">
							{data.footerLinks.connect.map((link) => (
								<Link key={link.path} to={link.path} className="text-white hover:underline">
									{link.name}
								</Link>
							))}
						</div>
					</div>
				</div>

				<div className="mt-8 flex flex-col gap-3 border-t border-white/20 pt-6 text-sm text-white md:flex-row md:items-center md:justify-between">
					<p>© {currentYear} SGGS Institute of Engineering & Technology. All rights reserved.</p>
					<div className="flex flex-wrap gap-4">
						<Link to="/contact" className="text-white hover:underline">Privacy</Link>
						<Link to="/contact" className="text-white hover:underline">Support</Link>
						<Link to="/contact" className="text-white hover:underline">Site Map</Link>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
