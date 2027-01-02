import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { InfoIcon } from 'lucide-react';
import type { MemberType } from '@/lib/types';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
import { IconMap } from '@/lib/types';
import { QuestionMarkIcon } from 'lucide-react';

const MemberCard = ({ member }: { member: MemberType }) => {
  return (
    <Card className="group w-full sm:w-sm md:w-xs">
      <img
        className="aspect-square object-cover"
        src={member.image}
        alt={member.name + "'s image"}
      />
      <CardHeader>
        <CardTitle>
          <h2 className="text-2xl font-bold">{member.name}</h2>
        </CardTitle>
        <CardDescription>
          <p className="text-xs">
            {member.username} — {member.title}
          </p>
        </CardDescription>
        {member.info && (
          <CardAction>
            <Dialog>
              <DialogTrigger render={<Button variant="outline" size="xs" />}>
                <InfoIcon />
                Info
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    <h2 className="text-2xl font-bold">{member.info.name}</h2>
                  </DialogTitle>
                  <DialogDescription>
                    <details className="mb-4">
                      <summary className="cursor-pointer">A.K.A.</summary>
                      {member.info.aka.map((aka) => (
                        <p key={aka}>{aka}</p>
                      ))}
                    </details>
                    <p className="text-foreground">{member.info.bio}</p>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="text-center">
        <p>{member.text}</p>
      </CardContent>
      {member.info?.links && (
        <CardFooter className="border-t">
          <ul className="flex gap-4">
            {member.info?.links?.map((link) => {
              const Icon = link.icon ? IconMap[link.icon] : null;
              return (
                <li key={link.title}>
                  <a href={link.url} target="_blank" rel="noopener norefferrer">
                    {Icon ? (
                      <Icon />
                    ) : (
                      <QuestionMarkIcon className="border-foreground rounded-full border-2" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </CardFooter>
      )}
    </Card>
  );
};

export default MemberCard;
