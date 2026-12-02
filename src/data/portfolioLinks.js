import GithubIcon from '@/components/icons/GithubIcon.vue'
import ResumeIcon from '@/components/icons/ResumeIcon.vue'
import UpworkIcon from '@/components/icons/UpworkIcon.vue'
import LinkedInIcon from '@/components/icons/LinkedInIcon.vue'

export const portfolioLinks = [
  { label: 'GitHub', href: 'https://github.com/kenbot5000/', icon: GithubIcon },
  { label: 'Resume', href: `${import.meta.env.BASE_URL}file/pineda_resume.pdf`, icon: ResumeIcon },
  { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~01db45c1400f6b2f37', icon: UpworkIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rionn-kenshin-pineda-85309314b', icon: LinkedInIcon },
]
