export type ActivityType = {
  name: string;
  desc: string;
};

export type MemberInfoType = {
  name: string;
  aka: string[];
  bio: string;
  link?:
    | {
        title: string;
        url: string;
      }[]
    | undefined;
};

export type MemberType = {
  name: string;
  desc: string;
  title?: string | "human";
  text?: string | "no information included.";
  image?: string | "https://placehold.co/400x400";
  info?: MemberInfoType | undefined;
};
