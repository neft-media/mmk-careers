"use client";

import type { PhotoPerson } from "@/app/model/people/people";
import { PhotoStorySection } from "@/app/view/sections/PhotoStorySection";
import { Story, StoryBody, StoryPortrait, StoryQuote } from "@/app/view/ui/Story";

export function PersonPhotoSection({
  title,
  cover,
  coverAlt,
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
  pullUp = false,
  coverClassName,
  coverShift,
  coverNarrowRight,
}: PhotoPerson) {
  const quoteBlock = (
    <StoryQuote>
      <p>
        <em>{quote}</em>
        <span>{quoteBy}</span>
      </p>
    </StoryQuote>
  );

  return (
    <PhotoStorySection
      title={title}
      cover={cover}
      coverAlt={coverAlt}
      coverClassName={coverClassName}
      coverShift={coverShift}
      coverNarrowRight={coverNarrowRight}
      pullUp={pullUp}
      story={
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
      }
    />
  );
}
