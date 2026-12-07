import type { PhotoPerson } from "@/app/model/people/people";
import { Story, StoryBody, StoryPortrait, StoryQuote } from "@/app/view/ui/Story";

type PersonStoryProps = Pick<
  PhotoPerson,
  | "name"
  | "role"
  | "lead"
  | "quote"
  | "quoteBy"
  | "middle"
  | "portrait"
  | "portraitAlt"
  | "portraitClassName"
  | "closing"
  | "quoteLast"
>;

export function PersonStory({
  name,
  role,
  lead,
  quote,
  quoteBy,
  middle,
  portrait,
  portraitAlt,
  portraitClassName,
  closing,
  quoteLast = false,
}: PersonStoryProps) {
  const quoteBlock = (
    <StoryQuote>
      <p>
        <em>{quote}</em>
        <span>{quoteBy}</span>
      </p>
    </StoryQuote>
  );

  return (
    <Story name={name} role={role}>
      <StoryBody>{lead}</StoryBody>
      {quoteLast ? null : quoteBlock}
      <StoryBody>{middle}</StoryBody>
      {portrait ? (
        <StoryPortrait src={portrait} alt={portraitAlt ?? name} className={portraitClassName} />
      ) : null}
      {closing ? <StoryBody>{closing}</StoryBody> : null}
      {quoteLast ? quoteBlock : null}
    </Story>
  );
}
