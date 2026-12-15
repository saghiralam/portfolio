import type { SocialPlatform } from '../../types';
import { GithubIcon, LinkedinIcon, MailIcon, XIcon } from './Icons';

export const socialIcons: Record<SocialPlatform, typeof GithubIcon> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: XIcon,
  email: MailIcon,
};
