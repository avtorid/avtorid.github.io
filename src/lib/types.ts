import { SiGithub, SiGravatar } from '@icons-pack/react-simple-icons';

export type ActivityType = {
  name: string;
  desc: string;
};

export type MemberInfoType = {
  name: string;
  aka: string[];
  bio: string;
  links?:
    | {
        title: string;
        url: string;
        icon?: string | undefined;
      }[]
    | undefined;
};

export type MemberType = {
  name: string;
  username: string;
  title?: string | 'human';
  text?: string | 'no information included.';
  image?: string | 'https://placehold.co/400x400';
  info?: MemberInfoType | undefined;
};

export const IconMap: Record<string, React.ComponentType> = {
  github: SiGithub,
  gravatar: SiGravatar,
};
