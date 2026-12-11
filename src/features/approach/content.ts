import { approachContent } from "@/features/approach/data";
import { CONDITIONAL_TOPICS, TOPIC_IDS, type ApproachContent, type ApproachTopic, type TopicId } from "./types";

function check(content: ApproachContent | null) {
  if (!content) return null;
  const seen = new Set<string>();
  for (const topic of content.topics) {
    if (!TOPIC_IDS.includes(topic.id)) throw new Error(`Unknown approach topic "${topic.id}".`);
    if (seen.has(topic.id)) throw new Error(`Duplicate approach topic "${topic.id}".`);
    seen.add(topic.id);
    if (topic.image && !topic.image.alt.trim()) throw new Error(`Approach topic "${topic.id}" image needs alt text.`);
  }
  return content;
}

const content = check(approachContent);

function isVisible(topic: ApproachTopic) {
  if (topic.publication !== "published") return false;
  return !CONDITIONAL_TOPICS.includes(topic.id) || topic.confirmedByTGS === true;
}

/** Topics that render on /approach, in the fixed topic order. */
export const approachTopics: readonly ApproachTopic[] = content
  ? content.topics.filter(isVisible).sort((a, b) => TOPIC_IDS.indexOf(a.id) - TOPIC_IDS.indexOf(b.id))
  : [];

/** The page, or null while no topic is published. */
export const approach = content && approachTopics.length > 0 ? content : null;

export function getTopic(id: TopicId) {
  return approachTopics.find((topic) => topic.id === id);
}

/** Homepage teaser topic: technology first, then delivery. */
export function getTeaserTopic() {
  return getTopic("technology") ?? getTopic("delivery");
}
