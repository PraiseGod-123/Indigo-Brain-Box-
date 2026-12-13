import { useSearchParams } from 'react-router-dom';

/**
 * Which idea a tool page is working on, kept in the URL (?idea=meal-prep)
 * so links like "Open roadmap" from the Idea Box land on the right idea.
 */
export default function useSelectedIdea(ideas, { allowGeneral = false } = {}) {
  const [params, setParams] = useSearchParams();
  const requested = params.get('idea');
  const fallback = allowGeneral ? 'general' : ideas[0]?.id || '';
  const valid = requested && (ideas.some((i) => i.id === requested) || (allowGeneral && requested === 'general'));
  const selectedId = valid ? requested : fallback;

  const select = (id) => setParams(id ? { idea: id } : {}, { replace: true });
  const selected = ideas.find((i) => i.id === selectedId) || null;

  return [selectedId, select, selected];
}