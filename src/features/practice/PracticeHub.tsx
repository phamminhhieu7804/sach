import { LucianSlidingTabs } from '../../lucian/LucianSlidingTabs';
import type { BlueprintData, SudsRecord, WeekLog } from '../../types/curriculum';
import { BlueprintPanel } from './BlueprintPanel';
import { QuickFramesPanel } from './QuickFramesPanel';
import { RoadmapPanel } from './RoadmapPanel';
import { RubricPanel } from './RubricPanel';

type TabId = 'roadmap' | 'blueprint' | 'rubric' | 'frames';

interface Props {
  tab: TabId;
  onTabChange: (tab: TabId) => void;
  weekLogs: Record<number, WeekLog>;
  onUpdateWeek: (week: number, patch: Partial<WeekLog>) => void;
  suds: SudsRecord[];
  onUpdateSuds: (rung: number, patch: Partial<SudsRecord>) => void;
  blueprint: BlueprintData;
  onChangeBlueprint: (next: BlueprintData) => void;
  rubricScores: Record<string, number>;
  onChangeRubricScores: (next: Record<string, number>) => void;
  slideChecks: Record<number, boolean>;
  onChangeSlideChecks: (next: Record<number, boolean>) => void;
  frames: Record<string, string>;
  onChangeFrames: (next: Record<string, string>) => void;
  onToast: (msg: string) => void;
}

export function PracticeHub(props: Props) {
  return (
    <div className="mx-auto max-w-[960px] px-4 py-6 pb-28 md:px-8 md:pb-14">
      <div className="mb-4">
        <h1 className="text-[24px] font-bold tracking-tight">Lộ trình &amp; Công cụ thực hành</h1>
        <p className="mt-1 text-[13.5px] text-[var(--apple-secondary)]">
          Toàn bộ dữ liệu điền tay tự động lưu cục bộ trên trình duyệt của bạn.
        </p>
      </div>
      <div className="mb-5">
        <LucianSlidingTabs<TabId>
          ariaLabel="Công cụ thực hành"
          value={props.tab}
          onChange={props.onTabChange}
          options={[
            { id: 'roadmap', label: 'Lộ trình 12 tuần' },
            { id: 'blueprint', label: 'Bản chuẩn bị 1 trang' },
            { id: 'rubric', label: 'Bảng chấm 100 điểm' },
            { id: 'frames', label: 'Thẻ 3 khung' },
          ]}
        />
      </div>

      {props.tab === 'roadmap' && (
        <RoadmapPanel
          weekLogs={props.weekLogs}
          onUpdateWeek={props.onUpdateWeek}
          suds={props.suds}
          onUpdateSuds={props.onUpdateSuds}
        />
      )}
      {props.tab === 'blueprint' && (
        <BlueprintPanel
          data={props.blueprint}
          onChange={props.onChangeBlueprint}
          onToast={props.onToast}
        />
      )}
      {props.tab === 'rubric' && (
        <RubricPanel
          scores={props.rubricScores}
          onChangeScores={props.onChangeRubricScores}
          slideChecks={props.slideChecks}
          onChangeSlideChecks={props.onChangeSlideChecks}
        />
      )}
      {props.tab === 'frames' && (
        <QuickFramesPanel
          values={props.frames}
          onChange={props.onChangeFrames}
          onToast={props.onToast}
        />
      )}
    </div>
  );
}
