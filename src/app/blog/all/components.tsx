'use client';
import Image from '@/components/image';
import { Post } from '../types';
import {
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  CardMediaContent,
} from '@/components/ui/card';
import { Link } from '@/components/ui/link';
import DateDisplay from '@/components/DateDisplay';
import { Pill } from '@/components/Pill';

export const BlogLibraryCard = ({
  slug,
  image,
  title,
  publishedAt,
  author,
  summary,
  tags,
}: Post) => {
  if (!author.name) return null;
  return (
    <Link
      key={slug}
      href={`/blog/${slug}`}
      className="h-fit w-full lg:h-full lg:w-fit whitespace-break-spaces break-words"
      variant="inlineLink"
      aria-label={`Read ${title}`}
    >
      <Card
        className="h-full w-full lg:h-full lg:w-fit"
        style={{ boxShadow: '6px 6px 6px rgba(0, 0, 0, 0.1)' }}
      >
        <CardMediaContent className="h-48 rounded-tl-xl rounded-tr-xl overflow-hidden">
          <CardMedia src={image} alt={title} />
        </CardMediaContent>
        <CardHeader className="flex flex-col gap-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl dark:text-white:300 ">
            {title}
          </h2>

          <DateDisplay date={publishedAt} />
        </CardHeader>
        <CardContent className="flex flex-col gap-6 pb-6">
          <div className="flex items-center gap-4">
            <Image
              src={author.image}
              alt={`${author.name}'s Avatar`}
              width={80}
              height={80}
              className="rounded-full"
              loading="lazy"
              priority={false}
              placeholder="blur"
              blurDataURL={image}
            />
            <p>{summary}</p>
          </div>
          <p className="flex flex-wrap gap-4">
            {tags!.map((tag, index) => (
              <Pill key={index}>{tag}</Pill>
            ))}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
};
