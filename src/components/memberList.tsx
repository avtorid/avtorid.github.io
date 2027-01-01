import type { MemberType } from '../lib/types.ts';
import MemberCard from './memberCard';

const MemberList = ({ members }: { members: MemberType[] }) => {
  return (
    <div className="mx-auto w-fit columns-1 space-y-4 md:columns-2 lg:columns-3 2xl:columns-4">
      {members.map((member: MemberType) => {
        return <MemberCard key={member.title} member={member} />;
      })}
    </div>
  );
};

export default MemberList;
