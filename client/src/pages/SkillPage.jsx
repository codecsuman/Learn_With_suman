import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { getSkill } from '../api/lms.js';
import { useApiResource } from '../utilities/useApiResource.js';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import PageHeader from '../components/PageHeader.jsx';
import TypeBadge from '../components/TypeBadge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import NotFoundBlock from '../components/NotFoundBlock.jsx';
import { DetailSkeleton } from '../components/LoadingState.jsx';
import ExportMenu from '../components/ExportMenu.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import { plural } from '../utilities/format.js';

export default function SkillPage() {
  const { skillId } = useParams();
  const { progress } = useStudy();
  const { data, error, loading, reload } = useApiResource(
    (signal) => getSkill(skillId, signal),
    [skillId],
  );

  if (loading && !data) return <DetailSkeleton />;

  if (error?.status === 404) {
    return (
      <NotFoundBlock
        title="That skill does not exist"
        description="The link may be wrong, or the skill was deleted."
        backLabel="Back to library"
      />
    );
  }

  if (error) {
    return (
      <div>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Skill' }]} />
        <ErrorState error={error} onRetry={reload} title="Could not load this skill" />
      </div>
    );
  }

  if (!data) return null;

  const { skill, modules } = data;
  const skillProgress = progress?.skills.find((entry) => entry.id === skill.id);
  const moduleProgress = new Map((progress?.modules ?? []).map((entry) => [entry.id, entry]));

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: skill.name }]} />

      <PageHeader
        eyebrow={`${plural(modules.length, 'module')} · ${plural(skill.questionCount, 'saved item')}`}
        title={skill.name}
        description={skill.description || undefined}
        actions={<ExportMenu scope="skill" id={skill.id} />}
      />

      {skillProgress?.total > 0 && (
        <div className="mt-4 rounded-card border border-line bg-surface px-4 py-3 shadow-card">
          <ProgressBar
            done={skillProgress.done}
            total={skillProgress.total}
            percent={skillProgress.percent}
            label="Skill progress"
          />
        </div>
      )}

      {modules.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={Layers}
            title="No modules in this skill yet"
            description="Modules group related answers. Create the first one from Admin → Modules."
          />
        </div>
      ) : (
        <ol className="mt-8 space-y-3">
          {modules.map((module, index) => (
            <li key={module.id}>
              <Link
                to={`/modules/${module.id}`}
                className="group flex items-center gap-4 rounded-card border border-line bg-surface p-4 shadow-card transition hover:border-accent/60 hover:shadow-lift"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface-2 text-sm font-semibold text-muted">
                  {index + 1}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="break-words font-medium text-ink group-hover:text-accent">{module.title}</span>
                    <TypeBadge type={module.type} />
                  </span>
                  <span className="mt-0.5 block text-xs text-muted">
                    {plural(module.questionCount, 'saved item')}
                  </span>
                  {moduleProgress.get(module.id)?.total > 0 && (
                    <span className="mt-2 block">
                      <ProgressBar
                        compact
                        done={moduleProgress.get(module.id).done}
                        total={moduleProgress.get(module.id).total}
                        percent={moduleProgress.get(module.id).percent}
                        label="Progress"
                      />
                    </span>
                  )}
                </span>

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition group-hover:text-accent"
                />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
