<script setup>
import GithubIcon from '@/components/icons/GithubIcon.vue'
import ResumeIcon from '@/components/icons/ResumeIcon.vue'
import UpworkIcon from '@/components/icons/UpworkIcon.vue'
import LinkedInIcon from '@/components/icons/LinkedInIcon.vue'

const links = [
  { label: 'GitHub', href: 'https://github.com/kenbot5000/', icon: GithubIcon },
  { label: 'Resume', href: `${import.meta.env.BASE_URL}file/pineda_resume.pdf`, icon: ResumeIcon },
  { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~01db45c1400f6b2f37', icon: UpworkIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rionn-kenshin-pineda-85309314b', icon: LinkedInIcon },
]
</script>

<template>
  <nav
    aria-label="Portfolio links"
    class="flex shrink-0 items-center justify-center text-white sidebar:fixed sidebar:top-1/2 sidebar:-translate-y-1/2 sidebar:left-0 sidebar:w-[var(--portfolio-rail-width)] sidebar:flex-col sidebar:after:mt-2 sidebar:after:h-[min(35dvh,7rem)] sidebar:after:w-px sidebar:after:bg-white/40"
  >
    <a
      v-for="link in links"
      :key="link.label"
      :href="link.href"
      :aria-label="link.label"
      :title="link.label"
      target="_blank"
      rel="noopener noreferrer"
      class="grid size-9 place-items-center md:size-11 sidebar:size-9 rounded-sm opacity-80 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
    >
      <component
        :is="link.icon"
        width="15px"
        height="15px"
        fill="currentColor"
        aria-hidden="true"
      />
    </a>
  </nav>
</template>
